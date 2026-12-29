import type { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onStartTour?: () => void;
}

export function Footer({ onNavigate, onStartTour }: FooterProps) {
  const navLinks: { label: string; view: AppView }[] = [
    { label: 'সকল বিষয়', view: 'home' },
    { label: '২০২৪ বোর্ড প্রশ্ন', view: 'board2024' },
    { label: 'বড় ও সৃজনশীল প্রশ্ন', view: 'written' },
    { label: 'Study Ai সহায়ক', view: 'studyai' },
    { label: 'আমার অগ্রগতি', view: 'progress' },
    { label: 'কুইজের নিয়মাবলি', view: 'rules' },
  ];

  const legalLinks: { label: string; view: AppView }[] = [
    { label: 'আমাদের সম্পর্কে (About Us)', view: 'about' },
    { label: 'গোপনীয়তা নীতি (Privacy Notice)', view: 'privacy' },
    { label: 'শর্তাবলি ও নীতিমালা (Terms & Conditions)', view: 'terms' },
  ];

  return (
    <footer className="mt-12 border-t border-[#E2E6DF] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display cursor-pointer text-xl font-bold text-[#0F6B4D]"
            >
              দাখিল প্রস্তুতি
            </button>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#52635B]">
              বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের দাখিল ও SSC পরীক্ষার্থীদের জন্য দ্রুতগতির,
              মোবাইল-বান্ধব MCQ কুইজ গেম, বড় ও সৃজনশীল প্রশ্ন এবং ২০২৪ সালের বোর্ড
              প্রশ্নপত্র অনুশীলন প্ল্যাটফর্ম।
            </p>
            <p className="mt-3 text-xs text-[#6E7E75]">
              যোগাযোগ:{' '}
              <a
                href="mailto:xprttanvir@gmail.com"
                className="font-medium text-[#0F6B4D] underline-offset-2 hover:underline"
              >
                xprttanvir@gmail.com
              </a>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-[#14241D]">প্রয়োজনীয় লিংক</h2>
            <ul className="mt-3 space-y-2">
              {navLinks.map((item) => (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.view)}
                    className="cursor-pointer text-left text-sm text-[#52635B] transition-colors hover:text-[#0F6B4D]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy & Legal Links */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold text-[#14241D]">তথ্য ও নীতিমালা</h2>
            <ul className="mt-3 space-y-2">
              {legalLinks.map((item) => (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.view)}
                    className="cursor-pointer text-left text-sm text-[#52635B] transition-colors hover:text-[#0F6B4D]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              {onStartTour && (
                <li>
                  <button
                    type="button"
                    onClick={onStartTour}
                    className="cursor-pointer text-left text-sm font-medium text-[#0F6B4D] transition-colors hover:underline"
                  >
                    সাইট ট্যুর আবার দেখুন
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#EFF2ED] pt-5 text-center text-xs text-[#6E7E75] sm:flex-row sm:text-left">
          <p>© ২০২৫–২০২৬ দাখিল প্রস্তুতি · সর্বস্বত্ব সংরক্ষিত</p>
          <p>১৩টি বিষয় · ৫২০টি MCQ · ৭৮টি বড় প্রশ্ন · ২০২৪ বোর্ড প্রশ্নপত্র</p>
        </div>
      </div>
    </footer>
  );
}
