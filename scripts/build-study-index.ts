import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUBJECTS } from '../src/data/subjects';
import { QUESTION_BANK } from '../src/data/questions';
import { WRITTEN_BANK } from '../src/data/written';
import { BOARD_2024_PAPERS } from '../src/data/board2024';
import type { SubjectId } from '../src/types';

export interface KnowledgeDoc {
  id: string;
  kind: 'mcq' | 'written' | 'board2024' | 'subject';
  subjectId: SubjectId;
  subjectName: string;
  title: string;
  text: string;
  answer: string;
  topic: string;
  yearTag: string;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'server-data');
const outFile = path.join(outDir, 'study-index.json');

const docs: KnowledgeDoc[] = [];

for (const subject of SUBJECTS) {
  docs.push({
    id: `subject-${subject.id}`,
    kind: 'subject',
    subjectId: subject.id,
    subjectName: subject.name,
    title: `${subject.name} (${subject.subtitle})`,
    text: `${subject.name} ${subject.subtitle} ${subject.categoryLabel} ${subject.description}`,
    answer: `দাখিল প্রস্তুতি সাইটে ${subject.name} বিষয়ে ${subject.totalQuestions}টি MCQ, ৬টি বড় ও সৃজনশীল প্রশ্ন এবং ২০২৪ বোর্ড প্যাটার্ন প্রশ্নপত্র রয়েছে।`,
    topic: subject.categoryLabel,
    yearTag: 'দাখিল সিলেবাস',
  });

  for (const q of QUESTION_BANK[subject.id] ?? []) {
    const optionLabels = ['ক', 'খ', 'গ', 'ঘ'];
    const correctText = `${optionLabels[q.correctIndex] ?? ''}) ${q.options[q.correctIndex] ?? ''}`;
    docs.push({
      id: q.id,
      kind: 'mcq',
      subjectId: subject.id,
      subjectName: subject.name,
      title: q.question,
      text: `${subject.name} ${q.topic} ${q.question} ${q.arabicQuote ?? ''} ${q.options.join(' ')} ${q.explanation}`,
      answer: `সঠিক উত্তর: ${correctText}। ব্যাখ্যা: ${q.explanation}`,
      topic: q.topic,
      yearTag: q.yearTag,
    });
  }

  for (const w of WRITTEN_BANK[subject.id] ?? []) {
    const subs = (w.subQuestions ?? []).map((s) => `(${s.label}) ${s.text}`).join(' | ');
    docs.push({
      id: w.id,
      kind: 'written',
      subjectId: subject.id,
      subjectName: subject.name,
      title: w.title,
      text: `${subject.name} ${w.type} ${w.topic} ${w.title} ${w.stem ?? ''} ${w.arabicQuote ?? ''} ${subs} ${w.answerOutline.join(' ')}`,
      answer: w.answerOutline.join(' '),
      topic: w.topic,
      yearTag: w.yearTag,
    });
  }

  const paper = BOARD_2024_PAPERS[subject.id];
  if (paper) {
    for (let i = 0; i < paper.items.length; i++) {
      const item = paper.items[i];
      const extras = [
        item.arabicQuote ?? '',
        ...(item.subItems ?? []),
        ...(item.options ?? []),
      ].join(' ');
      docs.push({
        id: `board2024-${subject.id}-${i + 1}`,
        kind: 'board2024',
        subjectId: subject.id,
        subjectName: subject.name,
        title: `${paper.trackLabel} — ${item.prompt}`,
        text: `${subject.name} ২০২৪ 2024 ${paper.trackLabel} ${paper.syllabusNote} ${item.prompt} ${extras} ${item.answerHint}`,
        answer: item.answerHint,
        topic: paper.paperSubtitle,
        yearTag: paper.trackLabel,
      });
    }
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  outFile,
  JSON.stringify({
    generatedAt: new Date().toISOString(),
    counts: {
      subjects: SUBJECTS.length,
      totalDocs: docs.length,
    },
    subjects: SUBJECTS.map((s) => ({
      id: s.id,
      name: s.name,
      subtitle: s.subtitle,
      categoryLabel: s.categoryLabel,
    })),
    docs,
  }),
  'utf8'
);

console.log(`Built Study Ai knowledge index: ${docs.length} docs -> server-data/study-index.json`);
