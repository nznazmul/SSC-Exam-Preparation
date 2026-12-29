import type { Question, SubjectId } from '../../types';
import { QURAN_QUESTIONS } from './quran';
import { HADITH_QUESTIONS } from './hadith';
import { AKAID_QUESTIONS } from './akaid';
import { ARABIC1_QUESTIONS } from './arabic1';
import { ARABIC2_QUESTIONS } from './arabic2';
import { BANGLA1_QUESTIONS } from './bangla1';
import { BANGLA2_QUESTIONS } from './bangla2';
import { ENGLISH1_QUESTIONS } from './english1';
import { ENGLISH2_QUESTIONS } from './english2';
import { MATH_QUESTIONS } from './math';
import { HISTORY_QUESTIONS } from './history';
import { ICT_QUESTIONS } from './ict';
import { MANTIK_QUESTIONS } from './mantik';

export const QUESTION_BANK: Record<SubjectId, Question[]> = {
  quran: QURAN_QUESTIONS,
  hadith: HADITH_QUESTIONS,
  akaid: AKAID_QUESTIONS,
  arabic1: ARABIC1_QUESTIONS,
  arabic2: ARABIC2_QUESTIONS,
  bangla1: BANGLA1_QUESTIONS,
  bangla2: BANGLA2_QUESTIONS,
  english1: ENGLISH1_QUESTIONS,
  english2: ENGLISH2_QUESTIONS,
  math: MATH_QUESTIONS,
  history: HISTORY_QUESTIONS,
  ict: ICT_QUESTIONS,
  mantik: MANTIK_QUESTIONS,
};

export const TOTAL_QUESTION_COUNT = Object.values(QUESTION_BANK).reduce(
  (sum, list) => sum + list.length,
  0
);
