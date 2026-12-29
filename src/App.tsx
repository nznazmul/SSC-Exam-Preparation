import { lazy, Suspense, useEffect, useState } from 'react';
import { Maximize2, MessageSquareText, Sparkles, X } from 'lucide-react';
import type {
  ActiveQuizResult,
  AppView,
  ProgressMap,
  Question,
  QuizMode,
  SubjectId,
  WrittenStudyState,
} from './types';
import { SUBJECT_MAP, SUBJECTS } from './data/subjects';
import { QUESTION_BANK } from './data/questions';
import {
  clearAllProgress,
  loadProgress,
  loadSoundPreference,
  loadWrittenStudyState,
  saveProgress,
  saveSoundPreference,
  saveWrittenStudyState,
} from './utils/format';
import { playCompleteSound } from './utils/sound';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { SITE_TOUR_STORAGE_KEY, SiteTour } from './components/SiteTour';

// Lazy-load secondary views so the initial mobile bundle stays light & fast
const QuizView = lazy(() =>
  import('./components/QuizView').then((m) => ({ default: m.QuizView }))
);
const ResultView = lazy(() =>
  import('./components/ResultView').then((m) => ({ default: m.ResultView }))
);
const WrittenView = lazy(() =>
  import('./components/WrittenView').then((m) => ({ default: m.WrittenView }))
);
const Board2024View = lazy(() =>
  import('./components/Board2024View').then((m) => ({ default: m.Board2024View }))
);
const ProgressView = lazy(() =>
  import('./components/ProgressView').then((m) => ({ default: m.ProgressView }))
);
const RulesView = lazy(() =>
  import('./components/RulesView').then((m) => ({ default: m.RulesView }))
);
const InfoView = lazy(() =>
  import('./components/InfoView').then((m) => ({ default: m.InfoView }))
);
const StudyAiView = lazy(() =>
  import('./components/StudyAiView').then((m) => ({ default: m.StudyAiView }))
);
const StudyAiChat = lazy(() =>
  import('./components/StudyAiChat').then((m) => ({ default: m.StudyAiChat }))
);

interface ActiveSession {
  subjectId: SubjectId;
  mode: QuizMode;
  questions: Question[];
  sessionKey: number;
}

