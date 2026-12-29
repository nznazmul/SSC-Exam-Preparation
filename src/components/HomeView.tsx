import { useMemo, useState } from 'react';
import { ArrowRight, BookOpenText, FileText, RotateCcw, Search } from 'lucide-react';
import type { CategoryId, ProgressMap, Subject, SubjectId, WrittenStudyState } from '../types';
import { SUBJECTS } from '../data/subjects';
import { TOTAL_QUESTION_COUNT } from '../data/questions';
import { TOTAL_WRITTEN_COUNT, WRITTEN_BANK } from '../data/written';
import { toBanglaDigits } from '../utils/format';
import { SubjectIcon } from './SubjectIcon';
import { HeroSlider } from './HeroSlider';
import { SubjectSlider } from './SubjectSlider';

interface HomeViewProps {
  progress: ProgressMap;
  writtenState: WrittenStudyState;
  onStartQuiz: (subjectId: SubjectId, mode?: 'full' | 'wrong_only') => void;
  onOpenWritten: (subjectId: SubjectId) => void;
  onOpenBoard2024: (subjectId?: SubjectId) => void;
  onViewProgress: () => void;
  onOpenRules: () => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'সকল বিষয় (১৩)' },
  { id: 'religious', label: 'আরবি ও ধর্মীয় (৭)' },
  { id: 'general', label: 'ভাষা ও সাধারণ (৪)' },
  { id: 'math_ict', label: 'গণিত ও প্রযুক্তি (২)' },
];

