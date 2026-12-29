import type { ProgressMap } from '../types';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const OPTION_LABELS_BN = ['ক', 'খ', 'গ', 'ঘ'] as const;
export const OPTION_LABELS_EN = ['A', 'B', 'C', 'D'] as const;

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)] ?? digit);
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationBangla(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${toBanglaDigits(secs)} সেকেন্ড`;
  if (secs === 0) return `${toBanglaDigits(mins)} মিনিট`;
  return `${toBanglaDigits(mins)} মিনিট ${toBanglaDigits(secs)} সেকেন্ড`;
}

export interface GradeInfo {
  letter: string;
  label: string;
  message: string;
  tone: 'emerald' | 'gold' | 'slate' | 'rose';
}

export function getGradeInfo(accuracy: number): GradeInfo {
  if (accuracy >= 90) {
    return {
      letter: 'A+',
      label: 'অসাধারণ প্রস্তুতি',
      message: 'বোর্ড পরীক্ষায় দারুণ ফলাফলের জন্য আপনি পুরোপুরি প্রস্তুত।',
      tone: 'emerald',
    };
  }
  if (accuracy >= 80) {
    return {
      letter: 'A+',
      label: 'চমৎকার দক্ষতা',
      message: 'অল্প কিছু ভুল রিভিউ করলেই পূর্ণ নম্বর পাওয়া সম্ভব।',
      tone: 'emerald',
    };
  }
  if (accuracy >= 70) {
    return {
      letter: 'A',
      label: 'ভালো প্রস্তুতি',
      message: 'নিয়মিত চর্চা ধরে রাখুন এবং ভুল উত্তরগুলো আবার অনুশীলন করুন।',
      tone: 'gold',
    };
  }
  if (accuracy >= 60) {
    return {
      letter: 'A-',
      label: 'মাঝারি প্রস্তুতি',
      message: 'গুরুত্বপূর্ণ টপিকগুলো আরেকবার রিভিশন দিলে স্কোর দ্রুত বাড়বে।',
      tone: 'gold',
    };
  }
  if (accuracy >= 50) {
    return {
      letter: 'B',
      label: 'আরও অনুশীলন প্রয়োজন',
      message: 'ব্যাখ্যাগুলো মনোযোগ দিয়ে পড়ুন এবং ভুল প্রশ্নগুলো পুনরায় খেলুন।',
      tone: 'slate',
    };
  }
  return {
    letter: 'C',
    label: 'শুরুটা ভালো হয়েছে',
    message: 'পাঠ্যবই ও প্রতিটি প্রশ্নের ব্যাখ্যা দেখে আবার চেষ্টা করুন।',
    tone: 'rose',
  };
}

const PROGRESS_STORAGE_KEY = 'dakhil_mcq_progress_v1';
const SOUND_STORAGE_KEY = 'dakhil_mcq_sound_v1';

export function loadProgress(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAllProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function loadSoundPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore errors
  }
}

const WRITTEN_STORAGE_KEY = 'dakhil_written_study_v1';

export function loadWrittenStudyState(): { completedIds: string[]; bookmarkedIds: string[] } {
  if (typeof window === 'undefined') return { completedIds: [], bookmarkedIds: [] };
  try {
    const raw = window.localStorage.getItem(WRITTEN_STORAGE_KEY);
    if (!raw) return { completedIds: [], bookmarkedIds: [] };
    const parsed = JSON.parse(raw);
    return {
      completedIds: Array.isArray(parsed?.completedIds) ? parsed.completedIds : [],
      bookmarkedIds: Array.isArray(parsed?.bookmarkedIds) ? parsed.bookmarkedIds : [],
    };
  } catch {
    return { completedIds: [], bookmarkedIds: [] };
  }
}

export function saveWrittenStudyState(state: {
  completedIds: string[];
  bookmarkedIds: string[];
}): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WRITTEN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}
