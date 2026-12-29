import { ArrowLeft, Sparkles } from 'lucide-react';
import type { SubjectId } from '../types';
import { StudyAiChat } from './StudyAiChat';

interface StudyAiViewProps {
  onStartQuiz: (subjectId: SubjectId) => void;
  onOpenWritten: (subjectId: SubjectId) => void;
  onOpenBoard2024: (subjectId: SubjectId) => void;
  onBackHome: () => void;
}

export function StudyAiView({
  onStartQuiz,
  onOpenWritten,
  onOpenBoard2024,
  onBackHome,
}: StudyAiViewProps) {
  return (
    <main className="mx-auto max-w-[960px] px-4 py-5 sm:px-6 sm:py-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
          >
            <ArrowLeft className="h-4 w-4" />
            হোম পেজে ফিরে যান
          </button>
          <h1 className="font-display mt-1.5 flex items-center gap-2 text-2xl font-bold text-[#14241D] sm:text-3xl">
            <Sparkles className="h-6 w-6 text-[#B07D2B]" />
            Study Ai — দাখিল ও SSC সহায়ক
          </h1>
          <p className="mt-0.5 text-xs text-[#52635B] sm:text-sm">
            আমাদের ১৩টি বিষয়ের প্রশ্নব্যাংক, ২০২৪ বোর্ড প্রশ্নপত্র অথবা যেকোনো অংক/প্রশ্নের{' '}
            <strong>ছবি আপলোড</strong> করে ধাপে ধাপে সমাধান নিন।
          </p>
        </div>
      </div>

      <StudyAiChat
        onStartQuiz={onStartQuiz}
        onOpenWritten={onOpenWritten}
        onOpenBoard2024={onOpenBoard2024}
      />
    </main>
  );
}
