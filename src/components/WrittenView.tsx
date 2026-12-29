import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Search,
} from 'lucide-react';
import type { SubjectId, WrittenQuestion, WrittenStudyState } from '../types';
import { SUBJECT_MAP, SUBJECTS } from '../data/subjects';
import { WRITTEN_BANK } from '../data/written';
import { toBanglaDigits } from '../utils/format';
import { SubjectIcon } from './SubjectIcon';

type WrittenFilter = 'all' | 'bookmarked' | 'unread' | 'completed';

interface WrittenViewProps {
  subjectId: SubjectId;
  studyState: WrittenStudyState;
  onSelectSubject: (subjectId: SubjectId) => void;
  onToggleCompleted: (questionId: string) => void;
  onToggleBookmarked: (questionId: string) => void;
  onStartMcq: (subjectId: SubjectId) => void;
  onBackHome: () => void;
}

export function WrittenView({
  subjectId,
  studyState,
  onSelectSubject,
  onToggleCompleted,
  onToggleBookmarked,
  onStartMcq,
  onBackHome,
}: WrittenViewProps) {
  const [filter, setFilter] = useState<WrittenFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const subject = SUBJECT_MAP[subjectId];
  const questions = WRITTEN_BANK[subjectId] ?? [];

  const completedSet = useMemo(() => new Set(studyState.completedIds), [studyState.completedIds]);
  const bookmarkedSet = useMemo(
    () => new Set(studyState.bookmarkedIds),
    [studyState.bookmarkedIds]
  );

  const subjectStats = useMemo(() => {
    const completed = questions.filter((q) => completedSet.has(q.id)).length;
    const bookmarked = questions.filter((q) => bookmarkedSet.has(q.id)).length;
    return { total: questions.length, completed, bookmarked, unread: questions.length - completed };
  }, [questions, completedSet, bookmarkedSet]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (filter === 'completed' && !completedSet.has(item.id)) return false;
      if (filter === 'unread' && completedSet.has(item.id)) return false;
      if (filter === 'bookmarked' && !bookmarkedSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        (item.stem?.toLowerCase().includes(q) ?? false) ||
        item.type.toLowerCase().includes(q)
      );
    });
  }, [questions, filter, searchQuery, completedSet, bookmarkedSet]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const allOpen = filteredQuestions.every((q) => expandedIds[q.id]);
    if (allOpen) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of filteredQuestions) next[q.id] = true;
      setExpandedIds(next);
    }
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10">
      {/* Top Subject Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
          >
            <ArrowLeft className="h-4 w-4" />
            সকল বিষয়ে ফিরে যান
          </button>
          <div className="mt-2.5 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF5F0] text-[#0F6B4D]">
              <SubjectIcon iconKey={subject.iconKey} className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#14241D] sm:text-3xl">
                {subject.name} — বড় ও সৃজনশীল প্রশ্ন
              </h1>
              <p className="mt-0.5 text-xs text-[#52635B] sm:text-sm">
                দাখিল বোর্ড সিলেবাস অনুযায়ী · মোট {toBanglaDigits(subjectStats.total)}টি প্রশ্ন · পড়া সম্পন্ন:{' '}
                <span className="font-semibold text-[#0F6B4D]">
                  {toBanglaDigits(subjectStats.completed)}/{toBanglaDigits(subjectStats.total)}
                </span>
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartMcq(subjectId)}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg bg-[#0F6B4D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F] md:self-auto"
        >
          এই বিষয়ের ৪০টি MCQ খেলুন
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Horizontal 13-Subject Switcher */}
      <div
        className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="বিষয় পরিবর্তন করুন"
      >
        {SUBJECTS.map((item) => {
          const active = item.id === subjectId;
          const itemQuestions = WRITTEN_BANK[item.id] ?? [];
          const doneCount = itemQuestions.filter((q) => completedSet.has(q.id)).length;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                onSelectSubject(item.id);
                setFilter('all');
                setSearchQuery('');
              }}
              className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'border-[#0F6B4D] bg-[#0F6B4D] text-white'
                  : 'border-[#E2E6DF] bg-white text-[#52635B] hover:border-[#0F6B4D]/45 hover:text-[#14241D]'
              }`}
            >
              {item.name}
              {doneCount > 0 && (
                <span
                  className={`font-num ml-1.5 text-xs ${
                    active ? 'text-white/85' : 'text-[#0F6B4D]'
                  }`}
                >
                  ({toBanglaDigits(doneCount)}/{toBanglaDigits(itemQuestions.length)})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filter & Search Row */}
      <div className="mt-5 flex flex-col gap-3 rounded-xl border border-[#E2E6DF] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF2ED] p-1"
          role="tablist"
          aria-label="বড় প্রশ্ন ফিল্টার"
        >
          {[
            { id: 'all', label: `সব (${toBanglaDigits(subjectStats.total)})` },
            { id: 'unread', label: `বাকি (${toBanglaDigits(subjectStats.unread)})` },
            { id: 'completed', label: `পড়া হয়েছে (${toBanglaDigits(subjectStats.completed)})` },
            { id: 'bookmarked', label: `বুকমার্ক (${toBanglaDigits(subjectStats.bookmarked)})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id as WrittenFilter)}
              className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-white text-[#0F6B4D] shadow-sm'
                  : 'text-[#52635B] hover:text-[#14241D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7E75]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="প্রশ্ন বা অধ্যায় খুঁজুন..."
              className="min-h-[38px] w-full rounded-lg border border-[#E2E6DF] bg-[#F7F8F5] py-1.5 pl-9 pr-3 text-sm text-[#14241D] placeholder:text-[#6E7E75] focus:border-[#0F6B4D] focus:bg-white focus:outline-none"
            />
          </div>

          {filteredQuestions.length > 0 && (
            <button
              type="button"
              onClick={expandAll}
              className="min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-[#CBD3C8] bg-white px-3 py-1.5 text-xs font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED]"
            >
              {filteredQuestions.every((q) => expandedIds[q.id])
                ? 'সব উত্তর লুকান'
                : 'সব উত্তর দেখুন'}
            </button>
          )}
        </div>
      </div>

      {/* Written / Creative Question Cards */}
      {filteredQuestions.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#E2E6DF] bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#14241D]">
            এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[#CBD3C8] px-4 py-2 text-sm font-medium text-[#14241D] hover:bg-[#EFF2ED]"
          >
            সব প্রশ্ন দেখুন
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {filteredQuestions.map((item: WrittenQuestion) => {
            const indexNum = questions.findIndex((q) => q.id === item.id) + 1;
            const isExpanded = Boolean(expandedIds[item.id]);
            const isCompleted = completedSet.has(item.id);
            const isBookmarked = bookmarkedSet.has(item.id);

            return (
              <article
                key={item.id}
                className={`rounded-2xl border bg-white p-6 transition-colors sm:p-7 ${
                  isCompleted ? 'border-[#199E6E]/45' : 'border-[#E2E6DF]'
                }`}
              >
                {/* Quiet Unboxed Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E7E75]">
                  <div className="flex flex-wrap items-center gap-2 font-medium">
                    <span className="font-num font-bold text-[#0F6B4D]">
                      প্রশ্ন {toBanglaDigits(indexNum)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B07D2B]">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.marks}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.yearTag}</span>
                  </div>

                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B875B]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      পড়া সম্পন্ন
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2
                  className={`mt-3 text-lg font-bold leading-snug text-[#14241D] sm:text-xl ${
                    subject.isEnglishSubject ? 'font-num' : ''
                  }`}
                >
                  {item.title}
                </h2>

                {/* Optional Arabic Quote */}
                {item.arabicQuote && (
                  <div className="mt-4 rounded-xl border border-[#E2E6DF] bg-[#F7F8F5] px-5 py-3.5 text-right">
                    <p className="font-arabic text-2xl font-normal leading-loose text-[#14241D]">
                      {item.arabicQuote}
                    </p>
                  </div>
                )}

                {/* Optional Stem / উদ্দীপক */}
                {item.stem && (
                  <p className="mt-3.5 rounded-xl bg-[#F7F8F5] px-4 py-3 text-[15px] leading-relaxed text-[#14241D]">
                    {item.stem}
                  </p>
                )}

                {/* Sub-questions (ক, খ, গ, ঘ) */}
                {item.subQuestions && item.subQuestions.length > 0 && (
                  <div className="mt-4 divide-y divide-[#EFF2ED] rounded-xl border border-[#EFF2ED]">
                    {item.subQuestions.map((sub) => (
                      <div
                        key={sub.label}
                        className="flex items-start justify-between gap-4 px-4 py-3 text-[15px]"
                      >
                        <p className="leading-relaxed text-[#14241D]">
                          <span className="mr-2 font-bold text-[#0F6B4D]">({sub.label})</span>
                          {sub.text}
                        </p>
                        {sub.marks && (
                          <span className="font-num shrink-0 text-xs font-medium text-[#6E7E75]">
                            {sub.marks}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Expandable Answer Outline */}
                {isExpanded && (
                  <div className="animate-slide-fade mt-5 rounded-xl border border-[#199E6E]/35 bg-[#EAF7F1]/60 p-5">
                    <h3 className="text-sm font-bold text-[#0B6645]">
                      নমুনা উত্তর ও মূল পয়েন্টসমূহ
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#14241D]">
                      {item.answerOutline.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B875B]" />
                          <span
                            className={
                              subject.isArabicSubject && /[\u0600-\u06FF]/.test(line)
                                ? 'leading-loose'
                                : ''
                            }
                          >
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFF2ED] pt-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#EFF2ED] px-4 py-2 text-sm font-semibold text-[#14241D] transition-colors hover:bg-[#E2E6DF]"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4 text-[#0F6B4D]" />
                        উত্তর লুকান
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 text-[#0F6B4D]" />
                        উত্তর ও মূল পয়েন্ট দেখুন
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBookmarked(item.id)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isBookmarked
                          ? 'border-[#B07D2B] bg-[#FBF4E6] text-[#96671E]'
                          : 'border-[#CBD3C8] bg-white text-[#52635B] hover:bg-[#EFF2ED] hover:text-[#14241D]'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                      />
                      {isBookmarked ? 'বুকমার্ক করা' : 'বুকমার্ক'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCompleted(item.id)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isCompleted
                          ? 'border-[#199E6E] bg-[#EAF7F1] text-[#0B6645]'
                          : 'border-[#CBD3C8] bg-white text-[#52635B] hover:bg-[#EFF2ED] hover:text-[#14241D]'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          সম্পন্ন
                        </>
                      ) : (
                        <>
                          <Circle className="h-3.5 w-3.5" />
                          পড়া হিসেবে চিহ্নিত
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
