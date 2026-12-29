import { ArrowLeft, Mail, ShieldCheck, FileText, Info } from 'lucide-react';
import type { AppView } from '../types';

export type InfoTab = 'about' | 'privacy' | 'terms';

interface InfoViewProps {
  activeTab: InfoTab;
  onChangeTab: (tab: AppView) => void;
  onBackHome: () => void;
}

const TABS: { id: InfoTab; label: string; shortLabel: string; icon: typeof Info }[] = [
  { id: 'about', label: 'আমাদের সম্পর্কে (About Us)', shortLabel: 'About Us', icon: Info },
  {
    id: 'privacy',
    label: 'গোপনীয়তা নীতি (Privacy Notice)',
    shortLabel: 'Privacy Notice',
    icon: ShieldCheck,
  },
  {
    id: 'terms',
    label: 'শর্তাবলি ও নীতিমালা (Terms & Conditions)',
    shortLabel: 'Terms',
    icon: FileText,
  },
];

export function InfoView({ activeTab, onChangeTab, onBackHome }: InfoViewProps) {
  return (
    <main className="mx-auto max-w-[920px] px-4 py-7 sm:px-6 lg:py-10">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#52635B] transition-colors hover:text-[#14241D]"
      >
        <ArrowLeft className="h-4 w-4" />
        হোম পেজে ফিরে যান
      </button>

      {/* Tab Switcher */}
      <div
        className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto rounded-xl bg-[#EFF2ED] p-1"
        role="tablist"
        aria-label="তথ্য ও নীতিমালা"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTab(tab.id)}
              className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'bg-white text-[#0F6B4D] shadow-sm'
                  : 'text-[#52635B] hover:text-[#14241D]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Content Card */}
      <article className="animate-slide-fade mt-6 rounded-2xl border border-[#E2E6DF] bg-white p-6 sm:p-9">
        {activeTab === 'about' && (
          <div className="space-y-6">
            <header className="border-b border-[#EFF2ED] pb-5">
              <p className="text-xs font-semibold text-[#B07D2B]">আমাদের সম্পর্কে · About Us</p>
              <h1 className="font-display mt-2 text-2xl font-bold text-[#14241D] sm:text-3xl">
                দাখিল প্রস্তুতি — শিক্ষার্থীদের নির্ভরযোগ্য অনুশীলন সঙ্গী
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                <strong>দাখিল প্রস্তুতি</strong> হলো বাংলাদেশের দাখিল মাদ্রাসা ও SSC পরীক্ষার্থীদের
                জন্য তৈরি একটি সম্পূর্ণ বিনামূল্যের, দ্রুতগতির এবং মোবাইল-বান্ধব শিক্ষামূলক ওয়েব
                প্ল্যাটফর্ম। আমাদের লক্ষ্য হলো শিক্ষার্থীরা যেন যেকোনো সময় ও যেকোনো স্থান থেকে সহজ
                ও আনন্দদায়কভাবে পরীক্ষার প্রস্তুতি নিতে পারে।
              </p>
            </header>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-[#14241D]">আমাদের প্ল্যাটফর্মে যা পাচ্ছেন</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    কোরআন মাজীদ, হাদিস শরীফ, আকাইদ ও ফিকহ, আরবি ১ম ও ২য় পত্র, বাংলা ১ম ও ২য় পত্র,
                    ইংরেজি ১ম ও ২য় পত্র, গণিত, ইসলামের ইতিহাস, আইসিটি ও মানতিকসহ মোট{' '}
                    <strong className="text-[#14241D]">১৩টি বিষয়</strong>।
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    প্রতিটি বিষয়ে ৪০টি করে মোট{' '}
                    <strong className="text-[#14241D]">৫২০টি বহুনির্বাচনি (MCQ) প্রশ্ন</strong> —
                    তাৎক্ষণিক সবুজ/লাল ফিডব্যাক, ব্যাখ্যা, টাইমার ও ভুল উত্তরের আলাদা রিভিশন।
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    সিলেবাসভিত্তিক <strong className="text-[#14241D]">৭৮টি বড় ও সৃজনশীল প্রশ্ন</strong>{' '}
                    (নমুনা উত্তর ও মূল পয়েন্টসহ) এবং বুকমার্ক করার সুবিধা।
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    আলাদাভাবে সাজানো{' '}
                    <strong className="text-[#14241D]">২০২৪ SSC ও দাখিল বোর্ড প্রশ্নপত্র</strong>{' '}
                    বিভাগ — মোবাইল জুম, প্রিন্ট/PDF সংরক্ষণ ও যাচাইকৃত সোর্স লিংকসহ।
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    <strong className="text-[#14241D]">Study Ai</strong> — কেবল আমাদের সাইটের তথ্য
                    এবং দাখিল/SSC পরীক্ষার পড়াশোনায় তাৎক্ষণিক সাহায্য করার জন্য যুক্ত করা AI সহায়ক।
                  </span>
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">আমাদের অঙ্গীকার</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমরা চেষ্টা করি সকল কনটেন্ট যেন নির্ভুল, পাঠ্যবই-সম্মত এবং মোবাইল ডেটায় দ্রুত লোড
                হয়। কোনো প্রশ্ন বা উত্তরে সংশোধনীর প্রয়োজন হলে কিংবা নতুন ফিচারের পরামর্শ থাকলে
                নিচের ইমেইলে আমাদের জানান।
              </p>
            </section>

            <section className="rounded-xl border border-[#E2E6DF] bg-[#F7F8F5] p-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6B4D]" />
                <div>
                  <h2 className="text-sm font-bold text-[#14241D]">যোগাযোগ করুন</h2>
                  <p className="mt-1 text-sm text-[#52635B]">
                    যেকোনো প্রশ্ন, মতামত বা সংশোধনীর জন্য ইমেইল করুন:{' '}
                    <a
                      href="mailto:xprttanvir@gmail.com"
                      className="font-semibold text-[#0F6B4D] underline-offset-2 hover:underline"
                    >
                      xprttanvir@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <header className="border-b border-[#EFF2ED] pb-5">
              <p className="text-xs font-semibold text-[#B07D2B]">
                গোপনীয়তা নীতি · Privacy Notice
              </p>
              <h1 className="font-display mt-2 text-2xl font-bold text-[#14241D] sm:text-3xl">
                গোপনীয়তা নীতি (Privacy Policy)
              </h1>
              <p className="mt-2 text-xs text-[#6E7E75]">
                সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                <strong>দাখিল প্রস্তুতি</strong> ব্যবহারকারীদের ব্যক্তিগত গোপনীয়তাকে সর্বোচ্চ গুরুত্ব
                দেয়। এই নীতিমালায় আমাদের সাইটে কোন তথ্য সংরক্ষিত হয় এবং তৃতীয় পক্ষের বিজ্ঞাপন
                সেবা কীভাবে কাজ করে তা স্পষ্টভাবে উল্লেখ করা হয়েছে।
              </p>
            </header>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">১. আমরা যে তথ্য সংগ্রহ করি না</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমাদের সাইটটি ব্যবহারের জন্য কোনো অ্যাকাউন্ট খোলা, নাম, ফোন নম্বর বা পাসওয়ার্ড
                প্রদান করার প্রয়োজন নেই। আপনার কুইজের স্কোর, ভুল উত্তরের তালিকা, বুকমার্ক ও সাউন্ড
                পছন্দ কেবল আপনার নিজস্ব ব্রাউজারের <strong className="text-[#14241D]">Local Storage</strong>-এ
                সংরক্ষিত থাকে — আমাদের সার্ভারে তা পাঠানো হয় না।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">
                ২. কুকিজ ও Google AdSense বিজ্ঞাপন
              </h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমাদের প্ল্যাটফর্মটি বিনামূল্যে পরিচালনার জন্য আমরা তৃতীয় পক্ষের বিজ্ঞাপন সেবা,
                বিশেষ করে <strong>Google AdSense</strong>, ব্যবহার করতে পারি। Google এবং এর
                অংশীদার বিজ্ঞাপনদাতারা কুকিজ (যেমন: DoubleClick cookie) ব্যবহার করে আপনার পূর্ববর্তী
                ভিজিটের ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে পারে।
              </p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#52635B]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    ব্যবহারকারীরা চাইলে{' '}
                    <a
                      href="https://www.google.com/settings/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0F6B4D] underline underline-offset-2"
                    >
                      Google Ads Settings
                    </a>{' '}
                    থেকে পার্সোনালাইজড বিজ্ঞাপন বন্ধ করতে পারবেন।
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
                  <span>
                    Google কীভাবে বিজ্ঞাপনে ডেটা ব্যবহার করে তা জানতে দেখুন:{' '}
                    <a
                      href="https://policies.google.com/technologies/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0F6B4D] underline underline-offset-2"
                    >
                      policies.google.com/technologies/ads
                    </a>
                  </span>
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৩. বাহ্যিক ওয়েবসাইটের লিংক</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমাদের “২০২৪ বোর্ড প্রশ্ন” বিভাগে শিক্ষার্থীদের সহায়তার জন্য বিভিন্ন শিক্ষা পোর্টাল ও
                বোর্ড ওয়েবসাইটের বাহ্যিক লিংক থাকতে পারে। সেসব বাহ্যিক সাইটের নিজস্ব গোপনীয়তা নীতি
                রয়েছে এবং তাদের কনটেন্টের জন্য আমরা দায়ী নই।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৪. শিশু ও শিক্ষার্থীদের নিরাপত্তা</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমরা জেনে-শুনে ১৩ বছরের কম বয়সী কারো কাছ থেকে ব্যক্তিগত শনাক্তযোগ্য কোনো তথ্য সংগ্রহ
                করি না। কোনো অভিভাবক মনে করলে কোনো তথ্য অপসারণ করা প্রয়োজন, অনুগ্রহ করে ইমেইলে
                আমাদের সাথে যোগাযোগ করুন।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৫. নীতিমালার পরিবর্তন ও যোগাযোগ</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                প্রয়োজন অনুযায়ী এই গোপনীয়তা নীতি হালনাগাদ করা হতে পারে। কোনো প্রশ্ন থাকলে যোগাযোগ
                করুন:{' '}
                <a
                  href="mailto:xprttanvir@gmail.com"
                  className="font-semibold text-[#0F6B4D] underline-offset-2 hover:underline"
                >
                  xprttanvir@gmail.com
                </a>
              </p>
            </section>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="space-y-6">
            <header className="border-b border-[#EFF2ED] pb-5">
              <p className="text-xs font-semibold text-[#B07D2B]">
                শর্তাবলি ও নীতিমালা · Terms &amp; Conditions
              </p>
              <h1 className="font-display mt-2 text-2xl font-bold text-[#14241D] sm:text-3xl">
                ব্যবহারের শর্তাবলি (Terms &amp; Conditions)
              </h1>
              <p className="mt-2 text-xs text-[#6E7E75]">
                সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                <strong>দাখিল প্রস্তুতি</strong> ওয়েবসাইটটি ব্যবহারের মাধ্যমে আপনি নিচের শর্তাবলিতে
                সম্মত হচ্ছেন। অনুগ্রহ করে মনোযোগসহকারে পড়ুন।
              </p>
            </header>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">১. শিক্ষামূলক উদ্দেশ্য</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                এই প্ল্যাটফর্মের সকল MCQ, বড় ও সৃজনশীল প্রশ্ন এবং ২০২৪ বোর্ড প্রশ্নপত্র কেবল
                শিক্ষার্থীদের অনুশীলন ও শিক্ষাসহায়তার জন্য বিনামূল্যে প্রদান করা হয়েছে। এটি
                বাণিজ্যিকভাবে পুনর্বিক্রয় বা অননুমোদিত কপি করা নিষিদ্ধ।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">২. প্রাতিষ্ঠানিক অ-সংশ্লিষ্টতা</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                <strong>দাখিল প্রস্তুতি</strong> একটি স্বাধীন শিক্ষামূলক উদ্যোগ। এটি বাংলাদেশ মাদ্রাসা
                শিক্ষা বোর্ড (BMEB), এনসিটিবি (NCTB) বা কোনো সরকারি শিক্ষা বোর্ডের অফিসিয়াল
                ওয়েবসাইট নয়। অফিসিয়াল সিলেবাস, পরীক্ষার রুটিন বা ফলাফলের জন্য সংশ্লিষ্ট বোর্ডের
                মূল ওয়েবসাইট অনুসরণ করার অনুরোধ করা হচ্ছে।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৩. তথ্যের নির্ভুলতা ও দায়মুক্তি</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমরা প্রতিটি প্রশ্ন, ব্যাখ্যা ও উত্তর সঠিকভাবে উপস্থাপনের সর্বোচ্চ চেষ্টা করি। তবে
                মানবীয় বা মুদ্রণজনিত কোনো ত্রুটি থেকে যেতে পারে। তাই চূড়ান্ত পরীক্ষার প্রস্তুতিতে
                পাঠ্যবই ও শ্রেণিশিক্ষকের সাথে মিলিয়ে নেওয়ার পরামর্শ দেওয়া হচ্ছে।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৪. গ্রহণযোগ্য ব্যবহার</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                সাইটের স্বাভাবিক কার্যক্রমে বিঘ্ন ঘটানো, স্বয়ংক্রিয় স্ক্র্যাপিং করা, ক্ষতিকর কোড
                পাঠানো বা অন্যের শিক্ষাজীবনে নেতিবাচক প্রভাব ফেলে এমন যেকোনো কার্যক্রম সম্পূর্ণ
                নিষিদ্ধ।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#14241D]">৫. শর্তাবলি পরিবর্তন ও যোগাযোগ</h2>
              <p className="text-sm leading-relaxed text-[#52635B] sm:text-[15px]">
                আমরা যেকোনো সময় পূর্ব ঘোষণা ছাড়াই এই শর্তাবলি ও সাইটের ফিচার হালনাগাদ করার
                অধিকার সংরক্ষণ করি। শর্তাবলি সংক্রান্ত যেকোনো প্রশ্নে ইমেইল করুন:{' '}
                <a
                  href="mailto:xprttanvir@gmail.com"
                  className="font-semibold text-[#0F6B4D] underline-offset-2 hover:underline"
                >
                  xprttanvir@gmail.com
                </a>
              </p>
            </section>
          </div>
        )}
      </article>
    </main>
  );
}
