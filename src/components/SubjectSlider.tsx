import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import type { Subject, SubjectId } from '../types';
import { toBanglaDigits } from '../utils/format';
import { SubjectIcon } from './SubjectIcon';

interface SubjectSliderProps {
  subjects: Subject[];
  onStartQuiz: (subjectId: SubjectId) => void;
  onOpenBoard2024: (subjectId: SubjectId) => void;
}

export function SubjectSlider({
  subjects,
  onStartQuiz,
  onOpenBoard2024,
}: SubjectSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section className="mt-8" aria-label="দ্রুত বিষয় স্লাইডার">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#14241D] sm:text-2xl">
            দ্রুত অনুশীলন ও ২০২৪ প্রশ্নপত্র
          </h2>
          <p className="mt-0.5 text-xs text-[#52635B] sm:text-sm">
            ডানে-বামে সোয়াইপ করে সরাসরি যেকোনো বিষয়ে যান
          </p>
        </div>

        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            aria-label="বামে স্ক্রল করুন"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] hover:text-[#0F6B4D]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            aria-label="ডানে স্ক্রল করুন"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] hover:text-[#0F6B4D]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2"
      >
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="flex w-[240px] shrink-0 snap-start flex-col justify-between rounded-xl border border-[#E2E6DF] bg-white p-4 transition-colors hover:border-[#0F6B4D]/45 sm:w-[258px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF5F0] text-[#0F6B4D]">
                <SubjectIcon iconKey={subject.iconKey} className="h-4 w-4" />
              </div>
              <span className="font-num text-[11px] font-medium text-[#6E7E75]">
                {toBanglaDigits(subject.order)}/১৩
              </span>
            </div>

            <div className="mt-3">
              <h3 className="truncate text-[15px] font-bold text-[#14241D]">
                {subject.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#6E7E75]">
                {toBanglaDigits(subject.totalQuestions)} MCQ · ২০২৪ বোর্ড প্রশ্ন
              </p>
            </div>

            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onStartQuiz(subject.id)}
                className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#0F6B4D] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0C583F]"
              >
                কুইজ
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenBoard2024(subject.id)}
                className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#CBD3C8] bg-[#F7F8F5] px-2.5 text-xs font-medium text-[#14241D] transition-colors hover:border-[#B07D2B] hover:bg-[#FBF4E6] hover:text-[#96671E]"
              >
                <FileText className="h-3.5 w-3.5" />
                ২০২৪ প্রশ্ন
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