function ViewFallback() {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-[1200px] items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-[#E2E6DF] border-t-[#0F6B4D]"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-[#52635B]">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [writtenState, setWrittenState] = useState<WrittenStudyState>(() =>
    loadWrittenStudyState()
  );
  const [writtenSubjectId, setWrittenSubjectId] = useState<SubjectId>('quran');
  const [board2024SubjectId, setBoard2024SubjectId] = useState<SubjectId>('bangla1');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPreference());
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [lastResult, setLastResult] = useState<ActiveQuizResult | null>(null);
  const [studyDrawerOpen, setStudyDrawerOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  // Automatically show the guided site tour once for first-time visitors on home
  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(SITE_TOUR_STORAGE_KEY);
      if (!seen) {
        const timer = window.setTimeout(() => setTourOpen(true), 650);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore storage access issues
    }
    return undefined;
  }, []);

  const handleFinishTour = () => {
    setTourOpen(false);
    try {
      window.localStorage.setItem(SITE_TOUR_STORAGE_KEY, '1');
    } catch {
      // ignore storage access issues
    }
  };

  const handleStartTour = () => {
    setStudyDrawerOpen(false);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setTourOpen(true), 120);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPreference(next);
      return next;
    });
  };

  const handleToggleWrittenCompleted = (questionId: string) => {
    setWrittenState((prev) => {
      const exists = prev.completedIds.includes(questionId);
      const next: WrittenStudyState = {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((id) => id !== questionId)
          : [...prev.completedIds, questionId],
      };
      saveWrittenStudyState(next);
      return next;
    });
  };

  const handleToggleWrittenBookmarked = (questionId: string) => {
    setWrittenState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      const next: WrittenStudyState = {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
      saveWrittenStudyState(next);
      return next;
    });
  };

  const handleOpenWritten = (subjectId: SubjectId) => {
    setWrittenSubjectId(subjectId);
    setView('written');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBoard2024 = (subjectId?: SubjectId) => {
    if (subjectId) setBoard2024SubjectId(subjectId);
    setView('board2024');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startQuiz = (subjectId: SubjectId, mode: QuizMode = 'full') => {
    const allQuestions = QUESTION_BANK[subjectId];
    let selectedQuestions = allQuestions;

    if (mode === 'wrong_only') {
      const wrongIds = progress[subjectId]?.wrongQuestionIds ?? [];
      const filtered = allQuestions.filter((q) => wrongIds.includes(q.id));
      if (filtered.length > 0) {
        selectedQuestions = filtered;
      } else {
        mode = 'full';
      }
    }

    setActiveSession({
      subjectId,
      mode,
      questions: selectedQuestions,
      sessionKey: Date.now(),
    });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStart = () => {
    const nextSubject = SUBJECTS.find((s) => !progress[s.id]) ?? SUBJECTS[0];
    startQuiz(nextSubject.id, 'full');
  };

  const handleQuizComplete = (rawResult: Omit<ActiveQuizResult, 'isNewBest'>) => {
    playCompleteSound(soundEnabled);

    const existing = progress[rawResult.subjectId];
    let isNewBest = false;

    const currentWrongIds = rawResult.questions
      .filter((q) => {
        const rec = rawResult.answers[q.id];
        return rec && !rec.isCorrect;
      })
      .map((q) => q.id);

    const updatedProgress: ProgressMap = { ...progress };

    if (rawResult.mode === 'full') {
      isNewBest = !existing || rawResult.score > existing.bestScore;
      updatedProgress[rawResult.subjectId] = {
        bestScore: existing ? Math.max(existing.bestScore, rawResult.score) : rawResult.score,
        bestAccuracy: existing
          ? Math.max(existing.bestAccuracy, rawResult.accuracy)
          : rawResult.accuracy,
        lastScore: rawResult.score,
        lastTotal: rawResult.total,
        attempts: (existing?.attempts ?? 0) + 1,
        lastPlayedAt: rawResult.completedAt,
        lastTimeSeconds: rawResult.elapsedSeconds,
        wrongQuestionIds: currentWrongIds,
      };
    } else if (existing) {
      const correctedIds = new Set(
        rawResult.questions
          .filter((q) => rawResult.answers[q.id]?.isCorrect === true)
          .map((q) => q.id)
      );
      const remainingWrongIds = existing.wrongQuestionIds.filter((id) => !correctedIds.has(id));
      updatedProgress[rawResult.subjectId] = {
        ...existing,
        lastPlayedAt: rawResult.completedAt,
        wrongQuestionIds: remainingWrongIds,
      };
    }

    setProgress(updatedProgress);
    saveProgress(updatedProgress);

    setLastResult({ ...rawResult, isNewBest });
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryWrongFromResult = () => {
    if (!lastResult) return;
    const missed = lastResult.questions.filter((q) => {
      const rec = lastResult.answers[q.id];
      return rec && !rec.isCorrect;
    });
    if (missed.length === 0) {
      startQuiz(lastResult.subjectId, 'full');
      return;
    }
    setActiveSession({
      subjectId: lastResult.subjectId,
      mode: 'wrong_only',
      questions: missed,
      sessionKey: Date.now(),
    });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    clearAllProgress();
    setProgress({});
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    if (nextView === 'studyai') setStudyDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isInfoView = view === 'about' || view === 'privacy' || view === 'terms';
  const showFloatingStudyAi = view !== 'quiz' && view !== 'studyai';

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F7F8F5] text-[#14241D]">
      <Header
        currentView={view}
        onNavigate={handleNavigate}
        onQuickStart={handleQuickStart}
      />

      <div className="flex-1">
        {view === 'home' && (
          <HomeView
            progress={progress}
            writtenState={writtenState}
            onStartQuiz={startQuiz}
            onOpenWritten={handleOpenWritten}
            onOpenBoard2024={handleOpenBoard2024}
            onViewProgress={() => handleNavigate('progress')}
            onOpenRules={() => handleNavigate('rules')}
          />
        )}

        <Suspense fallback={<ViewFallback />}>
          {view === 'board2024' && (
            <Board2024View
              subjectId={board2024SubjectId}
              onSelectSubject={setBoard2024SubjectId}
              onStartMcq={(id) => startQuiz(id, 'full')}
              onOpenWritten={handleOpenWritten}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {view === 'written' && (
            <WrittenView
              subjectId={writtenSubjectId}
              studyState={writtenState}
              onSelectSubject={setWrittenSubjectId}
              onToggleCompleted={handleToggleWrittenCompleted}
              onToggleBookmarked={handleToggleWrittenBookmarked}
              onStartMcq={(id) => startQuiz(id, 'full')}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {view === 'quiz' && activeSession && (
            <QuizView
              key={activeSession.sessionKey}
              subject={SUBJECT_MAP[activeSession.subjectId]}
              questions={activeSession.questions}
              mode={activeSession.mode}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onExit={() => handleNavigate('home')}
              onComplete={handleQuizComplete}
            />
          )}

          {view === 'result' && lastResult && (
            <ResultView
              result={lastResult}
              subject={SUBJECT_MAP[lastResult.subjectId]}
              subjectProgress={progress[lastResult.subjectId]}
              onRetryFull={() => startQuiz(lastResult.subjectId, 'full')}
              onRetryWrong={handleRetryWrongFromResult}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {view === 'progress' && (
            <ProgressView
              progress={progress}
              onStartQuiz={startQuiz}
              onResetAll={handleResetAll}
            />
          )}

          {view === 'rules' && (
            <RulesView onStartBrowsing={() => handleNavigate('home')} />
          )}

          {view === 'studyai' && (
            <StudyAiView
              onStartQuiz={(id) => startQuiz(id, 'full')}
              onOpenWritten={handleOpenWritten}
              onOpenBoard2024={handleOpenBoard2024}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {isInfoView && (
            <InfoView
              activeTab={view}
              onChangeTab={handleNavigate}
              onBackHome={() => handleNavigate('home')}
            />
          )}
        </Suspense>
      </div>

      <Footer onNavigate={handleNavigate} onStartTour={handleStartTour} />

      {/* Floating Study Ai Launcher (hidden in quiz and full-page Study Ai views) */}
      {showFloatingStudyAi && !studyDrawerOpen && (
        <button
          type="button"
          data-tour="study-ai-fab"
          onClick={() => setStudyDrawerOpen(true)}
          aria-label="Study Ai চ্যাট খুলুন"
          className="print-hide fixed bottom-5 right-4 z-40 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#0F6B4D] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#0C583F] active:scale-[0.98] sm:bottom-6 sm:right-6"
        >
          <MessageSquareText className="h-5 w-5" />
          <span>Study Ai</span>
        </button>
      )}

      {/* Slide-over Study Ai Chat Drawer */}
      {studyDrawerOpen && (
        <div
          className="print-hide fixed inset-0 z-50 flex justify-end bg-[#14241D]/40 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Study Ai চ্যাট"
          onClick={(e) => {
            if (e.target === e.currentTarget) setStudyDrawerOpen(false);
          }}
        >
          <div className="animate-slide-fade flex h-full w-full flex-col bg-white shadow-2xl sm:max-w-[440px]">
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E6DF] bg-[#0F6B4D] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#F6D38E]" />
                <div>
                  <p className="text-sm font-bold leading-tight">Study Ai</p>
                  <p className="text-[11px] text-white/85">দাখিল ও SSC প্রশ্নোত্তর সহায়ক</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setStudyDrawerOpen(false);
                    handleNavigate('studyai');
                  }}
                  title="পূর্ণ পর্দায় খুলুন"
                  aria-label="পূর্ণ পর্দায় খুলুন"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setStudyDrawerOpen(false)}
                  title="বন্ধ করুন"
                  aria-label="চ্যাট বন্ধ করুন"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1">
              <Suspense fallback={<ViewFallback />}>
                <StudyAiChat
                  compact
                  onStartQuiz={(id) => startQuiz(id, 'full')}
                  onOpenWritten={handleOpenWritten}
                  onOpenBoard2024={handleOpenBoard2024}
                  onCloseDrawer={() => setStudyDrawerOpen(false)}
                />
              </Suspense>
            </div>
          </div>
        </div>
      )}

      {/* First-visit interactive guided tour */}
      <SiteTour
        open={tourOpen}
        onFinish={handleFinishTour}
        onOpenStudyAi={() => setStudyDrawerOpen(true)}
      />
    </div>
  );
}
