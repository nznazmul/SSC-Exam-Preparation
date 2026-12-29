import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Flame,
  LayoutGrid,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import type { ActiveQuizResult, Question, QuizAnswerRecord, QuizMode, Subject } from '../types';
import {
  formatTimer,
  OPTION_LABELS_BN,
  OPTION_LABELS_EN,
  toBanglaDigits,
} from '../utils/format';
import { playCorrectSound, playWrongSound } from '../utils/sound';

interface QuizViewProps {
  subject: Subject;
  questions: Question[];
  mode: QuizMode;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onExit: () => void;
  onComplete: (result: Omit<ActiveQuizResult, 'isNewBest'>) => void;
}

export function QuizView({
  subject,
  questions,
  mode,
  soundEnabled,
  onToggleSound,
  onExit,
  onComplete,
}: QuizViewProps) {
  const initialSeconds = useMemo(() => {
    // 1 minute per question (40 min for full 40 MCQs)
    return Math.max(60, questions.length * 60);
  }, [questions.length]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizAnswerRecord>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [showNavigator, setShowNavigator] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const currentQuestion = questions[currentIndex];
  const currentRecord = currentQuestion ? answers[currentQuestion.id] : undefined;
  const optionLabels = subject.isEnglishSubject ? OPTION_LABELS_EN : OPTION_LABELS_BN;

  const scoreSummary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const rec = answers[q.id];
      if (!rec) continue;
      if (rec.isCorrect) correct += 1;
      else wrong += 1;
    }
    return {
      correct,
      wrong,
      answered: correct + wrong,
      skipped: questions.length - (correct + wrong),
    };
  }, [answers, questions]);

  const finishQuiz = (latestAnswers: Record<string, QuizAnswerRecord> = answers, latestMaxStreak = maxStreak) => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const rec = latestAnswers[q.id];
      if (!rec) continue;
      if (rec.isCorrect) correct += 1;
      else wrong += 1;
    }
    const total = questions.length;
    const skippedCount = total - (correct + wrong);
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const elapsedSeconds = Math.max(1, initialSeconds - remainingSeconds);

    onComplete({
      subjectId: subject.id,
      mode,
      questions,
      answers: latestAnswers,
      score: correct,
      wrongCount: wrong,
      skippedCount,
      total,
      accuracy,
      elapsedSeconds,
      maxStreak: latestMaxStreak,
      completedAt: new Date().toISOString(),
    });
  };

  // Live countdown timer
  useEffect(() => {
    if (isPaused || confirmExit) return;
    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [isPaused, confirmExit]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (remainingSeconds === 0) {
      finishQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || currentRecord || isPaused) return;
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    const record: QuizAnswerRecord = {
      selectedIndex: optionIndex,
      isCorrect,
      answeredAt: Date.now(),
    };

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: record }));

    if (isCorrect) {
      playCorrectSound(soundEnabled);
      setCurrentStreak((prev) => {
        const next = prev + 1;
        setMaxStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      playWrongSound(soundEnabled);
      setCurrentStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Keyboard shortcuts: 1-4 to pick, Enter/Right for next, Left for prev
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isPaused || confirmExit) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key >= '1' && e.key <= '4' && !currentRecord) {
        const idx = Number(e.key) - 1;
        handleSelectOption(idx);
      } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && currentRecord)) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!currentQuestion) {
    return null;
  }

  const progressPct = Math.round((scoreSummary.answered / questions.length) * 100);
  const timerUrgent = remainingSeconds <= 120;

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:py-8">
      {/* Compact Game HUD Header */}
      <div className="rounded-xl border border-[#E2E6DF] bg-white px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              ফিরে যান
            </button>
            <h1 className="truncate text-lg font-bold text-[#14241D] sm:text-xl">
              {subject.name}
              {mode === 'wrong_only' && (
                <span className="ml-2 text-sm font-normal text-[#C9333A]">
                  · ভুল প্রশ্ন পুনঃঅনুশীলন
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Timer */}
            <div
              className={`font-num inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                timerUrgent
                  ? 'border-[#DF4B52] bg-[#FDEEEF] text-[#C9333A]'
                  : 'border-[#E2E6DF] bg-[#F7F8F5] text-[#14241D]'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              <span>{formatTimer(remainingSeconds)}</span>
            </div>

            {/* Pause / Resume */}
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:bg-[#EFF2ED]"
              aria-label={isPaused ? 'চালু করুন' : 'বিরতি নিন'}
              title={isPaused ? 'চালু করুন' : 'বিরতি নিন'}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:bg-[#EFF2ED]"
              aria-label={soundEnabled ? 'শব্দ বন্ধ করুন' : 'শব্দ চালু করুন'}
              title={soundEnabled ? 'শব্দ বন্ধ করুন' : 'শব্দ চালু করুন'}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* Navigator Toggle (Mobile) */}
            <button
              type="button"
              onClick={() => setShowNavigator((prev) => !prev)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E6DF] bg-white px-3 text-xs font-medium text-[#14241D] hover:bg-[#EFF2ED] lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
              তালিকা
            </button>
          </div>
        </div>

        {/* Live score metadata row (zero-pill inline separators) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52635B]">
          <div className="flex flex-wrap items-center gap-2 font-medium">
            <span className="text-[#14241D]">
              প্রশ্ন {toBanglaDigits(currentIndex + 1)} / {toBanglaDigits(questions.length)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0B875B]">
              সঠিক: {toBanglaDigits(scoreSummary.correct)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C9333A]">
              ভুল: {toBanglaDigits(scoreSummary.wrong)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#B07D2B]">
              <Flame className="h-3.5 w-3.5" />
              স্ট্রিক: {toBanglaDigits(currentStreak)}
            </span>
          </div>
          <span className="font-num">{toBanglaDigits(progressPct)}% সম্পন্ন</span>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFF2ED]">
          <div
            className="h-full rounded-full bg-[#0F6B4D] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Split Stage: Question Card + 1–40 Palette */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left/Center Question Stage */}
        <section className="lg:col-span-8">
          <div className="relative rounded-2xl border border-[#E2E6DF] bg-white p-6 sm:p-8">
            {isPaused ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF5F0] text-[#0F6B4D]">
                  <Pause className="h-6 w-6" />
                </div>
                <h2 className="font-display mt-4 text-2xl font-bold text-[#14241D]">
                  কুইজ সাময়িকভাবে বিরতিতে আছে
                </h2>
                <p className="mt-2 max-w-sm text-sm text-[#52635B]">
                  টাইমার বন্ধ রয়েছে। আপনি প্রস্তুত হলে নিচের বাটনে ক্লিক করে আবার শুরু করুন।
                </p>
                <button
                  type="button"
                  onClick={() => setIsPaused(false)}
                  className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0F6B4D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F]"
                >
                  <Play className="h-4 w-4" />
                  কুইজ চালু করুন
                </button>
              </div>
            ) : (
              <div key={currentQuestion.id} className="animate-slide-fade">
                {/* Question Kicker Metadata (no pills) */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E7E75]">
                  <span className="text-[#0F6B4D]">
                    প্রশ্ন {toBanglaDigits(currentIndex + 1)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.yearTag}</span>
                </div>

                {/* Question Prompt */}
                <h2
                  className={`mt-4 text-xl font-bold leading-relaxed text-[#14241D] sm:text-[22px] ${
                    subject.isEnglishSubject ? 'font-num' : ''
                  }`}
                >
                  {currentQuestion.question}
                </h2>

                {/* Optional Arabic Quote Block */}
                {currentQuestion.arabicQuote && (
                  <div className="mt-4 rounded-xl border border-[#E2E6DF] bg-[#F7F8F5] px-5 py-3.5 text-right">
                    <p className="font-arabic text-2xl font-normal leading-loose text-[#14241D] sm:text-[26px]">
                      {currentQuestion.arabicQuote}
                    </p>
                  </div>
                )}

                {/* 4 Options Grid — 2x2 for short options, stacked for long ones */}
                {(() => {
                  const useTwoCols = currentQuestion.options.every((opt) => opt.length <= 28);
                  return (
                    <div
                      className={useTwoCols ? 'mt-6 grid gap-3 sm:grid-cols-2' : 'mt-6 space-y-3'}
                      role="radiogroup"
                      aria-label="উত্তরের অপশনসমূহ"
                    >
                      {currentQuestion.options.map((optionText, idx) => {
                        const isAnswered = Boolean(currentRecord);
                        const isSelected = currentRecord?.selectedIndex === idx;
                        const isCorrectOption = idx === currentQuestion.correctIndex;

                        let cardStyle =
                          'border-[#E2E6DF] bg-white text-[#14241D] hover:border-[#0F6B4D] hover:bg-[#F7F8F5]';
                        let badgeStyle = 'border-[#CBD3C8] bg-[#F7F8F5] text-[#52635B]';
                        let statusTag: { label: string; kind: 'correct' | 'wrong' } | null = null;

                        if (isAnswered) {
                          if (isCorrectOption) {
                            cardStyle = 'border-[#199E6E] bg-[#EAF7F1] text-[#0B4D35]';
                            badgeStyle = 'border-[#0B875B] bg-[#0B875B] text-white';
                            statusTag = {
                              label: isSelected ? 'সঠিক' : 'সঠিক উত্তর',
                              kind: 'correct',
                            };
                          } else if (isSelected && !isCorrectOption) {
                            cardStyle = 'border-[#DF4B52] bg-[#FDEEEF] text-[#7A1D22]';
                            badgeStyle = 'border-[#C9333A] bg-[#C9333A] text-white';
                            statusTag = {
                              label: 'ভুল',
                              kind: 'wrong',
                            };
                          } else {
                            cardStyle = 'border-[#EFF2ED] bg-[#FAFBF9] text-[#6E7E75] opacity-80';
                            badgeStyle = 'border-[#E2E6DF] bg-white text-[#6E7E75]';
                          }
                        }

                        const isArabicOpt =
                          subject.isArabicSubject && /[\u0600-\u06FF]/.test(optionText);

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(idx)}
                            className={`flex min-h-[58px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 ${
                              isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                            } ${cardStyle}`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm font-bold leading-none transition-colors ${badgeStyle}`}
                              >
                                {optionLabels[idx]}
                              </span>
                              <span
                                className={`min-w-0 flex-1 break-words py-0.5 text-[15px] font-medium leading-relaxed sm:text-base ${
                                  isArabicOpt ? 'font-arabic text-right text-lg leading-loose' : ''
                                }`}
                              >
                                {optionText}
                              </span>
                            </div>

                            {statusTag && (
                              <span
                                className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold ${
                                  statusTag.kind === 'correct'
                                    ? 'text-[#0B875B]'
                                    : 'text-[#C9333A]'
                                }`}
                              >
                                {statusTag.kind === 'correct' ? (
                                  <CheckCircle2 className="h-4 w-4" />
                                ) : (
                                  <XCircle className="h-4 w-4" />
                                )}
                                {!useTwoCols && (
                                  <span className="hidden sm:inline">{statusTag.label}</span>
                                )}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* Explanation Callout Revealed Immediately After Answering */}
                {currentRecord && (
                  <div
                    className={`animate-slide-fade mt-6 rounded-xl border p-4 sm:p-5 ${
                      currentRecord.isCorrect
                        ? 'border-[#199E6E]/40 bg-[#EAF7F1]/70'
                        : 'border-[#DF4B52]/40 bg-[#FDEEEF]/70'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {currentRecord.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#0B875B]" />
                          <span className="text-[#0B6645]">শাবাশ! আপনার উত্তরটি সঠিক।</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-[#C9333A]" />
                          <span className="text-[#9E242A]">
                            ভুল হয়েছে — সঠিক উত্তর:{' '}
                            {optionLabels[currentQuestion.correctIndex]}.{' '}
                            {currentQuestion.options[currentQuestion.correctIndex]}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#14241D]">
                      <span className="font-semibold text-[#52635B]">ব্যাখ্যা: </span>
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Navigation Footer inside Card */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFF2ED] pt-5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBD3C8] bg-white px-4 py-2 text-sm font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    আগের প্রশ্ন
                  </button>

                  <div className="flex items-center gap-2.5">
                    {currentIndex < questions.length - 1 && (
                      <button
                        type="button"
                        onClick={() => finishQuiz()}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E6DF] px-3.5 py-2 text-sm font-medium text-[#52635B] transition-colors hover:bg-[#EFF2ED] hover:text-[#14241D]"
                      >
                        <Flag className="h-3.5 w-3.5" />
                        সমাপ্ত করুন
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#0F6B4D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F]"
                    >
                      {currentIndex === questions.length - 1
                        ? 'ফলাফল দেখুন'
                        : currentRecord
                          ? 'পরবর্তী প্রশ্ন'
                          : 'এড়িয়ে যান'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 hidden text-center text-xs text-[#6E7E75] sm:block">
                  কীবোর্ড শর্টকাট: ১–৪ চেপে উত্তর দিন · Enter বা ডান তীর চেপে পরের প্রশ্নে যান
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Right Side Question Navigator (Desktop sticky) */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#E2E6DF] bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#14241D]">প্রশ্ন সূচি</h3>
              <span className="font-num text-xs text-[#6E7E75]">
                {toBanglaDigits(scoreSummary.answered)} / {toBanglaDigits(questions.length)}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const rec = answers[q.id];
                const isCurrent = idx === currentIndex;
                let style = 'border-[#E2E6DF] bg-[#F7F8F5] text-[#52635B] hover:border-[#0F6B4D]';
                if (rec?.isCorrect) {
                  style = 'border-[#199E6E] bg-[#EAF7F1] text-[#0B6645] font-semibold';
                } else if (rec && !rec.isCorrect) {
                  style = 'border-[#DF4B52] bg-[#FDEEEF] text-[#9E242A] font-semibold';
                }
                if (isCurrent) {
                  style += ' ring-2 ring-[#0F6B4D] ring-offset-1';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`font-num flex h-10 cursor-pointer items-center justify-center rounded-lg border text-sm transition-colors ${style}`}
                    aria-label={`প্রশ্ন ${toBanglaDigits(idx + 1)}`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {toBanglaDigits(idx + 1)}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#EFF2ED] pt-4 text-xs text-[#52635B]">
              <span>
                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-[#0B875B]" />
                সঠিক ({toBanglaDigits(scoreSummary.correct)})
              </span>
              <span>
                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-[#C9333A]" />
                ভুল ({toBanglaDigits(scoreSummary.wrong)})
              </span>
              <span>
                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm border border-[#CBD3C8] bg-[#F7F8F5]" />
                বাকি ({toBanglaDigits(scoreSummary.skipped)})
              </span>
            </div>

            <button
              type="button"
              onClick={() => finishQuiz()}
              className="mt-5 flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#CBD3C8] bg-white px-4 py-2 text-sm font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED]"
            >
              <Flag className="h-4 w-4 text-[#0F6B4D]" />
              কুইজ শেষ করে স্কোর দেখুন
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Navigator Drawer */}
      {showNavigator && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40 lg:hidden"
          onClick={() => setShowNavigator(false)}
        >
          <div
            className="max-h-[75vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#14241D]">প্রশ্ন সূচি</h3>
              <button
                type="button"
                onClick={() => setShowNavigator(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg hover:bg-[#EFF2ED]"
                aria-label="বন্ধ করুন"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2">
              {questions.map((q, idx) => {
                const rec = answers[q.id];
                const isCurrent = idx === currentIndex;
                let style = 'border-[#E2E6DF] bg-[#F7F8F5] text-[#52635B]';
                if (rec?.isCorrect) {
                  style = 'border-[#199E6E] bg-[#EAF7F1] text-[#0B6645] font-semibold';
                } else if (rec && !rec.isCorrect) {
                  style = 'border-[#DF4B52] bg-[#FDEEEF] text-[#9E242A] font-semibold';
                }
                if (isCurrent) {
                  style += ' ring-2 ring-[#0F6B4D]';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowNavigator(false);
                    }}
                    className={`font-num flex h-10 cursor-pointer items-center justify-center rounded-lg border text-sm ${style}`}
                  >
                    {toBanglaDigits(idx + 1)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {confirmExit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E2E6DF] bg-white p-6">
            <h2 id="exit-dialog-title" className="font-display text-xl font-bold text-[#14241D]">
              কুইজ ছেড়ে বের হতে চান?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
              আপনি ইতিমধ্যে {toBanglaDigits(scoreSummary.answered)}টি প্রশ্নের উত্তর দিয়েছেন।
              চাইলে এখনই ফলাফল দেখে সংরক্ষণ করতে পারেন অথবা সরাসরি হোমে ফিরে যেতে পারেন।
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="min-h-[40px] cursor-pointer rounded-lg border border-[#CBD3C8] px-4 py-2 text-sm font-medium text-[#14241D] hover:bg-[#EFF2ED]"
              >
                চালিয়ে যান
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExit(false);
                  onExit();
                }}
                className="min-h-[40px] cursor-pointer rounded-lg border border-[#DF4B52] px-4 py-2 text-sm font-medium text-[#C9333A] hover:bg-[#FDEEEF]"
              >
                সেভ না করে বের হন
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExit(false);
                  finishQuiz();
                }}
                className="min-h-[40px] cursor-pointer rounded-lg bg-[#0F6B4D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0C583F]"
              >
                ফলাফল দেখুন
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
