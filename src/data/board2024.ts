import type { SubjectId } from '../types';

export interface Board2024Source {
  label: string;
  url: string;
  note: string;
}

export interface Board2024Item {
  number: string;
  prompt: string;
  arabicQuote?: string;
  options?: string[];
  subItems?: string[];
  marks: string;
  answerHint: string;
}

export interface Board2024Paper {
  subjectId: SubjectId;
  track: 'both' | 'dakhil';
  trackLabel: string;
  examHeading: string;
  paperSubtitle: string;
  timeText: string;
  marksText: string;
  syllabusNote: string;
  googleImageQuery: string;
  verifiedSources: Board2024Source[];
  items: Board2024Item[];
}

export const BOARD_2024_PAPERS: Record<SubjectId, Board2024Paper> = {
  quran: {
    subjectId: 'quran',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'কোরআন মাজীদ ও তাজভীদ (মডেল প্রশ্নপত্র ও মূল ধারা)',
    timeText: 'সময়: ৩ ঘণ্টা (MCQ ৩০ মি. + সৃজনশীল ২ ঘণ্টা ৩০ মি.)',
    marksText: 'পূর্ণমান: ১০০ (তাত্ত্বিক ৭০ + MCQ ৩০)',
    syllabusNote: 'সূরা আল-বাকারা, আলে ইমরান, আন-নিসা, আল-মায়িদা ও তাজভীদের মৌলিক বিধান',
    googleImageQuery: 'Dakhil 2024 Quran Majeed board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'মাদ্রাসা বোর্ড ২০২৪ MCQ ও সৃজনশীল আর্কাইভ',
      },
      {
        label: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB)',
        url: 'https://bmeb.gov.bd',
        note: 'অফিসিয়াল সিলেবাস ও পরীক্ষার নির্দেশিকা',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'নিচের আয়াতটির সরল বঙ্গানুবাদ ও শানে নুযূল লিখ:',
        arabicQuote: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
        subItems: [
          'ক) আয়াতটি কোন সূরা থেকে নেওয়া হয়েছে?',
          'খ) “রহমতুল্লিল আলামীন” শব্দের তাৎপর্য ব্যাখ্যা কর।',
          'গ) মহানবী (সা.)-এর জীবন থেকে বিশ্বজগতের প্রতি তাঁর দয়ার উদাহরণ তুলে ধর।',
        ],
        marks: '১০',
        answerHint: 'সূরা আল-আম্বিয়া (২১:১০৭)। অর্থ: আমি আপনাকে সমগ্র জগতের জন্য কেবল রহমতস্বরূপ প্রেরণ করেছি। নৈতিকতা, ক্ষমা ও সাম্যের উদাহরণ যুক্ত করতে হবে।',
      },
      {
        number: '২',
        prompt: 'তাজভীদ অংশ: ইযহার, ইদগাম, ইকলাব ও ইখফার পরিচয়সহ প্রতিটি থেকে ২টি করে উদাহরণ দাও।',
        marks: '১০',
        answerHint: 'নূন সাকিন ও তানভীনের ৪টি প্রধান বিধান সংজ্ঞা ও হরফসহ (হালকী ৬টি, ইয়ারমালূন ৬টি, বা ১টি, অবশিষ্ট ১৫টি) আরবি উদাহরণে লিখতে হবে।',
      },
      {
        number: '৩',
        prompt: 'সূরা আল-বাকারার প্রারম্ভিক রুকুসমূহে মুত্তাকীদের কোন কোন বৈশিষ্ট্যের কথা বলা হয়েছে?',
        marks: '১০',
        answerHint: 'গায়েবের প্রতি ঈমান, সালাত কায়েম, রিজিক থেকে ব্যয়, পূর্ববর্তী ও সর্বশেষ ওহীর ওপর ঈমান এবং আখিরাতে দৃঢ় বিশ্বাস।',
      },
      {
        number: '৪',
        prompt: 'নৈর্ব্যক্তিক নমুনা: মাদ্দে আসলী বা স্বাভাবিক মদের পরিমাণ কত আলিফ?',
        options: ['ক) ১ আলিফ', 'খ) ২ আলিফ', 'গ) ৩ আলিফ', 'ঘ) ৪ আলিফ'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: ক) ১ আলিফ।',
      },
    ],
  },
  hadith: {
    subjectId: 'hadith',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'হাদিস শরীফ (মডেল প্রশ্নপত্র ও মূল ধারা)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০ (লিখিত ৭০ + MCQ ৩০)',
    syllabusNote: 'সিহাহ সিত্তাহ, হাদিসের প্রকারভেদ, রাবী পরিচিতি ও নির্বাচিত মতন',
    googleImageQuery: 'Dakhil 2024 Hadith Sharif board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'হাদিস শরীফ ২০২৪ MCQ ও সৃজনশীল',
      },
      {
        label: 'শিক্ষক বাতায়ন',
        url: 'https://www.teachers.gov.bd',
        note: 'শিক্ষকদের আপলোডকৃত দাখিল প্রশ্ন ও সমাধান',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'নিচের হাদিসটির অনুবাদ ও ব্যাখ্যা লিখ:',
        arabicQuote: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        subItems: [
          'ক) হাদিসটির প্রধান রাবী কে?',
          'খ) সনদ ও মতন কাকে বলে?',
          'গ) ইবাদত কবুলিয়াতের ক্ষেত্রে নিয়তের গুরুত্ব আলোচনা কর।',
        ],
        marks: '১০',
        answerHint: 'রাবী: হযরত উমর ইবনুল খাত্তাব (রা.)। নিয়তের বিশুদ্ধতা ছাড়া বাহ্যিক আমল ইখলাসপূর্ণ হয় না — হিজরতের প্রেক্ষাপট উল্লেখ করতে হবে।',
      },
      {
        number: '২',
        prompt: 'সিহাহ সিত্তাহ বলতে কী বোঝায়? ছয়টি প্রসিদ্ধ হাদিস গ্রন্থ ও তাদের সংকলকদের নাম লিখ।',
        marks: '১০',
        answerHint: 'সহীহ বুখারী, সহীহ মুসলিম, সুনানে আবু দাউদ, জামে তিরমিযী, সুনানে নাসাঈ ও সুনানে ইবনে মাজাহ এবং ইমামগণের নাম।',
      },
      {
        number: '৩',
        prompt: 'হাদিসে কুদসী ও হাদিসে নববীর মধ্যে পার্থক্য নিরুপণ কর এবং মারফূ ও মাকতূ হাদিসের সংজ্ঞা দাও।',
        marks: '১০',
        answerHint: 'হাদিসে কুদসীর অর্থ আল্লাহ তাআলার ও শব্দ রাসূল (সা.)-এর; মারফূ নবী (সা.) পর্যন্ত এবং মাকতূ তাবেঈ পর্যন্ত পৌঁছে।',
      },
      {
        number: '৪',
        prompt: 'নৈর্ব্যক্তিক নমুনা: “সাহীহাইন” বলতে কোন দুটি হাদিস গ্রন্থকে বোঝায়?',
        options: [
          'ক) বুখারী ও তিরমিযী',
          'খ) বুখারী ও মুসলিম',
          'গ) মুসলিম ও আবু দাউদ',
          'ঘ) নাসাঈ ও ইবনে মাজাহ',
        ],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) বুখারী ও মুসলিম।',
      },
    ],
  },
  akaid: {
    subjectId: 'akaid',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'আকাইদ ও ফিকহ (মডেল প্রশ্নপত্র ও মূল ধারা)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০ (সৃজনশীল ৭০ + MCQ ৩০)',
    syllabusNote: 'তাওহীদ, রিসালাত, আখিরাত, সালাত, যাকাত, সাওম, হজ ও মুয়ামালাত',
    googleImageQuery: 'Dakhil 2024 Akaid and Fiqh board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'আকাইদ ও ফিকহ বোর্ড প্রশ্ন আর্কাইভ',
      },
      {
        label: 'Lekhapora BD',
        url: 'https://lekhaporabd.net',
        note: 'দাখিল পরীক্ষার সমাধান ও নোটস',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'সৃজনশীল উদ্দীপক: রাশেদ নিয়মিত সালাত আদায় করে কিন্তু প্রতিবেশীর হক ও আমানত রক্ষায় উদাসীন।',
        subItems: [
          'ক) তাওহীদ শব্দের আভিধানিক অর্থ কী?',
          'খ) শিরকে আকবর ও শিরকে আসগরের পার্থক্য লিখ।',
          'গ) হুকুকুল্লাহ ও হুকুকুল ইবাদের আলোকে রাশেদের আচরণ মূল্যায়ন কর।',
        ],
        marks: '১০',
        answerHint: 'তাওহীদ অর্থ একত্ববাদ। ইসলামে আল্লাহর হকের পাশাপাশি বান্দার হক আদায় করাও অপরিহার্য।',
      },
      {
        number: '২',
        prompt: 'ইসলামী শরিয়তের উৎস চারটির সংক্ষিপ্ত পরিচয় দাও — কোরআন, সুন্নাহ, ইজমা ও কিয়াস।',
        marks: '১০',
        answerHint: 'ক্রম অনুসারে ৪টি উৎসের সংজ্ঞা, প্রামাণিকতা ও একটি করে উদাহরণ লিখতে হবে।',
      },
      {
        number: '৩',
        prompt: 'যাকাত ফরয হওয়ার শর্তাবলি এবং যাকাত ব্যয়ের আটটি খাত (মাসারিফ) উল্লেখ কর।',
        marks: '১০',
        answerHint: 'নিসাব পরিমাণ সম্পদ, এক বছর অতিবাহিত হওয়া; সূরা আত-তাওবার ৬০নং আয়াতের ৮টি খাত।',
      },
      {
        number: '৪',
        prompt: 'নৈর্ব্যক্তিক নমুনা: ইসলামী ফিকহে “ইজমা” অর্থ কী?',
        options: [
          'ক) ব্যক্তিগত মতামত',
          'খ) মুজতাহিদদের ঐকমত্য',
          'গ) কিয়াসমূলক অনুমান',
          'ঘ) ঐতিহাসিক বর্ণনা',
        ],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) মুজতাহিদদের ঐকমত্য।',
      },
    ],
  },
  arabic1: {
    subjectId: 'arabic1',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'আরবি প্রথম পত্র (اللغة العربية الأولى)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০',
    syllabusNote: 'অনুচ্ছেদ থেকে প্রশ্নোত্তর, বঙ্গানুবাদ, শব্দার্থ ও আরবি রচনা',
    googleImageQuery: 'Dakhil 2024 Arabic 1st paper board question image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'আরবি ১ম পত্র বোর্ড প্রশ্ন',
      },
      {
        label: 'BMEB অফিসিয়াল পোর্টাল',
        url: 'https://bmeb.gov.bd',
        note: 'মাদ্রাসা শিক্ষা বোর্ড তথ্য',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'পাঠ্য গদ্যাংশের নিচের বাক্যগুলোর বাংলায় অনুবাদ লিখ:',
        arabicQuote: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
        marks: '১০',
        answerHint: 'অর্থ: প্রত্যেক মুসলমানের ওপর জ্ঞান অর্জন করা ফরয। প্রসঙ্গ ও নৈতিক শিক্ষা সংক্ষেপে যোগ করবে।',
      },
      {
        number: '২',
        prompt: 'নিচের যেকোনো ৫টি শব্দের অর্থ ও বিপরীত শব্দ আরবিতে লিখ: (العلم، الصدق، النور، السلام، الحق)',
        marks: '১০',
        answerHint: 'العلم-الجهل، الصدق-الكذب، النور-الظلام، السلام-الحرب، الحق-الباطل।',
      },
      {
        number: '৩',
        prompt: '“أهمية الوقت” (সময়ের গুরুত্ব) অথবা “بر الوالدين” (পিতা-মাতার প্রতি সদাচরণ) বিষয়ে সংক্ষিপ্ত আরবি অনুচ্ছেদ লিখ।',
        marks: '১৫',
        answerHint: 'সহজ ও শুদ্ধ জুমলা ইসমীয়া ও ফি‘লিয়া ব্যবহার করে ১০–১২টি বাক্যে উপস্থাপন করতে হবে।',
      },
    ],
  },
  arabic2: {
    subjectId: 'arabic2',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'আরবি দ্বিতীয় পত্র (النحو والصرف)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০',
    syllabusNote: 'ইলমুন নাহু, ইলমুস সরফ, তারকিব, সীগা নির্ণয় ও অনুবাদ',
    googleImageQuery: 'Dakhil 2024 Arabic 2nd paper grammar board question image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'আরবি ২য় পত্র নাহু ও সরফ আর্কাইভ',
      },
      {
        label: 'শিক্ষক বাতায়ন',
        url: 'https://www.teachers.gov.bd',
        note: 'আরবি ব্যাকরণ ও পাঠ পরিকল্পনা',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'কালিমা কাকে বলে? ইসম, ফি‘ল ও হরফের আলামত উদাহরণসহ বর্ণনা কর।',
        marks: '১০',
        answerHint: 'অর্থবোধক একক শব্দকে কালিমা বলে। ইসমের চিহ্ন (ال، تنوين، جر), ফি‘লের চিহ্ন (قد، س، سوف)।',
      },
      {
        number: '২',
        prompt: '“جملة اسمية” ও “جملة فعلية”-এর গঠনপ্রণালী লিখে প্রতিটি থেকে ৩টি করে বাক্যের তারকিব দেখাও।',
        marks: '১০',
        answerHint: 'মুবতাদা-খবর এবং ফি‘ল-ফায়েল-মাফউল চিহ্নিত করে ই‘রাবসহ লিখতে হবে।',
      },
      {
        number: '৩',
        prompt: 'সিগা ও বাব নির্ণয় কর: (يَنْصُرُونَ، كَتَبْتُمَا، إِكْرَامٌ، مُسْلِمُونَ)',
        marks: '১০',
        answerHint: 'প্রতিটি শব্দের মাদ্দা, বাব, বহস ও সীগা আলাদা ছকে উপস্থাপন করতে হবে।',
      },
    ],
  },
  bangla1: {
    subjectId: 'bangla1',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC ও দাখিল পরীক্ষা ২০২৪ — বাংলা প্রথম পত্র',
    paperSubtitle: 'সৃজনশীল (CQ) ও বহুনির্বাচনি (MCQ) মূল ধারা',
    timeText: 'সময়: ৩ ঘণ্টা (MCQ ৩০ মি. + CQ ২ ঘণ্টা ৩০ মি.)',
    marksText: 'পূর্ণমান: ১০০ (সৃজনশীল ৭০ + MCQ ৩০)',
    syllabusNote: 'গদ্য, পদ্য, উপন্যাস ও নাটক/সহপাঠ (SSC ও দাখিল কমন প্যাটার্ন)',
    googleImageQuery: 'SSC 2024 Bangla 1st paper Dhaka board question image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — SSC ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'ঢাকা ও সকল বোর্ড বাংলা ১ম পত্র',
      },
      {
        label: 'SlideShare — SSC ২০২৪ সমাধান',
        url: 'https://www.slideshare.net',
        note: 'SSC 2024 MCQ ও CQ সমাধান ফাইল',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'গদ্য অংশ (সৃজনশীল): মনুষ্যত্ব, শিক্ষা ও মানবিক মূল্যবোধ বিষয়ক উদ্দীপকের আলোকে নিচের প্রশ্নগুলোর উত্তর দাও:',
        subItems: [
          'ক) “শিক্ষা ও মনুষ্যত্ব” প্রবন্ধটির লেখক কে?',
          'খ) “অন্নবস্ত্রের প্রাচুর্যের চেয়েও মুক্তি বড়” — ব্যাখ্যা কর।',
          'গ) উদ্দীপকের সাথে প্রবন্ধের কোন ভাবনাটির মিল রয়েছে?',
          'ঘ) মানবসত্তার জাগরণে শিক্ষার ভূমিকা মূল্যায়ন কর।',
        ],
        marks: '১০',
        answerHint: 'লেখক: মোতাহের হোসেন চৌধুরী। জীবসত্তা থেকে মানবসত্তায় উত্তরণের সিঁড়ি হিসেবে শিক্ষাকে ব্যাখ্যা করতে হবে।',
      },
      {
        number: '২',
        prompt: 'পদ্য অংশ: “মানুষ” অথবা “কপোতাক্ষ নদ” কবিতার আলোকে স্বদেশপ্রেম ও সাম্যবাদের গুরুত্ব বিশ্লেষণ কর।',
        marks: '১০',
        answerHint: 'কবির ভাবনা, উদ্দীপকের চরিত্র ও কবিতার মূল পঙ্‌ক্তি উদ্ধৃত করে যুক্তিসহ আলোচনা করতে হবে।',
      },
      {
        number: '৩',
        prompt: 'নৈর্ব্যক্তিক নমুনা: “কপোতাক্ষ নদ” কোন ধরনের কবিতা?',
        options: ['ক) মহাকাব্য', 'খ) সনেট (চতুর্দশপদী)', 'গ) গীতিকবিতা', 'ঘ) স্বদেশপ্রীতির গদ্যকবিতা'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) সনেট (চতুর্দশপদী)। অষ্টক ও ষষ্টক পর্বে ১৪ চরণ।',
      },
    ],
  },
  bangla2: {
    subjectId: 'bangla2',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC ও দাখিল পরীক্ষা ২০২৪ — বাংলা দ্বিতীয় পত্র',
    paperSubtitle: 'ব্যাকরণ (MCQ) ও নির্মিতি অংশ',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০ (MCQ ৩০ + নির্মিতি ৭০)',
    syllabusNote: 'ধ্বনিতত্ত্ব, সন্ধি, সমাস, কারক, ভাব-সম্প্রসারণ, অনুচ্ছেদ ও প্রবন্ধ রচনা',
    googleImageQuery: 'SSC 2024 Bangla 2nd paper board question solution image PDF',
    verifiedSources: [
      {
        label: 'Byakoron School — বাংলা ২য় পত্র',
        url: 'https://www.byakoronschool.com',
        note: 'দাখিল ও SSC ২০২৪ ব্যাকরণ সমাধান',
      },
      {
        label: 'Satt Academy — ২০২৪ প্রশ্নব্যাংক',
        url: 'https://www.sattacademy.com',
        note: 'সকল বোর্ড বাংলা ২য় পত্র',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'ভাব-সম্প্রসারণ লিখ (যেকোনো ১টি): “স্বাধীনতা অর্জনের চেয়ে স্বাধীনতা রক্ষা করা কঠিন” অথবা “দুর্জন বিদ্বান হইলেও পরিত্যাজ্য”।',
        marks: '১০',
        answerHint: 'মূলভাব, সম্প্রসারিত ভাব ও মন্তব্য — এই তিনটি স্পষ্ট অনুচ্ছেদে লিখতে হবে।',
      },
      {
        number: '২',
        prompt: 'প্রতিবেদন / আবেদনপত্র: তোমার শিক্ষা প্রতিষ্ঠানে একটি পাঠাগার বা কম্পিউটার ল্যাব স্থাপনের জন্য অধ্যক্ষ/প্রধান শিক্ষকের নিকট আবেদনপত্র লিখ।',
        marks: '১০',
        answerHint: 'তারিখ, প্রাপক, বিষয়, মূল বক্তব্য ও বিনীত নিবেদক — সঠিক ফরম্যাটে সাজিয়ে লিখতে হবে।',
      },
      {
        number: '৩',
        prompt: 'নৈর্ব্যক্তিক নমুনা: “পরীক্ষা” শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?',
        options: ['ক) পরি + ইক্ষা', 'খ) পরি + ঈক্ষা', 'গ) পর + ঈক্ষা', 'ঘ) পরী + ইক্ষা'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) পরি + ঈক্ষা (ই + ঈ = ঈ)।',
      },
    ],
  },
  english1: {
    subjectId: 'english1',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC & Dakhil Examination 2024 — English 1st Paper',
    paperSubtitle: 'Reading Test & Writing Test (Board Pattern)',
    timeText: 'Time: 3 Hours',
    marksText: 'Full Marks: 100',
    syllabusNote: 'Seen/Unseen comprehension, matching, cloze test, graph/chart, dialogue & email',
    googleImageQuery: 'SSC 2024 English 1st paper Dhaka board question image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — SSC 2024 English',
        url: 'https://www.sattacademy.com',
        note: 'ঢাকা ও অন্যান্য বোর্ডের English 1st আর্কাইভ',
      },
      {
        label: 'Scribd — SSC English 2024 PDF',
        url: 'https://www.scribd.com',
        note: 'স্ক্যানকৃত প্রশ্ন ও সমাধান সংগ্রহ',
      },
    ],
    items: [
      {
        number: '1',
        prompt: 'Read a seen passage on heritage / International Mother Language Day or renewable energy, then answer short WH-questions and MCQs.',
        subItems: [
          'a) Choose the best answer from the alternatives (7 marks)',
          'b) Answer the following questions in your own words (10 marks)',
        ],
        marks: '17',
        answerHint: 'Always answer in complete sentences without copying whole lines verbatim from the passage.',
      },
      {
        number: '2',
        prompt: 'Write a paragraph on “Tree Plantation” or “A Book Fair” in about 200 words.',
        marks: '10',
        answerHint: 'Include a clear topic sentence, supporting details, benefits/impact, and a brief conclusion.',
      },
      {
        number: '3',
        prompt: 'Write an email/letter to your friend describing your preparation for the upcoming board examination.',
        marks: '10',
        answerHint: 'Include proper header/date, greeting, concise body paragraphs, and warm closing.',
      },
    ],
  },
  english2: {
    subjectId: 'english2',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC & Dakhil Examination 2024 — English 2nd Paper',
    paperSubtitle: 'Grammar & Composition (Board Pattern)',
    timeText: 'Time: 3 Hours',
    marksText: 'Full Marks: 100 (Grammar 60 + Writing 40)',
    syllabusNote: 'Gap filling, right form of verbs, narration, changing sentences, tag questions & CV',
    googleImageQuery: 'SSC 2024 English 2nd paper Dhaka board question solution PDF',
    verifiedSources: [
      {
        label: 'SlideShare — English 2nd 2024',
        url: 'https://www.slideshare.net',
        note: 'English 2nd Paper board solution slides',
      },
      {
        label: 'Satt Academy — SSC 2024',
        url: 'https://www.sattacademy.com',
        note: 'Board-wise grammar & writing archive',
      },
    ],
    items: [
      {
        number: '1',
        prompt: 'Change the following sentences as directed:',
        subItems: [
          'a) Truthfulness is the greatest of all virtues. (Make it positive)',
          'b) Everybody respects a truthful person. (Make it passive)',
          'c) How noble honesty is! (Make it assertive)',
        ],
        marks: '3',
        answerHint: 'a) No other virtue is as great as truthfulness. b) A truthful person is respected by everybody. c) Honesty is very noble.',
      },
      {
        number: '2',
        prompt: 'Make tag questions of the following statements:',
        subItems: [
          'a) Let us work together, ____?',
          'b) Nobody likes a liar, ____?',
          'c) Time and tide wait for none, ____?',
        ],
        marks: '3',
        answerHint: 'a) shall we? b) do they? c) do they?',
      },
      {
        number: '3',
        prompt: 'Composition: Write a CV with a cover letter for the post of a Junior Teacher / Computer Operator.',
        marks: '15',
        answerHint: 'Organize Cover Letter on page 1 and structured CV (objective, education table, skills, references) on page 2.',
      },
    ],
  },
  math: {
    subjectId: 'math',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC ও দাখিল পরীক্ষা ২০২৪ — সাধারণ গণিত',
    paperSubtitle: 'বীজগণিত, জ্যামিতি, ত্রিকোণমিতি, পরিমিতি ও পরিসংখ্যান',
    timeText: 'সময়: ৩ ঘণ্টা (MCQ ৩০ মি. + CQ ২ ঘণ্টা ৩০ মি.)',
    marksText: 'পূর্ণমান: ১০০ (সৃজনশীল ৭০ + MCQ ৩০)',
    syllabusNote: 'সেট-ফাংশন, বীজগাণিতিক রাশি, সূচক-লগারিদম, বৃত্ত, ত্রিকোণমিতি ও পরিসংখ্যান',
    googleImageQuery: 'SSC 2024 Math Dhaka board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — SSC Math 2024 CQ',
        url: 'https://www.sattacademy.com',
        note: 'ঢাকা ও সকল বোর্ড গণিত সমাধান',
      },
      {
        label: 'Chancellor Publications',
        url: 'https://chancellorpb.com',
        note: 'বোর্ড প্রশ্ন সংকলন ও PDF রিসোর্স',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'বীজগণিত (সৃজনশীল): x + 1/x = 4 হলে—',
        subItems: [
          'ক) x² + 1/x² এর মান নির্ণয় কর।',
          'খ) x³ + 1/x³ এর মান নির্ণয় কর।',
          'গ) প্রমাণ কর যে, x⁵ + 1/x⁵ = 724।',
        ],
        marks: '১০',
        answerHint: 'ক) 4² − 2 = 14। খ) 4³ − 3(4) = 52। গ) (x² + 1/x²)(x³ + 1/x³) − (x + 1/x) = 14×52 − 4 = 724।',
      },
      {
        number: '২',
        prompt: 'ত্রিকোণমিতি: θ একটি সূক্ষ্মকোণ এবং tan θ = 4/3 হলে—',
        subItems: [
          'ক) sin θ ও cos θ এর মান নির্ণয় কর।',
          'খ) প্রমাণ কর যে, sec²θ − tan²θ = 1।',
        ],
        marks: '১০',
        answerHint: 'পিথাগোরাস অনুযায়ী অতিভুজ = √(4² + 3²) = 5; তাই sin θ = 4/5 ও cos θ = 3/5।',
      },
      {
        number: '৩',
        prompt: 'নৈর্ব্যক্তিক নমুনা: log₂(32) এর মান কত?',
        options: ['ক) ৪', 'খ) ৫', 'গ) ৬', 'ঘ) ৮'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) ৫ (কারণ 2⁵ = 32)।',
      },
    ],
  },
  history: {
    subjectId: 'history',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'ইসলামের ইতিহাস (মডেল প্রশ্নপত্র ও মূল ধারা)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০ (সৃজনশীল ৭০ + MCQ ৩০)',
    syllabusNote: 'আইয়ামে জাহেলিয়া, সীরাতুন্নবী (সা.), খুলাফায়ে রাশেদীন, উমাইয়া ও আব্বাসীয় যুগ',
    googleImageQuery: 'Dakhil 2024 Islamic History board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪',
        url: 'https://www.sattacademy.com',
        note: 'ইসলামের ইতিহাস বোর্ড প্রশ্নব্যাংক',
      },
      {
        label: 'শিক্ষক বাতায়ন',
        url: 'https://www.teachers.gov.bd',
        note: 'মাদ্রাসা বোর্ড শ্রেণিভিত্তিক রিসোর্স',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'মদিনা সনদকে পৃথিবীর প্রথম লিখিত সংবিধান বলা হয় কেন? এর প্রধান ৫টি ধারা আলোচনা কর।',
        marks: '১০',
        answerHint: '৬২২ খ্রিষ্টাব্দে প্রণীত। ধর্মীয় স্বাধীনতা, পারস্পরিক প্রতিরক্ষা, ন্যায়বিচার ও মহানবী (সা.)-এর নেতৃত্ব।',
      },
      {
        number: '২',
        prompt: 'খুলাফায়ে রাশেদীনের মধ্যে হযরত উমর (রা.)-এর শাসনতান্ত্রিক ও জনকল্যাণমূলক সংস্কারসমূহ মূল্যায়ন কর।',
        marks: '১০',
        answerHint: 'মজলিসে শূরা, বায়তুল মাল, প্রাদেশিক শাসন, পুলিশ বিভাগ, হিজরী সন প্রবর্তন ও বিচারব্যবস্থা।',
      },
      {
        number: '৩',
        prompt: 'নৈর্ব্যক্তিক নমুনা: হুদায়বিয়ার সন্ধি কোন হিজরীতে স্বাক্ষরিত হয়?',
        options: ['ক) ৫ম হিজরী', 'খ) ৬ষ্ঠ হিজরী', 'গ) ৭ম হিজরী', 'ঘ) ৮ম হিজরী'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) ৬ষ্ঠ হিজরী (৬২৮ খ্রিষ্টাব্দ)।',
      },
    ],
  },
  ict: {
    subjectId: 'ict',
    track: 'both',
    trackLabel: 'SSC ও দাখিল ২০২৪',
    examHeading: 'SSC ও দাখিল পরীক্ষা ২০২৪ — তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
    paperSubtitle: 'বহুনির্বাচনি (MCQ) ও ব্যবহারিক নির্দেশিকা',
    timeText: 'সময়: ২৫ মিনিট (MCQ)',
    marksText: 'পূর্ণমান: ৫০ (MCQ ২৫ + ব্যবহারিক ২৫)',
    syllabusNote: 'ডিজিটাল বাংলাদেশ, ট্রাবলশুটিং, সাইবার নিরাপত্তা, ই-লার্নিং ও মাল্টিমিডিয়া',
    googleImageQuery: 'SSC 2024 ICT Dhaka board MCQ question solution image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — SSC ICT 2024',
        url: 'https://www.sattacademy.com',
        note: '২০২৪ সকল বোর্ড ICT MCQ সমাধান',
      },
      {
        label: 'SlideShare — ICT 2024 সমাধান',
        url: 'https://www.slideshare.net',
        note: 'SSC ICT Exam Question Solution 2024',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'নৈর্ব্যক্তিক নমুনা: কম্পিউটারের অপারেটিং সিস্টেম কোন ধরনের সফটওয়্যার?',
        options: ['ক) অ্যাপ্লিকেশন সফটওয়্যার', 'খ) সিস্টেম সফটওয়্যার', 'গ) ইউটিলিটি', 'ঘ) ডেটাবেজ'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) সিস্টেম সফটওয়্যার।',
      },
      {
        number: '২',
        prompt: 'নৈর্ব্যক্তিক নমুনা: ই-কমার্স ও অনলাইন ব্যাংকিংয়ের নিরাপত্তায় কোনটি অপরিহার্য?',
        options: ['ক) সহজ পাসওয়ার্ড', 'খ) SSL/HTTPS ও টু-ফ্যাক্টর', 'গ) ফ্রি পাবলিক ওয়াইফাই', 'ঘ) ডেটা শেয়ার'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) SSL/HTTPS ও টু-ফ্যাক্টর অথেনটিকেশন।',
      },
      {
        number: '৩',
        prompt: 'সংক্ষিপ্ত প্রশ্ন: কম্পিউটার ভাইরাস থেকে রক্ষায় করণীয় ৪টি প্রতিরোধমূলক ব্যবস্থা লিখ।',
        marks: '৫',
        answerHint: 'নিয়মিত আপডেটেড অ্যান্টিভাইরাস, অপরিচিত পেনড্রাইভ স্ক্যান, অবিশ্বস্ত লিংকে ক্লিক না করা ও ডেটা ব্যাকআপ।',
      },
    ],
  },
  mantik: {
    subjectId: 'mantik',
    track: 'dakhil',
    trackLabel: 'দাখিল ২০২৪',
    examHeading: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড, ঢাকা — দাখিল পরীক্ষা ২০২৪',
    paperSubtitle: 'মানতিক (তর্কবিদ্যা — المنطق)',
    timeText: 'সময়: ৩ ঘণ্টা',
    marksText: 'পূর্ণমান: ১০০',
    syllabusNote: 'তাসাওউর ও তাসদীক, দালালাত, কুল্লিয়াতে খামসা, ক্বিয়াস ও মুয়াল্লাফাত',
    googleImageQuery: 'Dakhil 2024 Mantik board question paper image PDF',
    verifiedSources: [
      {
        label: 'Satt Academy — দাখিল ২০২৪',
        url: 'https://www.sattacademy.com',
        note: 'মাদ্রাসা বোর্ড বিষয়ভিত্তিক প্রশ্নব্যাংক',
      },
      {
        label: 'BMEB অফিসিয়াল পোর্টাল',
        url: 'https://bmeb.gov.bd',
        note: 'মাদ্রাসা শিক্ষা বোর্ড সিলেবাস ও নির্দেশিকা',
      },
    ],
    items: [
      {
        number: '১',
        prompt: 'মানতিক শব্দের আভিধানিক ও পারিভাষিক অর্থ লিখ। জ্ঞান অর্জনে তাসাওউর ও তাসদীকের মধ্যে পার্থক্য দেখাও।',
        marks: '১০',
        answerHint: 'তাসাওউর হলো হুকুমবিহীন জ্ঞান (ধারণা), আর তাসদীক হলো হুকুম বা সিদ্ধান্তযুক্ত জ্ঞান।',
      },
      {
        number: '২',
        prompt: 'কুল্লিয়াতে খামসা (পঞ্চকুল্লী) কাকে বলে? জিনস, নাও‘, ফসল, খাসসা ও আরযে আ‘ম-এর সংজ্ঞা ও উদাহরণ দাও।',
        marks: '১০',
        answerHint: 'প্রতিটির আরবি নাম, সংজ্ঞা ও ক্লাসিক উদাহরণ (যেমন: হাইওয়ান, ইনসান, নাতিক) লিখতে হবে।',
      },
      {
        number: '৩',
        prompt: 'নৈর্ব্যক্তিক নমুনা: “দালালাতে লাফযিয়্যা ওয়াদইয়্যা” কত প্রকার?',
        options: ['ক) ২ প্রকার', 'খ) ৩ প্রকার', 'গ) ৪ প্রকার', 'ঘ) ৫ প্রকার'],
        marks: '১',
        answerHint: 'সঠিক উত্তর: খ) ৩ প্রকার (মুতাবাকা, তাদাম্মুন ও ইলতিযাম)।',
      },
    ],
  },
};

export const BOARD_2024_LIST = Object.values(BOARD_2024_PAPERS);
