import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Trash2 } from 'lucide-react';
import type { ProgressMap, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { formatDurationBangla, toBanglaDigits } from '../utils/format';

interface ProgressViewProps {
  progress: ProgressMap;
  onStartQuiz: (subjectId: SubjectId, mode?: 'full' | 'wrong_only') => void;
  onResetAll: () => void;
}

export function ProgressView({ progress, onStartQuiz, onResetAll }: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const summary = useMemo(() => {
    const entries = Object.values(progress).filter(Boolean);
    const playedCount = entries.length;
    const totalAttempts = entries.reduce((sum, p) => sum + (p?.attempts ?? 0), 0);
    const avgAccuracy =
      playedCount > 0
        ? Math.round(entries.reduce((sum, p) => sum + (p?.bestAccuracy ?? 0), 0) / playedCount)
        : 0;
    const totalBestScore = entries.reduce((sum, p) => sum + (p?.bestScore ?? 0), 0);
    return { playedCount, totalAttempts, avgAccuracy, totalBestScore };
  }, [progress]);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#14241D]">
            আপনার প্রস্তুতির অগ্রগতি
          </h1>
          <p className="mt-1.5 text-sm text-[#52635B]">
            ১৩টি বিষয়ের প্রতিটি সেরা স্কোর, নির্ভুলতা ও সর্বশেষ ভুল প্রশ্নের হিসাব আপনার এই ডিভাইসে
            সংরক্ষিত আছে।
          </p>
        </div>

        {summary.playedCount > 0 && (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 self-start rounded-lg border border-[#CBD3C8] bg-white px-4 py-2 text-xs font-medium text-[#C9333A] transition-colors hover:bg-[#FDEEEF] sm:self-auto"
          >
            <Trash2 className="h-4 w-4" />
            সব স্কোর মুছে ফেলুন
          </button>
        )}
      </div>

      {/* Overview Strip */}
      <section className="mt-6 grid grid-cols-2 divide-y divide-[#E2E6DF] overflow-hidden rounded-xl border border-[#E2E6DF] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs text-[#6E7E75]">সম্পন্ন বিষয়</p>
          <p className="font-num mt-1 text-2xl font-bold text-[#0F6B4D]">
            {toBanglaDigits(summary.playedCount)} / {toBanglaDigits(SUBJECTS.length)}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#6E7E75]">মোট প্রচেষ্টা</p>
          <p className="font-num mt-1 text-2xl font-bold text-[#14241D]">
            {toBanglaDigits(summary.totalAttempts)} বার
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#6E7E75]">গড় সেরা নির্ভুলতা</p>
          <p className="font-num mt-1 text-2xl font-bold text-[#B07D2B]">
            {summary.playedCount > 0 ? `${toBanglaDigits(summary.avgAccuracy)}%` : '—'}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#6E7E75]">মোট সেরা নম্বর</p>
          <p className="font-num mt-1 text-2xl font-bold text-[#14241D]">
            {toBanglaDigits(summary.totalBestScore)} / {toBanglaDigits(SUBJECTS.length * 40)}
          </p>
        </div>
      </section>

      {/* 13 Subject Progress Table */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-[#E2E6DF] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E6DF] bg-[#F7F8F5] text-xs font-semibold text-[#52635B]">
                <th className="px-5 py-3.5">ক্রম</th>
                <th className="px-5 py-3.5">বিষয়ের নাম</th>
                <th className="px-5 py-3.5">সেরা স্কোর</th>
                <th className="px-5 py-3.5">সর্বশেষ ফলাফল</th>
                <th className="px-5 py-3.5">চেষ্টা</th>
                <th className="px-5 py-3.5">সময়</th>
                <th className="px-5 py-3.5 text-right">পদক্ষেপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF2ED]">
              {SUBJECTS.map((subject) => {
                const p = progress[subject.id];
                const wrongCount = p?.wrongQuestionIds?.length ?? 0;

                return (
                  <tr key={subject.id} className="transition-colors hover:bg-[#FAFBF9]">
                    <td className="font-num px-5 py-4 text-xs text-[#6E7E75]">
                      {String(subject.order).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#14241D]">{subject.name}</p>
                      <p className="text-xs text-[#6E7E75]">{subject.categoryLabel}</p>
                    </td>
                    <td className="font-num px-5 py-4">
                      {p ? (
                        <div>
                          <span className="font-semibold text-[#0F6B4D]">
                            {toBanglaDigits(p.bestScore)}/{toBanglaDigits(subject.totalQuestions)}
                          </span>
                          <span className="ml-1.5 text-xs text-[#52635B]">
                            ({toBanglaDigits(p.bestAccuracy)}%)
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#6E7E75]">—</span>
                      )}
                    </td>
                    <td className="font-num px-5 py-4">
                      {p ? (
                        <span className="text-[#14241D]">
                          {toBanglaDigits(p.lastScore)}/{toBanglaDigits(p.lastTotal)}
                        </span>
                      ) : (
                        <span className="text-[#6E7E75]">দেওয়া হয়নি</span>
                      )}
                    </td>
                    <td className="font-num px-5 py-4 text-[#52635B]">
                      {p ? `${toBanglaDigits(p.attempts)} বার` : '০'}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#52635B]">
                      {p ? formatDurationBangla(p.lastTimeSeconds) : '—'}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {wrongCount > 0 && (
                          <button
                            type="button"
                            onClick={() => onStartQuiz(subject.id, 'wrong_only')}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-[#CBD3C8] px-2.5 py-1 text-xs font-medium text-[#C9333A] hover:bg-[#FDEEEF]"
                          >
                            <RotateCcw className="h-3 w-3" />
                            ভুল ({toBanglaDigits(wrongCount)})
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartQuiz(subject.id, 'full')}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-[#0F6B4D] px-3 py-1 text-xs font-medium text-white hover:bg-[#0C583F]"
                        >
                          {p ? 'আবার দিন' : 'শুরু'}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E2E6DF] bg-white p-6">
            <h2 id="reset-dialog-title" className="font-display text-xl font-bold text-[#14241D]">
              সব সংরক্ষিত স্কোর মুছে ফেলবেন?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
              এই কাজটি করলে ১৩টি বিষয়ের সব সেরা স্কোর, প্রচেষ্টার সংখ্যা এবং ভুল প্রশ্নের তালিকা
              স্থায়ীভাবে মুছে যাবে।
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] cursor-pointer rounded-lg border border-[#CBD3C8] px-4 py-2 text-sm font-medium text-[#14241D] hover:bg-[#EFF2ED]"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] cursor-pointer rounded-lg bg-[#C9333A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#AA272E]"
              >
                হ্যাঁ, মুছে ফেলুন
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
