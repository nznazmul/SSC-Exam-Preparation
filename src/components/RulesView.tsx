import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const ACCENT_IMAGE_URL = '/src/assets/images/islamic_geometric_accent_1798463393720.jpg';

interface RulesViewProps {
  onStartBrowsing: () => void;
}

export function RulesView({ onStartBrowsing }: RulesViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <main className="mx-auto max-w-[960px] px-4 py-8 sm:px-6 lg:py-10">
      <section className="overflow-hidden rounded-2xl border border-[#E2E6DF] bg-white">
        <div className="grid items-stretch md:grid-cols-12">
          <div className="p-7 sm:p-9 md:col-span-7">
            <p className="text-xs font-medium text-[#B07D2B]">ব্যবহারবিধি ও মূল্যায়ন নির্দেশিকা</p>
            <h1 className="font-display mt-2 text-3xl font-bold text-[#14241D]">
              কুইজ গেমের নিয়মাবলি
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#52635B]">
              বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের দাখিল সিলেবাস ও বিগত বছরের প্রশ্নপ্যাটার্নের ওপর
              ভিত্তি করে প্রতিটি বিষয়ের জন্য ৪০টি করে মোট ৫২০টি বহুনির্বাচনি প্রশ্ন সাজানো হয়েছে।
            </p>
          </div>
          <div className="relative min-h-[160px] bg-[#FBF4E6] md:col-span-5">
            {!imgFailed ? (
              <img
                src={ACCENT_IMAGE_URL}
                alt="ইসলামিক জ্যামিতিক নকশায় অলংকৃত একাডেমিক কাগজ"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#FBF4E6] to-[#EBF5F0] p-6">
                <span className="font-arabic text-2xl text-[#0F6B4D]">الْعِلْمُ نُورٌ</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <article className="rounded-xl border border-[#E2E6DF] bg-white p-6">
          <h2 className="text-base font-bold text-[#14241D]">০১. তাৎক্ষণিক সবুজ ও লাল ফিডব্যাক</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
            যেকোনো অপশনে ক্লিক করার সাথে সাথেই সঠিক উত্তর হলে সেটি সবুজ রঙে চিহ্নিত হবে। ভুল
            অপশনে ক্লিক করলে সেটি লাল হবে এবং সঠিক উত্তরটি স্বয়ংক্রিয়ভাবে সবুজ রঙে দেখানো হবে।
          </p>
        </article>

        <article className="rounded-xl border border-[#E2E6DF] bg-white p-6">
          <h2 className="text-base font-bold text-[#14241D]">০২. ব্যাখ্যা ও নির্ভুলতা</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
            প্রতিটি প্রশ্নের উত্তর দেওয়ার পর নিচে একটি সংক্ষিপ্ত ব্যাখ্যা প্রদর্শিত হয় যাতে আপনি
            কারণসহ উত্তরটি ভালোভাবে আত্মস্থ করতে পারেন।
          </p>
        </article>

        <article className="rounded-xl border border-[#E2E6DF] bg-white p-6">
          <h2 className="text-base font-bold text-[#14241D]">০৩. টাইমার ও বিরতি সুবিধা</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
            প্রতিটি পূর্ণ কুইজে ৪০টি প্রশ্নের জন্য ৪০ মিনিট সময় নির্ধারিত থাকে। প্রয়োজনে বিরতি
            (Pause) বাটন চেপে টাইমার থামিয়ে রাখতে পারবেন। সময় শেষ হলে স্বয়ংক্রিয়ভাবে ফলাফল দেখাবে।
          </p>
        </article>

        <article className="rounded-xl border border-[#E2E6DF] bg-white p-6">
          <h2 className="text-base font-bold text-[#14241D]">০৪. ভুল উত্তরের রিভিউ ও পুনঃঅনুশীলন</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
            কুইজ শেষে মোট স্কোর, গ্রেড ও শতকরা নির্ভুলতা দেখা যাবে। পাশাপাশি “শুধু ভুলগুলো আবার
            খেলুন” বাটনের মাধ্যমে দুর্বল জায়গাগুলো আলাদাভাবে অনুশীলন করতে পারবেন।
          </p>
        </article>
      </div>

      <section className="mt-6 rounded-xl border border-[#E2E6DF] bg-white p-6">
        <h2 className="text-base font-bold text-[#14241D]">দ্রুত কীবোর্ড শর্টকাট</h2>
        <div className="mt-3 grid gap-3 text-sm text-[#52635B] sm:grid-cols-3">
          <p>
            <span className="font-num mr-2 rounded border border-[#CBD3C8] bg-[#F7F8F5] px-2 py-0.5 text-xs font-semibold text-[#14241D]">
              1 – 4
            </span>
            অপশন নির্বাচন করুন
          </p>
          <p>
            <span className="font-num mr-2 rounded border border-[#CBD3C8] bg-[#F7F8F5] px-2 py-0.5 text-xs font-semibold text-[#14241D]">
              Enter / →
            </span>
            পরবর্তী প্রশ্নে যান
          </p>
          <p>
            <span className="font-num mr-2 rounded border border-[#CBD3C8] bg-[#F7F8F5] px-2 py-0.5 text-xs font-semibold text-[#14241D]">
              ←
            </span>
            আগের প্রশ্নে ফিরুন
          </p>
        </div>

        <div className="mt-6 border-t border-[#EFF2ED] pt-5">
          <p className="text-xs leading-relaxed text-[#6E7E75]">
            দ্রষ্টব্য: এই প্ল্যাটফর্মের প্রশ্নগুলো বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের দাখিল পাঠ্যবই ও
            বিগত কয়েক বছরের (২০১৯–২০২৫) পুনরাবৃত্ত বোর্ড প্রশ্নধারার আলোকে অনুশীলনের উদ্দেশ্যে তৈরি
            করা হয়েছে। আপনার সকল স্কোর কেবল এই ব্রাউজারের লোকাল স্টোরেজেই সংরক্ষিত থাকে।
          </p>
        </div>
      </section>

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={onStartBrowsing}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0F6B4D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C583F]"
        >
          বিষয় নির্বাচন করে শুরু করুন
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
