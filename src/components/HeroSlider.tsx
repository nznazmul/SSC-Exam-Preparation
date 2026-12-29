import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText, TrendingUp } from 'lucide-react';
import { toBanglaDigits } from '../utils/format';

interface HeroSliderProps {
  totalMcq: number;
  totalWritten: number;
  onOpenBoard2024: () => void;
  onOpenWritten: () => void;
  onViewProgress: () => void;
  onOpenRules: () => void;
}

interface SlideItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  arabicFallback: string;
  primaryLabel: string;
  primaryAction: 'scroll_subjects' | 'board2024' | 'progress';
  secondaryLabel: string;
  secondaryAction: 'board2024' | 'written' | 'rules';
}

export function HeroSlider({
  totalMcq,
  totalWritten,
  onOpenBoard2024,
  onOpenWritten,
  onViewProgress,
  onOpenRules,
}: HeroSliderProps) {
  const slides: SlideItem[] = [
    {
      id: 'dakhil-overview',
      eyebrow: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড · দাখিল সিলেবাস ও বোর্ড প্যাটার্ন',
      title: 'দাখিলের ১৩টি বিষয়ে পূর্ণাঙ্গ MCQ ও বড় প্রশ্ন',
      description: `প্রতিটি বিষয়ে ৪০টি করে মোট ${toBanglaDigits(totalMcq)}টি MCQ এবং ${toBanglaDigits(totalWritten)}টি বড় ও সৃজনশীল প্রশ্ন — তাৎক্ষণিক সবুজ/লাল ফিডব্যাক, টাইমার ও ব্যাখ্যাসহ।`,
      image: '/src/assets/images/hero_islamic_library_1798463394513.jpg',
      imageAlt: 'আলোয় উদ্ভাসিত ইসলামিক একাডেমিক পাঠাগার ও খোলা পাঠ্যবই',
      arabicFallback: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      primaryLabel: 'বিষয় বেছে নিন',
      primaryAction: 'scroll_subjects',
      secondaryLabel: '২০২৪ বোর্ড প্রশ্ন',
      secondaryAction: 'board2024',
    },
    {
      id: 'board-2024',
      eyebrow: 'নতুন সংযোজন · SSC ও দাখিল ২০২৪ প্রশ্নপত্র আর্কাইভ',
      title: '২০২৪ সালের বোর্ড পরীক্ষার বিষয়ভিত্তিক প্রশ্নপত্র',
      description:
        'বাংলা, ইংরেজি, গণিত ও আইসিটিসহ ১৩টি বিষয়ের ২০২৪ বোর্ড প্যাটার্ন প্রশ্নপত্র, জুম-ফ্রেন্ডলি মোবাইল রিডার, প্রিন্ট সুবিধা ও যাচাইকৃত সোর্স লিংক।',
      image: '/src/assets/images/slider_exam_desk_1798522299216.jpg',
      imageAlt: 'সূর্যালোকে সাজানো সবুজ ও ক্রিম মলাটের পাঠ্যবই ও কলম',
      arabicFallback: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
      primaryLabel: '২০২৪ প্রশ্ন দেখুন',
      primaryAction: 'board2024',
      secondaryLabel: 'বড় ও সৃজনশীল প্রশ্ন',
      secondaryAction: 'written',
    },
    {
      id: 'progress-tracker',
      eyebrow: 'স্মার্ট অনুশীলন · ভুল উত্তরের আলাদা রিভিউ',
      title: 'নিজের অগ্রগতি মাপুন ও ভুলগুলো আবার অনুশীলন করুন',
      description:
        'কোনো অ্যাকাউন্ট ছাড়াই প্রতিটি বিষয়ের সেরা স্কোর, নির্ভুলতার হার ও সময় আপনার মোবাইলে সংরক্ষিত থাকে এবং দুর্বল প্রশ্নগুলো আলাদাভাবে রিভিশন দেওয়া যায়।',
      image: '/src/assets/images/slider_study_progress_1798522285045.jpg',
      imageAlt: 'কাঠের রেহালে খোলা কিতাব ও শান্ত অধ্যয়নের টেবিল',
      arabicFallback: 'الْعِلْمُ نُورٌ',
      primaryLabel: 'আমার অগ্রগতি দেখুন',
      primaryAction: 'progress',
      secondaryLabel: 'কুইজ নিয়মাবলি',
      secondaryAction: 'rules',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goTo = (index: number) => {
    const normalized = (index + slides.length) % slides.length;
    setActiveIndex(normalized);
  };

  const handlePrimary = (action: SlideItem['primaryAction']) => {
    if (action === 'scroll_subjects') {
      document.getElementById('subjects-grid')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'board2024') {
      onOpenBoard2024();
    } else {
      onViewProgress();
    }
  };

  const handleSecondary = (action: SlideItem['secondaryAction']) => {
    if (action === 'board2024') {
      onOpenBoard2024();
    } else if (action === 'written') {
      onOpenWritten();
    } else {
      onOpenRules();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchEndX.current = null;
    setPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 45) {
        goTo(diff > 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setPaused(false);
  };

  const slide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="প্রধান ফিচার স্লাইডার"
      className="relative overflow-hidden rounded-2xl border border-[#E2E6DF] bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Text Column */}
        <div
          key={slide.id}
          className="islamic-tile-wash animate-slide-fade flex flex-col justify-center p-6 sm:p-9 lg:col-span-7 lg:p-10"
        >
          <p className="text-xs font-medium text-[#B07D2B] sm:text-sm">{slide.eyebrow}</p>

          <h1 className="font-display mt-2.5 max-w-xl text-balance text-[26px] font-bold leading-snug text-[#14241D] sm:text-4xl lg:text-[40px] lg:leading-[1.24]">
            {slide.title}
          </h1>

          <p className="mt-3.5 max-w-[58ch] text-sm leading-relaxed text-[#52635B] sm:text-base">
            {slide.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => handlePrimary(slide.primaryAction)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0F6B4D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F]"
            >
              {slide.primaryAction === 'progress' && <TrendingUp className="h-4 w-4" />}
              {slide.primaryAction === 'board2024' && <FileText className="h-4 w-4" />}
              {slide.primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => handleSecondary(slide.secondaryAction)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#CBD3C8] bg-white px-4 py-2.5 text-sm font-medium text-[#14241D] transition-colors hover:bg-[#EFF2ED]"
            >
              {slide.secondaryLabel}
            </button>
          </div>

          {/* Slide Controls Bar */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E2E6DF]/80 pt-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="স্লাইড নির্বাচন">
              {slides.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`স্লাইড ${toBanglaDigits(idx + 1)}`}
                    onClick={() => goTo(idx)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      isActive
                        ? 'w-7 bg-[#0F6B4D]'
                        : 'w-2.5 bg-[#CBD3C8] hover:bg-[#0F6B4D]/50'
                    }`}
                  />
                );
              })}
              <span className="font-num ml-1.5 text-xs font-medium text-[#6E7E75]">
                {toBanglaDigits(activeIndex + 1)} / {toBanglaDigits(slides.length)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="আগের স্লাইড"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] hover:text-[#0F6B4D]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="পরবর্তী স্লাইড"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#14241D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] hover:text-[#0F6B4D]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Image Column */}
        <div className="relative h-[210px] overflow-hidden bg-[#EBF5F0] sm:h-[260px] lg:col-span-5 lg:h-auto lg:min-h-[360px]">
          {slides.map((s, idx) => {
            const isActive = idx === activeIndex;
            const isFailed = Boolean(failedImages[s.id]);
            if (isFailed && !isActive) return null;
            return isFailed ? (
              <div
                key={s.id}
                className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EBF5F0] via-[#F7F8F5] to-[#FBF4E6] p-8 text-center"
              >
                <p className="font-arabic text-3xl text-[#0F6B4D]">{s.arabicFallback}</p>
                <p className="mt-3 text-sm font-medium text-[#52635B]">
                  দাখিল ও SSC প্রস্তুতি আর্কাইভ
                </p>
              </div>
            ) : (
              <img
                key={s.id}
                src={s.image}
                alt={s.imageAlt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((prev) => ({ ...prev, [s.id]: true }))}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
