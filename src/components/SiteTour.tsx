import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Sparkles, X } from 'lucide-react';
import { toBanglaDigits } from '../utils/format';

export const SITE_TOUR_STORAGE_KEY = 'dakhil_site_tour_seen_v1';

interface TourStep {
  id: string;
  selector: string | null;
  title: string;
  description: string;
  badge: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    selector: null,
    badge: 'স্বাগতম',
    title: 'দাখিল প্রস্তুতি-তে আপনাকে স্বাগতম!',
    description:
      'চলুন ৩০ সেকেন্ডে দেখে নেওয়া যাক কীভাবে এই সাইট ব্যবহার করে দাখিল ও SSC পরীক্ষার সেরা প্রস্তুতি নেবেন।',
  },
  {
    id: 'hero',
    selector: '[data-tour="hero-slider"]',
    badge: 'ফিচার স্লাইডার',
    title: 'প্রধান হাইলাইট ও দ্রুত শর্টকাট',
    description:
      'এখানে প্রতি ৪ সেকেন্ডে নতুন ফিচার দেখানো হয় — আঙুল দিয়ে সোয়াইপ করে সরাসরি ২০২৪ বোর্ড প্রশ্ন, বড় প্রশ্ন বা অগ্রগতিতে যেতে পারবেন।',
  },
  {
    id: 'slider',
    selector: '[data-tour="subject-slider"]',
    badge: 'দ্রুত নেভিগেশন',
    title: 'বিষয়ভিত্তিক দ্রুত স্লাইডার',
    description:
      'ডানে-বামে স্ক্রল করে যেকোনো বিষয়ের MCQ কুইজ অথবা ২০২৪ সালের বোর্ড প্রশ্নপত্র এক ক্লিকেই খুলুন।',
  },
  {
    id: 'subjects',
    selector: '[data-tour="subjects-section"]',
    badge: '১৩টি বিষয়',
    title: '৫২০টি MCQ, ৭৮টি বড় প্রশ্ন ও ২০২৪ প্রশ্নপত্র',
    description:
      'বিভাগ ফিল্টার বা সার্চ করে আপনার পছন্দের বিষয় বেছে নিন। প্রতিটি কার্ডেই কুইজ গেম, বড় প্রশ্ন এবং ২০২৪ প্রশ্নপত্রের বাটন রয়েছে।',
  },
  {
    id: 'studyai',
    selector: '[data-tour="study-ai-fab"]',
    badge: 'নতুন AI ফিচার',
    title: 'Study Ai — ছবি তুলে অংক ও প্রশ্নের সমাধান',
    description:
      'যেকোনো জায়গা থেকে এই বাটনে ক্লিক করে গণিত বা বইয়ের প্রশ্নের ছবি আপলোড করুন অথবা প্রশ্ন লিখুন — Study Ai ধাপে ধাপে সমাধান দেবে।',
  },
  {
    id: 'header',
    selector: '[data-tour="header-nav"]',
    badge: 'মেনু ও অগ্রগতি',
    title: 'সবকিছু এখন হাতের নাগালে',
    description:
      'ওপরের মেনু থেকে যেকোনো সময় বিষয়সমূহ, ২০২৪ প্রশ্ন, বড় প্রশ্ন, Study Ai এবং আপনার সেরা স্কোর ও ভুল উত্তরের রিভিউ দেখতে পারবেন।',
  },
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface SiteTourProps {
  open: boolean;
  onFinish: () => void;
  onOpenStudyAi: () => void;
}

