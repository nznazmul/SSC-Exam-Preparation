import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onQuickStart: () => void;
}

export function Header({ currentView, onNavigate, onQuickStart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: AppView }[] = [
    { label: 'বিষয়সমূহ', view: 'home' },
    { label: '২০২৪ প্রশ্ন', view: 'board2024' },
    { label: 'বড় প্রশ্ন', view: 'written' },
    { label: 'Study Ai', view: 'studyai' },
    { label: 'অগ্রগতি', view: 'progress' },
    { label: 'নিয়মাবলি', view: 'rules' },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header
      data-tour="header-nav"
      className="sticky top-0 z-40 border-b border-[#E2E6DF] bg-[#FFFFFF]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#0F6B4D] transition-opacity hover:opacity-85 sm:text-xl"
        >
          দাখিল প্রস্তুতি
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-6 lg:gap-7 md:flex" aria-label="প্রধান নেভিগেশন">
          {navItems.map((item) => {
            const active =
              currentView === item.view ||
              (item.view === 'home' && (currentView === 'quiz' || currentView === 'result'));
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 text-[14px] font-medium transition-colors lg:text-[15px] ${
                  active
                    ? 'border-[#0F6B4D] text-[#0F6B4D]'
                    : 'border-transparent text-[#52635B] hover:border-[#CBD3C8] hover:text-[#14241D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onQuickStart();
            }}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#0F6B4D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0C583F] sm:inline-flex"
          >
            কুইজ শুরু
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E2E6DF] text-[#14241D] transition-colors hover:bg-[#EFF2ED] md:hidden"
            aria-label="মেনু"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E6DF] bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="মোবাইল নেভিগেশন">
            {navItems.map((item) => {
              const active = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center rounded-lg px-3 text-left text-[15px] font-medium transition-colors ${
                    active ? 'bg-[#EBF5F0] text-[#0F6B4D]' : 'text-[#14241D] hover:bg-[#EFF2ED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="mt-2 grid grid-cols-3 gap-1.5 border-t border-[#EFF2ED] pt-2.5">
              {[
                { label: 'About Us', view: 'about' as AppView },
                { label: 'Privacy', view: 'privacy' as AppView },
                { label: 'Terms', view: 'terms' as AppView },
              ].map((legal) => (
                <button
                  key={legal.view}
                  type="button"
                  onClick={() => handleNav(legal.view)}
                  className={`min-h-[38px] cursor-pointer rounded-lg border px-2 text-xs font-medium transition-colors ${
                    currentView === legal.view
                      ? 'border-[#0F6B4D] bg-[#EBF5F0] text-[#0F6B4D]'
                      : 'border-[#E2E6DF] bg-[#F7F8F5] text-[#52635B]'
                  }`}
                >
                  {legal.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onQuickStart();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0F6B4D] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0C583F]"
            >
              কুইজ শুরু
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
