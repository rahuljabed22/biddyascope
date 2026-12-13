import type { BuiltinLectureModuleMeta } from "./student-corner-types";

/**
 * Built-in native Next.js animated interactive lecture modules.
 * Add new React components in `src/components/lectures/` and register their
 * metadata here so they automatically appear in the Admin dropdown & Student Corner.
 */
export const BUILTIN_LECTURE_MODULES: BuiltinLectureModuleMeta[] = [
  {
    key: "chem-1-ch02-qual-lec01",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-02",
    defaultLectureNo: 1,
    title: "পরমাণুর মূল কণিকা, মোল–amu, আইসোটোপ ও পরমাণু মডেল (রাদারফোর্ড ও বোর)",
    titleBn: "পরমাণুর মূল কণিকা, মোল–amu, আইসোটোপ ও পরমাণু মডেল (রাদারফোর্ড ও বোর)",
    summary:
      "পরমাণু বনাম অণু, মূল কণিকা ও প্রতীক, মোল ব্রিজ ও amu, আইসোটোপ পরিবার, রাদারফোর্ডের আলফা-কণা পরীক্ষা, ম্যাক্সওয়েল তত্ত্বের সীমাবদ্ধতা, বোর মডেল ও ৯টি ইন্টারঅ্যাক্টিভ অ্যানিমেশন।",
    summaryBn:
      "পরমাণু বনাম অণু, মূল কণিকা ও প্রতীক, মোল ব্রিজ ও amu, আইসোটোপ পরিবার, রাদারফোর্ডের আলফা-কণা পরীক্ষা, ম্যাক্সওয়েল তত্ত্বের সীমাবদ্ধতা, বোর মডেল ও ৯টি ইন্টারঅ্যাক্টিভ অ্যানিমেশন।",
    animationFeatures: [
      "অ্যাটম বিল্ডার, পরমাণু বনাম অণু ও মোল-amu ম্যাচিং সিমুলেটর",
      "আইসোটোপ পরিবার ও গড় পারমাণবিক ভর ল্যাব",
      "থমসন বনাম রাদারফোর্ড আলফা-কণা বিক্ষেপণ ও ম্যাক্সওয়েল কলাপ্স",
      "বোরের স্বীকার্য সিমুলেটর ও ব্যাখ্যাসহ MCQ কুইজ",
    ],
  },
  {
    key: "chem-1-ch02-qual-lec02",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-02",
    defaultLectureNo: 2,
    title: "বোর মডেলের গাণিতিক প্রমাণ ও আধুনিক কোয়ান্টাম বলবিদ্যার ভিত্তি",
    titleBn: "বোর মডেলের গাণিতিক প্রমাণ ও আধুনিক কোয়ান্টাম বলবিদ্যার ভিত্তি",
    summary:
      "বোর ব্যাসার্ধ, বেগ, কম্পাঙ্ক ও মোট শক্তির প্রমাণ, গতিশক্তি বনাম স্থিতিশক্তি, আয়নের উত্তেজিত অবস্থা, সোমারফিল্ড উপবৃত্ত, দ্য ব্রগলি, হাইজেনবার্গ অনিশ্চয়তা, শ্রোডিঞ্জার মেঘ ও ৮টি অ্যানিমেশন।",
    summaryBn:
      "বোর ব্যাসার্ধ, বেগ, কম্পাঙ্ক ও মোট শক্তির প্রমাণ, গতিশক্তি বনাম স্থিতিশক্তি, আয়নের উত্তেজিত অবস্থা, সোমারফিল্ড উপবৃত্ত, দ্য ব্রগলি, হাইজেনবার্গ অনিশ্চয়তা, শ্রোডিঞ্জার মেঘ ও ৮টি অ্যানিমেশন।",
    animationFeatures: [
      "বোর স্কেলিং, এনার্জি ওয়েল ও এক্সাইটেড স্টেট এলিভেটর সিমুলেটর",
      "বোর–সোমারফিল্ড উপবৃত্ত ও দ্য ব্রগলি তরঙ্গদৈর্ঘ্য ল্যাব",
      "হাইজেনবার্গ অনিশ্চয়তা নীতি ও নিউক্লিয়াস প্রমাণ সিমুলেটর",
      "শ্রোডিঞ্জার ইলেকট্রন মেঘ অ্যানিমেশন ও ব্যাখ্যাসহ MCQ কুইজ",
    ],
  },
  {
    key: "chem-1-ch03-periodic-part1",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-03",
    defaultLectureNo: 1,
    title: "পর্যায় সারণির ভিত্তি ও ইলেকট্রন বিন্যাস",
    titleBn: "পর্যায় সারণির ভিত্তি ও ইলেকট্রন বিন্যাস",
    summary:
      "ত্রিমাত্রিক অরবিটাল, আউফবাউ ইলেকট্রন বিন্যাস, পর্যায়বৃত্ত ধর্ম, মোসলের সূত্র, পর্যায়-গ্রুপ-ব্লক এবং বোরের দীর্ঘ পর্যায় সারণির ইন্টারেক্টিভ অ্যানিমেশন ও কুইজ।",
    summaryBn:
      "ত্রিমাত্রিক অরবিটাল, আউফবাউ ইলেকট্রন বিন্যাস, পর্যায়বৃত্ত ধর্ম, মোসলের সূত্র, পর্যায়-গ্রুপ-ব্লক এবং বোরের দীর্ঘ পর্যায় সারণির ইন্টারেক্টিভ অ্যানিমেশন ও কুইজ।",
    animationFeatures: [
      "মোবাইল-ফার্স্ট ৩ডি অরবিটাল সিমুলেটর ও 4s বনাম 3d গ্রাফ",
      "আউফবাউ অ্যাটম বিল্ডার (Z=1..36), ৭ পর্যায় ও ক্লিকেবল ৪-ব্লক ম্যাপ",
      "মোসলের X-ray গ্রাফ, পর্যায় সারণির বৈশিষ্ট্য ও ইন্টারেক্টিভ কুইজ",
      "Noto Sans Bengali ফন্ট, ক্লিন সূচিপত্র ও লাইট/ডার্ক মোড",
    ],
  },
  {
    key: "chem-1-ch03-sblock-lec02",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-03",
    defaultLectureNo: 2,
    title: "s-ব্লক মৌলসমূহের পরিচয়, ভৌত ও রাসায়নিক ধর্ম",
    titleBn: "s-ব্লক মৌলসমূহের পরিচয়, ভৌত ও রাসায়নিক ধর্ম",
    summary:
      "১৪টি s-ব্লক মৌলের পরিচয়, চুম্বক ধর্ম, কাঠিন্য-গলনাঙ্ক-ঘনত্ব, দ্রাব্যতার গাণিতিক রহস্য, শিখা পরীক্ষা অ্যানিমেশন, Li-এর বিজারণ ক্ষমতা ও গ্রুপ ১-২ বিক্রিয়ার ল্যাব।",
    summaryBn:
      "১৪টি s-ব্লক মৌলের পরিচয়, চুম্বক ধর্ম, কাঠিন্য-গলনাঙ্ক-ঘনত্ব, দ্রাব্যতার গাণিতিক রহস্য, শিখা পরীক্ষা অ্যানিমেশন, Li-এর বিজারণ ক্ষমতা ও গ্রুপ ১-২ বিক্রিয়ার ল্যাব।",
    animationFeatures: [
      "বুনসেন শিখা পরীক্ষা অ্যানিমেশন (Li–Ba) ও Be/Mg ব্যতিক্রম",
      "Li-এর বিজারণ শক্তি ও হাইড্রেশন ক্যাশব্যাক সিমুলেটর",
      "ক্ষার ধাতু ও পানির/অক্সিজেনের বিক্রিয়া ল্যাব",
      "প্যাজিনেটেড ইন্টারেক্টিভ কুইজ ও মোবাইল-ফার্স্ট লেআউট",
    ],
  },
  {
    key: "phy-2-ch01-thermo-lec01",
    subjectKey: "physics",
    paper: 2,
    defaultChapterId: "ch-phy-2-01",
    defaultLectureNo: 1,
    title: "তাপমাত্রা পরিমাপের নীতি, তাপীয় সমতা ও তাপমাত্রার বিভিন্ন স্কেল",
    titleBn: "তাপমাত্রা পরিমাপের নীতি, তাপীয় সমতা ও তাপমাত্রার বিভিন্ন স্কেল",
    summary:
      "তাপীয় সমতা, তাপগতিবিদ্যার শূন্যতম সূত্র, ৭ প্রকার থার্মোমিটার, পরম শূন্য তাপমাত্রা, পানির ত্রৈধ বিন্দু, ৪টি স্কেলের রূপান্তর, ত্রুটিপূর্ণ থার্মোমিটার ও ২৫টি MCQ কুইজ।",
    summaryBn:
      "তাপীয় সমতা, তাপগতিবিদ্যার শূন্যতম সূত্র, ৭ প্রকার থার্মোমিটার, পরম শূন্য তাপমাত্রা, পানির ত্রৈধ বিন্দু, ৪টি স্কেলের রূপান্তর, ত্রুটিপূর্ণ থার্মোমিটার ও ২৫টি MCQ কুইজ।",
    animationFeatures: [
      "তাপীয় সমতা, শূন্যতম সূত্র ও উষ্ণতামিতিক ধর্মের অ্যানিমেশন",
      "পরম শূন্য ও পানির ত্রৈধ বিন্দু (Triple Point) সিমুলেটর",
      "৪-স্কেল রূপান্তর ও ত্রুটিপূর্ণ থার্মোমিটার ল্যাব",
      "২৫টি ব্যাখ্যাসহ প্যাজিনেটেড MCQ ও মোবাইল-ফার্স্ট লেআউট",
    ],
  },
  {
    key: "phy-2-ch01-thermo-lec02",
    subjectKey: "physics",
    paper: 2,
    defaultChapterId: "ch-phy-2-01",
    defaultLectureNo: 2,
    title: "তাপীয় সিস্টেম, অভ্যন্তরীণ শক্তি, প্রথম সূত্র ও শক্তির রূপান্তর",
    titleBn: "তাপীয় সিস্টেম, অভ্যন্তরীণ শক্তি, প্রথম সূত্র ও শক্তির রূপান্তর",
    summary:
      "উন্মুক্ত-বদ্ধ-বিচ্ছিন্ন সিস্টেম, অভ্যন্তরীণ শক্তি ও স্বাধীনতার মাত্রা, তাপগতিবিদ্যার প্রথম সূত্র, P–V গ্রাফ ও চক্রাকার কাজ, বুলেট/জলপ্রপাত/বরফ গলা এবং ক্যালরিমিতির ৩-কেস কৌশল।",
    summaryBn:
      "উন্মুক্ত-বদ্ধ-বিচ্ছিন্ন সিস্টেম, অভ্যন্তরীণ শক্তি ও স্বাধীনতার মাত্রা, তাপগতিবিদ্যার প্রথম সূত্র, P–V গ্রাফ ও চক্রাকার কাজ, বুলেট/জলপ্রপাত/বরফ গলা এবং ক্যালরিমিতির ৩-কেস কৌশল।",
    animationFeatures: [
      "তাপীয় সিস্টেম ও অভ্যন্তরীণ শক্তি অ্যানিমেশন",
      "প্রথম সূত্র, P–V গ্রাফ ও চক্রাকার কৃতকাজ সিমুলেটর",
      "শক্তির রূপান্তর ও বরফ-পানি ক্যালরিমিতি ল্যাব",
      "ব্যাখ্যাসহ প্যাজিনেটেড MCQ ও মোবাইল-ফার্স্ট লেআউট",
    ],
  },
  {
    key: "phy-2-ch01-thermo-lec03",
    subjectKey: "physics",
    paper: 2,
    defaultChapterId: "ch-phy-2-01",
    defaultLectureNo: 3,
    title: "মোলার আপেক্ষিক তাপ ও চারটি তাপগতীয় প্রক্রিয়া",
    titleBn: "মোলার আপেক্ষিক তাপ ও চারটি তাপগতীয় প্রক্রিয়া",
    summary:
      "মোলার আপেক্ষিক তাপ (Cp, Cv) ও Cp−Cv = R প্রমাণ, γ ও গ্যাস মিশ্রণ, চারটি তাপগতীয় প্রক্রিয়া, রুদ্ধতাপীয় ঢাল ও সমীকরণ, সমোষ্ণ বনাম রুদ্ধতাপীয় কৃতকাজ ও কুইজ।",
    summaryBn:
      "মোলার আপেক্ষিক তাপ (Cp, Cv) ও Cp−Cv = R প্রমাণ, γ ও গ্যাস মিশ্রণ, চারটি তাপগতীয় প্রক্রিয়া, রুদ্ধতাপীয় ঢাল ও সমীকরণ, সমোষ্ণ বনাম রুদ্ধতাপীয় কৃতকাজ ও কুইজ।",
    animationFeatures: [
      "Cp, Cv ও গ্যাস মিশ্রণ সিমুলেটর",
      "চারটি তাপগতীয় প্রক্রিয়া ও রুদ্ধতাপীয় ঢাল (γ গুণ খাড়া) গ্রাফ",
      "সমোষ্ণ বনাম রুদ্ধতাপীয় কৃতকাজ তুলনা ল্যাব",
      "ব্যাখ্যাসহ প্যাজিনেটেড MCQ ও মোবাইল-ফার্স্ট লেআউট",
    ],
  },
  {
    key: "chem-2-ch01-env-lec01",
    subjectKey: "chemistry",
    paper: 2,
    defaultChapterId: "ch-chem-2-01",
    defaultLectureNo: 1,
    title: "গ্যাসের বৈশিষ্ট্য, একক রূপান্তর, প্রমাণ অবস্থা ও বয়েলের সূত্র",
    titleBn: "গ্যাসের বৈশিষ্ট্য, একক রূপান্তর, প্রমাণ অবস্থা ও বয়েলের সূত্র",
    summary:
      "গ্যাসীয় অবস্থা ও ৪ চলক, একক রূপান্তর ও ৭৬ সেমি পারদের রহস্য, STP/SATP/NTP, বয়েলের সূত্র ও J-নল পরীক্ষা, ৬টি সমোষ্ণ লেখচিত্র, ঘনত্ব-চাপ সম্পর্ক, ৫টি স্পেশাল গাণিতিক টাইপ ও কুইজ।",
    summaryBn:
      "গ্যাসীয় অবস্থা ও ৪ চলক, একক রূপান্তর ও ৭৬ সেমি পারদের রহস্য, STP/SATP/NTP, বয়েলের সূত্র ও J-নল পরীক্ষা, ৬টি সমোষ্ণ লেখচিত্র, ঘনত্ব-চাপ সম্পর্ক, ৫টি স্পেশাল গাণিতিক টাইপ ও কুইজ।",
    animationFeatures: [
      "গ্যাসের একক রূপান্তর ও STP/SATP/NTP সিমুলেটর",
      "বয়েলের সূত্র, J-নল ও ৬টি সমোষ্ণ লেখচিত্র অ্যানিমেশন",
      "বয়েলের সূত্রের ৫টি স্পেশাল গাণিতিক টাইপ ল্যাব",
      "ব্যাখ্যাসহ প্যাজিনেটেড MCQ ও মোবাইল-ফার্স্ট লেআউট",
    ],
  },
  {
    key: "chem-2-ch01-env-lec02",
    subjectKey: "chemistry",
    paper: 2,
    defaultChapterId: "ch-chem-2-01",
    defaultLectureNo: 2,
    title: "চার্লস, গে-লুসাক, অ্যাভোগাড্রো ও আদর্শ গ্যাস সমীকরণ",
    titleBn: "চার্লস, গে-লুসাক, অ্যাভোগাড্রো ও আদর্শ গ্যাস সমীকরণ",
    summary:
      "চার্লসের সূত্র ও পরমশূন্য তাপমাত্রা, গে-লুসাক ও আইসোকোর লেখচিত্র, অ্যাভোগাড্রো সূত্র, সমন্বয় ও আদর্শ গ্যাস সমীকরণ (PV=nRT), মোলার গ্যাস ধ্রুবক R ও বোল্টজম্যান ধ্রুবক k এবং ৯টি অ্যানিমেশন।",
    summaryBn:
      "চার্লসের সূত্র ও পরমশূন্য তাপমাত্রা, গে-লুসাক ও আইসোকোর লেখচিত্র, অ্যাভোগাড্রো সূত্র, সমন্বয় ও আদর্শ গ্যাস সমীকরণ (PV=nRT), মোলার গ্যাস ধ্রুবক R ও বোল্টজম্যান ধ্রুবক k এবং ৯টি অ্যানিমেশন।",
    animationFeatures: [
      "চার্লস ওয়াটার বাথ, আইসোবার ও পরমশূন্য অ্যানিমেশন",
      "গে-লুসাক সিলিন্ডার ও আইসোকোর লেখচিত্র সিমুলেটর",
      "অ্যাভোগাড্রো পিস্টন, অণু-পরমাণু ও আদর্শ গ্যাস চেম্বার",
      "মোলার গ্যাস ধ্রুবক (R) ইউনিট ম্যাচিং, খোলা পাত্র ও MCQ কুইজ",
    ],
  },
  {
    key: "math-1-ch03-straight-lec01",
    subjectKey: "math",
    paper: 1,
    defaultChapterId: "ch-math-1-03",
    defaultLectureNo: 1,
    title: "স্থানাঙ্ক ব্যবস্থা — কার্তেসীয় ও পোলার স্থানাঙ্ক এবং রূপান্তর",
    titleBn: "স্থানাঙ্ক ব্যবস্থা — কার্তেসীয় ও পোলার স্থানাঙ্ক এবং রূপান্তর",
    summary:
      "কার্তেসীয় ও পোলার স্থানাঙ্ক ব্যবস্থা, সম্পর্কের প্রমাণ, চারটি চতুর্ভাগে কোণ নির্ণয়, বিন্দু রূপান্তর এবং কার্তেসীয়-পোলার সমীকরণ রূপান্তরের ইন্টারেক্টিভ অ্যানিমেশন ও কুইজ।",
    summaryBn:
      "কার্তেসীয় ও পোলার স্থানাঙ্ক ব্যবস্থা, সম্পর্কের প্রমাণ, চারটি চতুর্ভাগে কোণ নির্ণয়, বিন্দু রূপান্তর এবং কার্তেসীয়-পোলার সমীকরণ রূপান্তরের ইন্টারেক্টিভ অ্যানিমেশন ও কুইজ।",
    animationFeatures: [
      "কার্তেসীয় ও পোলার স্থানাঙ্ক সিমুলেটর",
      "চার চতুর্ভাগে θ নির্ণয় ও বিন্দু রূপান্তর ল্যাব",
      "কার্তেসীয়-পোলার সমীকরণ ও বক্ররেখা অ্যানিমেশন",
      "জ্যামিতিক প্রমাণ চিত্র ও ব্যাখ্যাসহ MCQ কুইজ",
    ],
  },
  {
    key: "math-1-ch03-straight-lec02",
    subjectKey: "math",
    paper: 1,
    defaultChapterId: "ch-math-1-03",
    defaultLectureNo: 2,
    title: "দুইটি বিন্দুর মধ্যবর্তী দূরত্ব ও জ্যামিতিক প্রয়োগ",
    titleBn: "দুইটি বিন্দুর মধ্যবর্তী দূরত্ব ও জ্যামিতিক প্রয়োগ",
    summary:
      "কার্তেসীয়, ভেক্টর ও পোলার দূরত্ব সূত্রের প্রমাণ, অক্ষ থেকে দূরত্ব ও সমদূরবর্তী বিন্দু, বৃত্তের জ্যা, সমরেখতা, ত্রিভুজ ও চতুর্ভুজের ধরন যাচাইয়ের অ্যানিমেশন ও কুইজ।",
    summaryBn:
      "কার্তেসীয়, ভেক্টর ও পোলার দূরত্ব সূত্রের প্রমাণ, অক্ষ থেকে দূরত্ব ও সমদূরবর্তী বিন্দু, বৃত্তের জ্যা, সমরেখতা, ত্রিভুজ ও চতুর্ভুজের ধরন যাচাইয়ের অ্যানিমেশন ও কুইজ।",
    animationFeatures: [
      "কার্তেসীয়, ভেক্টর ও পোলার দূরত্ব ল্যাব",
      "বৃত্তের জ্যা ও সমবাহু ত্রিভুজ অ্যানিমেশন",
      "বর্গ, রম্বস, আয়ত ও সামান্তরিক মর্ফিং সিমুলেটর",
      "জ্যামিতিক প্রমাণ চিত্র ও ব্যাখ্যাসহ MCQ কুইজ",
    ],
  },
  {
    key: "math-1-ch03-straight-lec03",
    subjectKey: "math",
    paper: 1,
    defaultChapterId: "ch-math-1-03",
    defaultLectureNo: 3,
    title: "রেখাংশের বিভক্তকরণ, ত্রিভুজের ভরকেন্দ্র ও চতুর্থ শীর্ষ",
    titleBn: "রেখাংশের বিভক্তকরণ, ত্রিভুজের ভরকেন্দ্র ও চতুর্থ শীর্ষ",
    summary:
      "অন্তর্বিভক্তি, বহির্বিভক্তি, মধ্যবিন্দু, k:1 অনুপাত, অক্ষদ্বয় দ্বারা বিভক্তি, সমান n ভাগে বিভক্তকরণ (সমত্রিখণ্ডন), ত্রিভুজের ভরকেন্দ্র ও সামান্তরিকের চতুর্থ শীর্ষ।",
    summaryBn:
      "অন্তর্বিভক্তি, বহির্বিভক্তি, মধ্যবিন্দু, k:1 অনুপাত, অক্ষদ্বয় দ্বারা বিভক্তি, সমান n ভাগে বিভক্তকরণ (সমত্রিখণ্ডন), ত্রিভুজের ভরকেন্দ্র ও সামান্তরিকের চতুর্থ শীর্ষ।",
    animationFeatures: [
      "অন্তর্বিভক্তি ও বহির্বিভক্তি (Section Formula) ল্যাব",
      "অক্ষ দ্বারা বিভক্তি ও সমান n-ভাগে বিভক্তকরণ সিমুলেটর",
      "ত্রিভুজের ভরকেন্দ্র ও চতুর্থ শীর্ষ অ্যানিমেশন",
      "জ্যামিতিক প্রমাণ চিত্র ও ব্যাখ্যাসহ MCQ কুইজ",
    ],
  },
  {
    key: "phy-1-ch02-vector-lab",
    subjectKey: "physics",
    paper: 1,
    defaultChapterId: "ch-phy-1-02",
    defaultLectureNo: 1,
    title: "Vector Addition & Parallelogram Law (Interactive Lab)",
    titleBn: "ভেক্টর যোগ ও সামান্তরিক সূত্র (ইন্টারঅ্যাক্টিভ ল্যাব)",
    summary:
      "Live animated parallelogram visualizer with sliders for P, Q, angle alpha, auto-sweep animation, resultant R calculation, and MCQ check.",
    summaryBn:
      "P, Q ও মধ্যবর্তী কোণ α পরিবর্তন করে সরাসরি সামান্তরিক সূত্র, লব্ধি ভেক্টর R ও দিক θ অ্যানিমেশনসহ দেখুন।",
    animationFeatures: [
      "Live SVG Parallelogram & Resultant Vector",
      "Auto-Sweep Angle Animation (0° → 180°)",
      "Real-time Formula & Component Breakdown",
      "Interactive Self-Check MCQ",
    ],
  },
  {
    key: "chem-1-ch02-bohr-atom",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-02",
    defaultLectureNo: 1,
    title: "Bohr Atomic Model & Hydrogen Spectrum (Interactive Lab)",
    titleBn: "বোর পরমাণু মডেল ও হাইড্রোজেন বর্ণালী (ইন্টারঅ্যাক্টিভ ল্যাব)",
    summary:
      "Animated electron orbits across shells n=1..4 with photon emission/absorption wave animation, Rydberg wavelength calculator, and spectral series visualizer.",
    summaryBn:
      "কক্ষপথ n=1 থেকে 4-এ ইলেকট্রনের ঘূর্ণন, লাফ দেওয়া, ফোটন নিঃসরণ ও লাইম্যান-বামার-প্যাশ্চেন বর্ণালী অ্যানিমেশন।",
    animationFeatures: [
      "Continuous Orbiting Electron Animation",
      "Interactive Quantum Jump + Photon Wave",
      "Live Rydberg Wavelength & Energy (eV)",
      "Spectral Series Visualizer + MCQ",
    ],
  },
  {
    key: "math-1-ch09-derivative-lab",
    subjectKey: "math",
    paper: 1,
    defaultChapterId: "ch-math-1-09",
    defaultLectureNo: 1,
    title: "Derivative as Tangent Slope (Animated Limit Visualizer)",
    titleBn: "অন্তরীকরণ ও স্পর্শকের ঢাল (অ্যানিমেটেড লিমিট ভিজ্যুয়ালাইজার)",
    summary:
      "Watch a secant line smoothly animate into the exact tangent line as Δx → 0 on x², 0.25x³, and 2sin(x) with live slope comparison.",
    summaryBn:
      "Δx → 0 হওয়ার সাথে সাথে ছেদক রেখা কীভাবে স্পর্শক রেখায় রূপ নেয় এবং ঢাল f'(x) তৈরি হয় তা অ্যানিমেশনসহ দেখুন।",
    animationFeatures: [
      "3 Switchable Calculus Curves",
      "Animated Δx → 0 Secant-to-Tangent Morph",
      "Live Secant vs Exact Derivative Readout",
      "Interactive Concept & MCQ Check",
    ],
  },
  {
    key: "bio-1-ch02-mitosis-lab",
    subjectKey: "biology",
    paper: 1,
    defaultChapterId: "ch-bio-1-02",
    defaultLectureNo: 1,
    title: "Mitosis Cell Division Stage-by-Stage Simulator",
    titleBn: "মাইটোসিস কোষ বিভাজন ধাপসমূহ (অ্যানিমেটেড সিমুলেটর)",
    summary:
      "Auto-playing and step-by-step animated cell simulator covering Interphase, Prophase, Metaphase, Anaphase, and Telophase with HSC exam notes.",
    summaryBn:
      "ইন্টারফেজ থেকে প্রোফেজ, মেটাফেজ, অ্যানাফেজ ও টেলোফেজ ধাপে ক্রোমোজোম ও স্পিন্ডল তন্তুর চলন অ্যানিমেশনসহ শিখুন।",
    animationFeatures: [
      "5-Stage Smooth Animated SVG Cell",
      "Auto-Play & Manual Step Controls",
      "Chromosome Alignment & Pole Migration",
      "HSC Board Key Points + MCQ",
    ],
  },
];

export function findBuiltinLectureModule(
  key: string
): BuiltinLectureModuleMeta | undefined {
  return BUILTIN_LECTURE_MODULES.find((m) => m.key === key);
}