export function SiteTour({ open, onFinish, onOpenStudyAi }: SiteTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);

  const currentStep = TOUR_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  const measureTarget = useCallback(() => {
    if (!open || !currentStep.selector) {
      setTargetRect(null);
      return;
    }
    const el = document.querySelector<HTMLElement>(currentStep.selector);
    if (!el) {
      setTargetRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) {
      setTargetRect(null);
      return;
    }
    const pad = 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: r.height + pad * 2,
    });
  }, [open, currentStep]);

  useEffect(() => {
    if (!open) return;
    setStepIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (!currentStep.selector) {
      setTargetRect(null);
      return;
    }
    const el = document.querySelector<HTMLElement>(currentStep.selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const t1 = window.setTimeout(measureTarget, 80);
    const t2 = window.setTimeout(measureTarget, 420);

    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [open, currentStep, measureTarget]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onFinish();
      } else if (e.key === 'ArrowRight') {
        if (isLast) onFinish();
        else setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, isLast, onFinish]);

  if (!open) return null;

  // Smart desktop card placement relative to highlighted target
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 640;
  let cardStyle: React.CSSProperties = {};
  let centeredCard = !targetRect;

  if (targetRect && isDesktop) {
    const cardW = 360;
    const spaceBelow = window.innerHeight - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    let left = targetRect.left + targetRect.width / 2 - cardW / 2;
    left = Math.max(16, Math.min(window.innerWidth - cardW - 16, left));

    if (spaceBelow >= 230) {
      cardStyle = { top: targetRect.top + targetRect.height + 14, left, width: cardW };
      centeredCard = false;
    } else if (spaceAbove >= 230) {
      cardStyle = { bottom: window.innerHeight - targetRect.top + 14, left, width: cardW };
      centeredCard = false;
    } else {
      centeredCard = true;
    }
  }

  return (
    <div
      className="print-hide fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-label="সাইট ট্যুর গাইড"
    >
      {/* Dimmed backdrop — uses spotlight cutout box-shadow when target is active */}
      {targetRect ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-2xl border-2 border-[#0F6B4D] transition-all duration-300 ease-out"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
            boxShadow: '0 0 0 9999px rgba(20, 36, 29, 0.62)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[#14241D]/60 backdrop-blur-[1px]"
          onClick={onFinish}
        />
      )}

      {/* Click-blocker outside card so tapping outside doesn't accidentally hit underlying buttons */}
      <div className="fixed inset-0" onClick={onFinish} />

      {/* Tour Step Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={!centeredCard && isDesktop ? cardStyle : undefined}
        className={`animate-slide-fade fixed z-[75] rounded-2xl border border-[#E2E6DF] bg-white p-5 shadow-2xl sm:p-6 ${
          centeredCard
            ? 'left-1/2 top-1/2 w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2'
            : 'bottom-4 left-4 right-4 sm:bottom-auto sm:right-auto'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF5F0] px-2.5 py-1 text-xs font-semibold text-[#0F6B4D]">
            {currentStep.id === 'studyai' ? (
              <Sparkles className="h-3.5 w-3.5 text-[#B07D2B]" />
            ) : (
              <Compass className="h-3.5 w-3.5" />
            )}
            {currentStep.badge}
          </span>

          <button
            type="button"
            onClick={onFinish}
            aria-label="ট্যুর বন্ধ করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#6E7E75] hover:bg-[#EFF2ED] hover:text-[#14241D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 className="font-display mt-3 text-xl font-bold leading-snug text-[#14241D]">
          {currentStep.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
          {currentStep.description}
        </p>

        {/* Dots + Step Count */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {TOUR_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                onClick={() => setStepIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === stepIndex ? 'w-5 bg-[#0F6B4D]' : 'w-2 bg-[#CBD3C8]'
                }`}
              />
            ))}
          </div>
          <span className="font-num text-xs font-medium text-[#6E7E75]">
            {toBanglaDigits(stepIndex + 1)} / {toBanglaDigits(TOUR_STEPS.length)}
          </span>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFF2ED] pt-3.5">
          {!isLast ? (
            <button
              type="button"
              onClick={onFinish}
              className="cursor-pointer px-1 text-xs font-medium text-[#6E7E75] hover:text-[#14241D]"
            >
              এড়িয়ে যান
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onFinish();
                onOpenStudyAi();
              }}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B07D2B] hover:text-[#96671E]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Study Ai চেষ্টা করুন
            </button>
          )}

          <div className="flex items-center gap-2">
            {!isFirst && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg border border-[#CBD3C8] bg-white px-3 text-xs font-semibold text-[#14241D] hover:bg-[#EFF2ED]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                আগের
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (isLast) onFinish();
                else setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
              }}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg bg-[#0F6B4D] px-4 text-xs font-semibold text-white hover:bg-[#0C583F]"
            >
              {isLast ? 'শুরু করুন' : 'পরবর্তী'}
              {!isLast && <ArrowRight className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
