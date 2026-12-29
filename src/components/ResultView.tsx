import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  MinusCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { ActiveQuizResult, Subject, SubjectProgress } from '../types';
import {
  formatDurationBangla,
  getGradeInfo,
  OPTION_LABELS_BN,
  OPTION_LABELS_EN,
  toBanglaDigits,
} from '../utils/format';

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'skipped';

interface ResultViewProps {
  result: ActiveQuizResult;
  subject: Subject;
  subjectProgress?: SubjectProgress;
  onRetryFull: () => void;
  onRetryWrong: () => void;
  onBackHome: () => void;
}

export function ResultView({
  result,
  subject,
  subjectProgress,
  onRetryFull,
  onRetryWrong,
  onBackHome,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>(
    result.wrongCount > 0 ? 'wrong' : 'all'
  );
  const optionLabels = subject.isEnglishSubject ? OPTION_LABELS_EN : OPTION_LABELS_BN;
  const grade = getGradeInfo(result.accuracy);

  const wrongQuestions = useMemo(
    () =>
      result.questions.filter((q) => {
        const rec = result.answers[q.id];
        return rec && !rec.isCorrect;
      }),
    [result]
  );

  const filteredQuestions = useMemo(() => {
    return result.questions.filter((q) => {
      const rec = result.answers[q.id];
      if (filter === 'all') return true;
      if (filter === 'correct') return rec?.isCorrect === true;
      if (filter === 'wrong') return Boolean(rec && !rec.isCorrect);
      if (filter === 'skipped') return !rec;
      return true;
    });
  }, [filter, result]);

  const toneColors = {
    emerald: 'text-[#0B875B] bg-[#EAF7F1] border-[#199E6E]/40',
    gold: 'text-[#96671E] bg-[#FBF4E6] border-[#B07D2B]/40',
    slate: 'text-[#52635B] bg-[#EFF2ED] border-[#CBD3C8]',
    rose: 'text-[#C9333A] bg-[#FDEEEF] border-[#DF4B52]/40',
  }[grade.tone];

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:py-10">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
      >
        <ArrowLeft className="h-4 w-4" />
        সকল বিষয়ে ফিরে যান
      </button>

      {/* Score Summary Card */}
      <section className="mt-4 overflow-hidden rounded-2xl border border-[#E2E6DF] bg-white">
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#6E7E75]">
                {subject.name} ·{' '}
                {result.mode === 'wrong_only' ? 'ভুল প্রশ্ন পুনঃঅনুশীলন' : 'পূর্ণাঙ্গ মূল্যায়ন'}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold text-[#14241D] sm:text-4xl">
                {grade.label}
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#52635B]">
                {grade.message}
              </p>
              {result.isNewBest && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B07D2B]">
                  <Trophy className="h-4 w-4" />
                  অভিনন্দন! এটি এই বিষয়ে আপনার নতুন সেরা স্কোর।
                </p>
              )}
            </div>

            <div className={`flex shrink-0 flex-col items-center justify-center rounded-2xl border px-7 py-5 text-center ${toneColors}`}>
              <span className="font-num text-4xl font-bold leading-none">
                {toBanglaDigits(result.score)}/{toBanglaDigits(result.total)}
              </span>
              <span className="mt-2 text-sm font-semibold">
                গ্রেড {grade.letter} · {toBanglaDigits(result.accuracy)}%
              </span>
            </div>
          </div>

          {/* Breakdown Metrics */}
          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#EFF2ED] pt-6 sm:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs text-[#52635B]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0B875B]" />
                সঠিক উত্তর
              </p>
              <p className="font-num mt-1 text-2xl font-bold text-[#0B875B]">
                {toBanglaDigits(result.score)}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs text-[#52635B]">
                <XCircle className="h-3.5 w-3.5 text-[#C9333A]" />
                ভুল উত্তর
              </p>
              <p className="font-num mt-1 text-2xl font-bold text-[#C9333A]">
                {toBanglaDigits(result.wrongCount)}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs text-[#52635B]">
                <MinusCircle className="h-3.5 w-3.5 text-[#6E7E75]" />
                বাদ দেওয়া
              </p>
              <p className="font-num mt-1 text-2xl font-bold text-[#52635B]">
                {toBanglaDigits(result.skippedCount)}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs text-[#52635B]">
                <Clock className="h-3.5 w-3.5 text-[#0F6B4D]" />
                ব্যয়িত সময় ও স্ট্রিক
              </p>
              <p className="mt-1 text-sm font-bold text-[#14241D]">
                {formatDurationBangla(result.elapsedSeconds)}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#B07D2B]">
                <Flame className="h-3 w-3" />
                সর্বোচ্চ স্ট্রিক: {toBanglaDigits(result.maxStreak)}
              </p>
            </div>
          </div>

          {/* Stacked visual bar */}
          <div className="mt-6 flex h-3 w-full overflow-hidden rounded-full bg-[#EFF2ED]">
            {result.score > 0 && (
              <div
                className="bg-[#0B875B]"
                style={{ width: `${(result.score / result.total) * 100}%` }}
                title="সঠিক"
              />
            )}
            {result.wrongCount > 0 && (
              <div
                className="bg-[#C9333A]"
                style={{ width: `${(result.wrongCount / result.total) * 100}%` }}
                title="ভুল"
              />
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                onClick={onRetryWrong}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#C9333A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AA272E]"
              >
                <RotateCcw className="h-4 w-4" />
                শুধু ভুলগুলো আবার খেলুন ({toBanglaDigits(wrongQuestions.length)})
              </button>
            )}
            <button
              type="button"
              onClick={onRetryFull}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0F6B4D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F]"
            >
              <RotateCcw className="h-4 w-4" />
              পূর্ণ কুইজ আবার দিন
            </button>
            {subjectProgress && (
              <span className="ml-auto text-xs text-[#6E7E75]">
                এই বিষয়ে মোট চেষ্টা: {toBanglaDigits(subjectProgress.attempts)} বার · সেরা:{' '}
                {toBanglaDigits(subjectProgress.bestScore)}/{toBanglaDigits(subject.totalQuestions)}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Review Section */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14241D]">
              উত্তর পর্যালোচনা ও ব্যাখ্যা
            </h2>
            <p className="mt-1 text-sm text-[#52635B]">
              ভুল করা ও বাদ দেওয়া প্রশ্নগুলোর সঠিক উত্তর এবং ব্যাখ্যা নিচে দেখুন।
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EFF2ED] p-1"
            role="tablist"
            aria-label="রিভিউ ফিল্টার"
          >
            {[
              { id: 'all', label: `সব (${toBanglaDigits(result.total)})` },
              { id: 'wrong', label: `ভুল (${toBanglaDigits(result.wrongCount)})` },
              { id: 'correct', label: `সঠিক (${toBanglaDigits(result.score)})` },
              { id: 'skipped', label: `বাদ (${toBanglaDigits(result.skippedCount)})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id as ReviewFilter)}
                className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-white text-[#0F6B4D] shadow-sm'
                    : 'text-[#52635B] hover:text-[#14241D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="mt-5 rounded-xl border border-[#E2E6DF] bg-white p-10 text-center text-sm text-[#52635B]">
            এই ক্যাটাগরিতে কোনো প্রশ্ন নেই।
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredQuestions.map((q) => {
              const originalNumber = result.questions.findIndex((item) => item.id === q.id) + 1;
              const rec = result.answers[q.id];
              const isCorrect = rec?.isCorrect === true;
              const isSkipped = !rec;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-[#E2E6DF] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#6E7E75]">
                      প্রশ্ন {toBanglaDigits(originalNumber)} · {q.topic} · {q.yearTag}
                    </span>
                    {isSkipped ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#6E7E75]">
                        <MinusCircle className="h-3.5 w-3.5" />
                        উত্তর দেওয়া হয়নি
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B875B]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        সঠিক উত্তর
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#C9333A]">
                        <XCircle className="h-3.5 w-3.5" />
                        ভুল উত্তর
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-base font-bold leading-snug text-[#14241D] sm:text-lg">
                    {q.question}
                  </h3>

                  {q.arabicQuote && (
                    <p className="font-arabic mt-2.5 rounded-lg bg-[#F7F8F5] px-4 py-2 text-right text-xl text-[#14241D]">
                      {q.arabicQuote}
                    </p>
                  )}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const isOptCorrect = idx === q.correctIndex;
                      const isOptSelected = rec?.selectedIndex === idx;
                      let cls = 'border-[#EFF2ED] bg-[#FAFBF9] text-[#52635B]';
                      if (isOptCorrect) {
                        cls = 'border-[#199E6E] bg-[#EAF7F1] text-[#0B4D35] font-semibold';
                      } else if (isOptSelected && !isOptCorrect) {
                        cls = 'border-[#DF4B52] bg-[#FDEEEF] text-[#7A1D22] font-semibold';
                      }

                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${cls}`}
                        >
                          <span className="font-bold">{optionLabels[idx]}.</span>
                          <span
                            className={`flex-1 ${
                              subject.isArabicSubject && /[\u0600-\u06FF]/.test(opt)
                                ? 'font-arabic text-base'
                                : ''
                            }`}
                          >
                            {opt}
                          </span>
                          {isOptCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B875B]" />
                          )}
                          {isOptSelected && !isOptCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-[#C9333A]" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-3.5 border-t border-[#EFF2ED] pt-3 text-sm leading-relaxed text-[#52635B]">
                    <span className="font-semibold text-[#14241D]">ব্যাখ্যা: </span>
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
