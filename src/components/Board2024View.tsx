import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Printer,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { SubjectId } from '../types';
import { SUBJECT_MAP, SUBJECTS } from '../data/subjects';
import { BOARD_2024_PAPERS } from '../data/board2024';
import { toBanglaDigits } from '../utils/format';
import { SubjectIcon } from './SubjectIcon';

type TrackFilter = 'all' | 'both' | 'dakhil';

interface Board2024ViewProps {
  subjectId: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  onStartMcq: (id: SubjectId) => void;
  onOpenWritten: (id: SubjectId) => void;
  onBackHome: () => void;
}

export function Board2024View({
  subjectId,
  onSelectSubject,
  onStartMcq,
  onOpenWritten,
  onBackHome,
}: Board2024ViewProps) {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [zoomLevel, setZoomLevel] = useState<0 | 1 | 2>(1);
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const visibleSubjects = useMemo(() => {
    if (trackFilter === 'all') return SUBJECTS;
    return SUBJECTS.filter((s) => BOARD_2024_PAPERS[s.id].track === trackFilter);
  }, [trackFilter]);

  const activeSubjectId = visibleSubjects.some((s) => s.id === subjectId)
    ? subjectId
    : (visibleSubjects[0]?.id ?? subjectId);

  const subject = SUBJECT_MAP[activeSubjectId];
  const paper = BOARD_2024_PAPERS[activeSubjectId];

  const googleSearchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
    paper.googleImageQuery
  )}`;

  const fontClass =
    zoomLevel === 0 ? 'text-sm' : zoomLevel === 2 ? 'text-lg leading-relaxed' : 'text-[15px] leading-relaxed';

  const toggleAnswer = (key: string) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-7 sm:px-6 lg:py-10">
      {/* Header Row */}
      <div className="print-hide flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
          >
            <ArrowLeft className="h-4 w-4" />
            হোম পেজে ফিরে যান
          </button>

          <h1 className="font-display mt-2.5 text-2xl font-bold text-[#14241D] sm:text-3xl">
            ২০২৪ SSC ও দাখিল বোর্ড প্রশ্নপত্র
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#52635B]">
            বিষয় অনুযায়ী ২০২৪ সালের বোর্ড প্যাটার্ন প্রশ্নপত্র, দ্রুত পড়া ও প্রিন্টের সুবিধা এবং মূল
            স্ক্যানকৃত ছবি/PDF দেখার যাচাইকৃত সোর্স লিংক।
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-lg border border-[#CBD3C8] bg-white px-4 py-2 text-sm font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED] md:self-auto"
        >
          <Printer className="h-4 w-4 text-[#0F6B4D]" />
          প্রিন্ট / PDF সংরক্ষণ
        </button>
      </div>

      {/* Transparency Notice about external scanned photos */}
      <div className="print-hide mt-5 rounded-xl border border-[#B07D2B]/30 bg-[#FBF4E6]/70 px-4 py-3 text-xs leading-relaxed text-[#6B4B16] sm:text-sm">
        কপিরাইট ও মোবাইল স্পিড ঠিক রাখতে বাইরের সাইটের স্ক্যান করা ভারী ছবি সরাসরি এমবেড করা হয়নি।
        নিচে প্রতিটি বিষয়ের দ্রুতগতির ডিজিটাল প্রশ্নপত্র দেওয়া আছে, এবং মূল প্রশ্নপত্রের{' '}
        <strong>ছবি / PDF</strong> দেখতে নিচের যাচাইকৃত লিংক বা “Google-এ প্রশ্নপত্রের ছবি খুঁজুন”
        বাটন ব্যবহার করতে পারবেন।
      </div>

      {/* Track Filter + Subject Selector */}
      <div className="print-hide mt-5 space-y-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EFF2ED] p-1"
          role="tablist"
          aria-label="বোর্ড ধরন ফিল্টার"
        >
          {[
            { id: 'all', label: 'সকল বিষয় (১৩)' },
            { id: 'both', label: 'SSC ও দাখিল কমন (৫)' },
            { id: 'dakhil', label: 'মাদ্রাসা বিশেষ (৮)' },
          ].map((tab) => {
            const active = trackFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTrackFilter(tab.id as TrackFilter)}
                className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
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

        {/* Horizontal swipeable subject tabs */}
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="বিষয় নির্বাচন করুন"
        >
          {visibleSubjects.map((item) => {
            const active = item.id === activeSubjectId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectSubject(item.id);
                  setOpenAnswers({});
                }}
                className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#0F6B4D] bg-[#0F6B4D] text-white'
                    : 'border-[#E2E6DF] bg-white text-[#52635B] hover:border-[#0F6B4D]/45 hover:text-[#14241D]'
                }`}
              >
                <SubjectIcon iconKey={item.iconKey} className="h-3.5 w-3.5" />
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam Paper Toolbar */}
      <div className="print-hide mt-5 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border border-b-0 border-[#CBD3C8] bg-[#EFF2ED] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#14241D] sm:text-sm">
          <span className="rounded bg-[#0F6B4D] px-2 py-0.5 text-xs text-white">
            {paper.trackLabel}
          </span>
          <span>{subject.name}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-xs text-[#52635B]">জুম:</span>
          <button
            type="button"
            disabled={zoomLevel === 0}
            onClick={() => setZoomLevel((z) => (z > 0 ? ((z - 1) as 0 | 1 | 2) : z))}
            aria-label="লেখা ছোট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#CBD3C8] bg-white text-[#14241D] disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={zoomLevel === 2}
            onClick={() => setZoomLevel((z) => (z < 2 ? ((z + 1) as 0 | 1 | 2) : z))}
            aria-label="লেখা বড় করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#CBD3C8] bg-white text-[#14241D] disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Digital Question Paper Sheet */}
      <article className="rounded-b-2xl border border-[#CBD3C8] bg-white p-5 shadow-xs sm:p-9">
        {/* Authentic Exam Paper Masthead */}
        <header className="border-b-2 border-double border-[#14241D]/25 pb-5 text-center">
          <p className="font-display text-lg font-bold text-[#14241D] sm:text-xl">
            {paper.examHeading}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#0F6B4D] sm:text-base">
            {paper.paperSubtitle}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E6DF] pt-2.5 text-xs font-medium text-[#52635B] sm:text-sm">
            <span>{paper.timeText}</span>
            <span>{paper.marksText}</span>
          </div>
          <p className="mt-2 text-xs text-[#6E7E75]">মূল অধ্যায়: {paper.syllabusNote}</p>
        </header>

        {/* Questions List */}
        <div className={`mt-6 divide-y divide-[#EFF2ED] ${fontClass}`}>
          {paper.items.map((item, idx) => {
            const key = `${activeSubjectId}-${idx}`;
            const isOpen = Boolean(openAnswers[key]);

            return (
              <section key={key} className="py-5 first:pt-1 last:pb-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-[#14241D]">
                    <span className="font-num mr-2 text-[#0F6B4D]">{item.number}।</span>
                    {item.prompt}
                  </p>
                  <span className="font-num shrink-0 rounded bg-[#EFF2ED] px-2 py-0.5 text-xs font-semibold text-[#52635B]">
                    মান: {item.marks}
                  </span>
                </div>

                {item.arabicQuote && (
                  <p className="font-arabic mt-3 rounded-lg border border-[#E2E6DF] bg-[#F7F8F5] px-4 py-3 text-right text-xl leading-loose text-[#14241D] sm:text-2xl">
                    {item.arabicQuote}
                  </p>
                )}

                {item.subItems && item.subItems.length > 0 && (
                  <ul className="mt-3 space-y-1.5 pl-4 text-[#2B3D34]">
                    {item.subItems.map((sub, i) => (
                      <li key={i}>{sub}</li>
                    ))}
                  </ul>
                )}

                {item.options && item.options.length > 0 && (
                  <div className="mt-3 grid gap-2 pl-4 sm:grid-cols-2">
                    {item.options.map((opt, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-[#E2E6DF] bg-[#F7F8F5] px-3 py-2 text-[#14241D]"
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                <div className="print-hide mt-3">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(key)}
                    aria-expanded={isOpen}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg bg-[#EBF5F0] px-3 py-1 text-xs font-semibold text-[#0F6B4D] transition-colors hover:bg-[#D8EDE3]"
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" />
                        উত্তর / সংকেত লুকান
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" />
                        উত্তর / সংকেত দেখুন
                      </>
                    )}
                  </button>

                  {isOpen && (
                    <div className="animate-slide-fade mt-2.5 rounded-lg border border-[#199E6E]/35 bg-[#EAF7F1]/70 px-4 py-3 text-sm text-[#14241D]">
                      {item.answerHint}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Verified External Image / PDF Sources */}
        <div className="print-hide mt-8 border-t border-[#E2E6DF] pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-[#14241D]">
                ২০২৪ মূল প্রশ্নপত্রের ছবি ও PDF সোর্স
              </h2>
              <p className="text-xs text-[#6E7E75]">
                নতুন ট্যাবে যাচাইকৃত শিক্ষা পোর্টাল ও Google Images থেকে মূল প্রশ্নপত্র দেখুন
              </p>
            </div>

            <a
              href={googleSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F6B4D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0C583F] sm:text-sm"
            >
              <Search className="h-4 w-4" />
              Google-এ প্রশ্নপত্রের ছবি খুঁজুন
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {paper.verifiedSources.map((src) => (
              <a
                key={src.url + src.label}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E2E6DF] bg-[#F7F8F5] p-4 transition-colors hover:border-[#0F6B4D]/50 hover:bg-[#EBF5F0]/50"
              >
                <div>
                  <p className="text-sm font-semibold text-[#14241D]">{src.label}</p>
                  <p className="mt-0.5 text-xs text-[#52635B]">{src.note}</p>
                </div>
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6B4D]" />
              </a>
            ))}
          </div>
        </div>
      </article>

      {/* Bottom Quick Practice Actions */}
      <div className="print-hide mt-6 flex flex-col gap-3 rounded-xl border border-[#E2E6DF] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-[#14241D]">
            {subject.name} বিষয়ে আরও অনুশীলন করুন
          </p>
          <p className="text-xs text-[#52635B]">
            {toBanglaDigits(subject.totalQuestions)}টি MCQ কুইজ গেম অথবা বড় ও সৃজনশীল প্রশ্নপত্র খুলুন
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onStartMcq(activeSubjectId)}
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0F6B4D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F] sm:flex-none"
          >
            MCQ কুইজ খেলুন
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenWritten(activeSubjectId)}
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center rounded-lg border border-[#CBD3C8] bg-white px-4 py-2 text-sm font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED] sm:flex-none"
          >
            বড় ও সৃজনশীল প্রশ্ন
          </button>
        </div>
      </div>
    </main>
  );
}