export function HomeView({
  progress,
  writtenState,
  onStartQuiz,
  onOpenWritten,
  onOpenBoard2024,
  onViewProgress,
  onOpenRules,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUBJECTS.filter((subject) => {
      const matchesCategory =
        selectedCategory === 'all' || subject.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        subject.name.toLowerCase().includes(q) ||
        subject.subtitle.toLowerCase().includes(q) ||
        subject.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const stats = useMemo(() => {
    const entries = Object.values(progress).filter(Boolean);
    const completedSubjects = entries.length;
    const totalAttempts = entries.reduce((sum, p) => sum + (p?.attempts ?? 0), 0);
    const avgBestAccuracy =
      completedSubjects > 0
        ? Math.round(
            entries.reduce((sum, p) => sum + (p?.bestAccuracy ?? 0), 0) / completedSubjects
          )
        : 0;
    const totalWrongPending = entries.reduce(
      (sum, p) => sum + (p?.wrongQuestionIds?.length ?? 0),
      0
    );
    return { completedSubjects, totalAttempts, avgBestAccuracy, totalWrongPending };
  }, [progress]);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
      {/* Interactive Hero Feature Slider */}
      <div data-tour="hero-slider">
        <HeroSlider
          totalMcq={TOTAL_QUESTION_COUNT}
          totalWritten={TOTAL_WRITTEN_COUNT}
          onOpenBoard2024={() => onOpenBoard2024()}
          onOpenWritten={() => onOpenWritten('quran')}
          onViewProgress={onViewProgress}
          onOpenRules={onOpenRules}
        />
      </div>

      {/* Full-width 4-Column Stats Strip */}
      <section
        aria-label="সারসংক্ষেপ পরিসংখ্যান"
        className="mt-6 grid grid-cols-2 divide-y divide-[#E2E6DF] overflow-hidden rounded-xl border border-[#E2E6DF] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-[#6E7E75]">মোট MCQ ও বড় প্রশ্ন</p>
          <p className="font-num mt-1.5 text-2xl font-bold text-[#14241D]">
            {toBanglaDigits(TOTAL_QUESTION_COUNT)}{' '}
            <span className="text-sm font-normal text-[#52635B]">
              · {toBanglaDigits(TOTAL_WRITTEN_COUNT)} বড়
            </span>
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-[#6E7E75]">অনুশীলন করা বিষয়</p>
          <p className="font-num mt-1.5 text-2xl font-bold text-[#0F6B4D]">
            {toBanglaDigits(stats.completedSubjects)}
            <span className="text-sm font-normal text-[#52635B]"> / {toBanglaDigits(SUBJECTS.length)}</span>
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-[#6E7E75]">গড় সেরা নির্ভুলতা</p>
          <p className="font-num mt-1.5 text-2xl font-bold text-[#B07D2B]">
            {stats.completedSubjects > 0 ? `${toBanglaDigits(stats.avgBestAccuracy)}%` : '—'}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-[#6E7E75]">পুনঃঅনুশীলনের ভুল প্রশ্ন</p>
          <p className="font-num mt-1.5 text-2xl font-bold text-[#14241D]">
            {toBanglaDigits(stats.totalWrongPending)}
            <span className="text-sm font-normal text-[#52635B]"> টি</span>
          </p>
        </div>
      </section>

      {/* Horizontal Touch-Friendly Subject Slider */}
      <div data-tour="subject-slider">
        <SubjectSlider
          subjects={SUBJECTS}
          onStartQuiz={(id) => onStartQuiz(id, 'full')}
          onOpenBoard2024={(id) => onOpenBoard2024(id)}
        />
      </div>

      {/* Filter & Search Toolbar */}
      <section
        id="subjects-grid"
        data-tour="subjects-section"
        className="mt-10 scroll-mt-24"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14241D] sm:text-[28px]">
              বিষয়ভিত্তিক প্রশ্নপত্রসমূহ
            </h2>
            <p className="mt-1 text-sm text-[#52635B]">
              প্রতিটি বিষয়ে ৪০টি MCQ · ৬টি বড়/সৃজনশীল প্রশ্ন · সময় ৪০ মিনিট
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7E75]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="বিষয় খুঁজুন (যেমন: মানতিক, গণিত)..."
              className="min-h-[42px] w-full rounded-lg border border-[#E2E6DF] bg-white py-2 pl-9 pr-3 text-sm text-[#14241D] placeholder:text-[#6E7E75] focus:border-[#0F6B4D] focus:outline-none"
            />
          </div>
        </div>

        {/* Interactive Filter Tabs (swipeable on mobile) */}
        <div
          className="no-scrollbar mt-5 flex items-center gap-1.5 overflow-x-auto rounded-xl bg-[#EFF2ED] p-1 sm:flex-wrap"
          role="tablist"
          aria-label="বিষয়ের বিভাগ ফিল্টার"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white text-[#0F6B4D] shadow-sm'
                    : 'text-[#52635B] hover:text-[#14241D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 13 Subject Cards Grid */}
        {filteredSubjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#E2E6DF] bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#14241D]">
              “{searchQuery}” নামে কোনো বিষয় পাওয়া যায়নি
            </p>
            <p className="mt-1 text-sm text-[#52635B]">
              অন্য কোনো নাম লিখে খুঁজুন অথবা ফিল্টার রিসেট করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[#CBD3C8] px-4 py-2 text-sm font-medium text-[#14241D] hover:bg-[#EFF2ED]"
            >
              সব বিষয় দেখুন
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((subject: Subject) => {
              const subjProgress = progress[subject.id];
              const hasPlayed = Boolean(subjProgress && subjProgress.attempts > 0);
              const wrongCount = subjProgress?.wrongQuestionIds.length ?? 0;

              return (
                <article
                  key={subject.id}
                  className="group flex flex-col justify-between rounded-xl border border-[#E2E6DF] bg-white p-5 transition-colors hover:border-[#0F6B4D]/45"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF5F0] text-[#0F6B4D]">
                        <SubjectIcon iconKey={subject.iconKey} className="h-5 w-5" />
                      </div>
                      <span className="font-num text-xs font-medium text-[#6E7E75]">
                        {String(subject.order).padStart(2, '0')} · {subject.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-[#14241D]">
                      {subject.name}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs text-[#6E7E75] ${
                        subject.isArabicSubject ? 'font-arabic text-right text-sm' : ''
                      }`}
                    >
                      {subject.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#52635B]">
                      {subject.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#EFF2ED] pt-4">
                    <div className="flex items-center justify-between text-xs text-[#52635B]">
                      <span>
                        {toBanglaDigits(subject.totalQuestions)}টি MCQ ·{' '}
                        {toBanglaDigits((WRITTEN_BANK[subject.id] ?? []).length)}টি বড় প্রশ্ন
                      </span>
                      {hasPlayed && subjProgress ? (
                        <span className="font-semibold text-[#0F6B4D]">
                          সেরা: {toBanglaDigits(subjProgress.bestScore)}/
                          {toBanglaDigits(subject.totalQuestions)}
                        </span>
                      ) : (
                        <span className="text-[#6E7E75]">
                          {(() => {
                            const wList = WRITTEN_BANK[subject.id] ?? [];
                            const wDone = wList.filter((q) =>
                              writtenState.completedIds.includes(q.id)
                            ).length;
                            return wDone > 0
                              ? `বড় পড়া: ${toBanglaDigits(wDone)}/${toBanglaDigits(wList.length)}`
                              : 'নতুন শুরু করুন';
                          })()}
                        </span>
                      )}
                    </div>

                    {hasPlayed && subjProgress && (
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFF2ED]">
                        <div
                          className="h-full rounded-full bg-[#0F6B4D] transition-all duration-300"
                          style={{ width: `${Math.min(100, subjProgress.bestAccuracy)}%` }}
                        />
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onStartQuiz(subject.id, 'full')}
                        className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F6B4D] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0C583F]"
                      >
                        MCQ কুইজ
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenWritten(subject.id)}
                        className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBD3C8] bg-white px-3 py-2 text-sm font-medium text-[#14241D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] hover:text-[#0F6B4D]"
                      >
                        <BookOpenText className="h-4 w-4" />
                        বড় প্রশ্ন
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenBoard2024(subject.id)}
                        className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E6DF] bg-[#F7F8F5] px-3 py-1.5 text-xs font-medium text-[#52635B] transition-colors hover:border-[#B07D2B] hover:bg-[#FBF4E6] hover:text-[#96671E]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        ২০২৪ বোর্ড প্রশ্নপত্র
                      </button>

                      {wrongCount > 0 && (
                        <button
                          type="button"
                          onClick={() => onStartQuiz(subject.id, 'wrong_only')}
                          title={`সর্বশেষ ভুল করা ${toBanglaDigits(wrongCount)}টি প্রশ্ন আবার খেলুন`}
                          className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#DF4B52]/40 bg-[#FDEEEF]/60 px-3 py-1.5 text-xs font-medium text-[#C9333A] transition-colors hover:bg-[#FDEEEF]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          ভুল করা {toBanglaDigits(wrongCount)}টি MCQ আবার খেলুন
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
