export type SubjectId =
  | 'quran'
  | 'hadith'
  | 'akaid'
  | 'arabic1'
  | 'arabic2'
  | 'bangla1'
  | 'bangla2'
  | 'english1'
  | 'english2'
  | 'math'
  | 'history'
  | 'ict'
  | 'mantik';

export type CategoryId = 'all' | 'religious' | 'general' | 'math_ict';

export interface Subject {
  id: SubjectId;
  order: number;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  isArabicSubject?: boolean;
  isEnglishSubject?: boolean;
  iconKey:
    | 'book-open'
    | 'scroll'
    | 'scale'
    | 'languages'
    | 'pen-tool'
    | 'feather'
    | 'type'
    | 'globe'
    | 'file-text'
    | 'sigma'
    | 'landmark'
    | 'cpu'
    | 'compass';
}

export interface Question {
  id: string;
  question: string;
  arabicQuote?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  topic: string;
  yearTag: string;
}

export interface SubjectProgress {
  bestScore: number;
  lastScore: number;
  lastTotal: number;
  attempts: number;
  lastPlayedAt: string;
  lastTimeSeconds: number;
  bestAccuracy: number;
  wrongQuestionIds: string[];
}

export type ProgressMap = Partial<Record<SubjectId, SubjectProgress>>;

export type QuizMode = 'full' | 'wrong_only';

export type AppView =
  | 'home'
  | 'quiz'
  | 'result'
  | 'written'
  | 'board2024'
  | 'studyai'
  | 'progress'
  | 'rules'
  | 'about'
  | 'terms'
  | 'privacy';

export interface WrittenSubQuestion {
  label: string;
  text: string;
  marks?: string;
}

export interface WrittenQuestion {
  id: string;
  type: string;
  marks: string;
  title: string;
  stem?: string;
  arabicQuote?: string;
  subQuestions?: WrittenSubQuestion[];
  answerOutline: string[];
  topic: string;
  yearTag: string;
}

export interface WrittenStudyState {
  completedIds: string[];
  bookmarkedIds: string[];
}

export interface QuizAnswerRecord {
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number;
}

export interface ActiveQuizResult {
  subjectId: SubjectId;
  mode: QuizMode;
  questions: Question[];
  answers: Record<string, QuizAnswerRecord>;
  score: number;
  wrongCount: number;
  skippedCount: number;
  total: number;
  accuracy: number;
  elapsedSeconds: number;
  maxStreak: number;
  completedAt: string;
  isNewBest: boolean;
}
