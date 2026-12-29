import type { SubjectId, WrittenQuestion } from '../../types';
import { QURAN_WRITTEN } from './quran';
import { HADITH_WRITTEN } from './hadith';
import { AKAID_WRITTEN } from './akaid';
import { ARABIC1_WRITTEN } from './arabic1';
import { ARABIC2_WRITTEN } from './arabic2';
import { BANGLA1_WRITTEN } from './bangla1';
import { BANGLA2_WRITTEN } from './bangla2';
import { ENGLISH1_WRITTEN } from './english1';
import { ENGLISH2_WRITTEN } from './english2';
import { MATH_WRITTEN } from './math';
import { HISTORY_WRITTEN } from './history';
import { ICT_WRITTEN } from './ict';
import { MANTIK_WRITTEN } from './mantik';

export const WRITTEN_BANK: Record<SubjectId, WrittenQuestion[]> = {
  quran: QURAN_WRITTEN,
  hadith: HADITH_WRITTEN,
  akaid: AKAID_WRITTEN,
  arabic1: ARABIC1_WRITTEN,
  arabic2: ARABIC2_WRITTEN,
  bangla1: BANGLA1_WRITTEN,
  bangla2: BANGLA2_WRITTEN,
  english1: ENGLISH1_WRITTEN,
  english2: ENGLISH2_WRITTEN,
  math: MATH_WRITTEN,
  history: HISTORY_WRITTEN,
  ict: ICT_WRITTEN,
  mantik: MANTIK_WRITTEN,
};

export const TOTAL_WRITTEN_COUNT = Object.values(WRITTEN_BANK).reduce(
  (sum, list) => sum + list.length,
  0
);
