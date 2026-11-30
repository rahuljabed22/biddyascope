import type { BuiltinLectureModuleMeta } from "./student-corner-types";

/**
 * Built-in native Next.js animated interactive lecture modules.
 * Add new React components in `src/components/lectures/` and register their
 * metadata here so they automatically appear in the Admin dropdown & Student Corner.
 */
export const BUILTIN_LECTURE_MODULES: BuiltinLectureModuleMeta[] = [
  {
    key: "chem-1-ch03-periodic-part1",
    subjectKey: "chemistry",
    paper: 1,
    defaultChapterId: "ch-chem-1-03",
    defaultLectureNo: 1,
    title:
      "পর্ব ১: পরমাণুর ৩ডি অরবিটাল, পর্যায় সারণির ভিত্তি, ৭ পর্যায়, ১৮ গ্রুপ ও ৪ ব্লক (অনুচ্ছেদ ৩.১ ও ৩.১.১)",
    titleBn:
      "পর্ব ১: পরমাণুর ৩ডি অরবিটাল, পর্যায় সারণির ভিত্তি, ৭ পর্যায়, ১৮ গ্রুপ ও ৪ ব্লক (অনুচ্ছেদ ৩.১ ও ৩.১.১)",
    summary:
      "৭-ধাপের সম্পূর্ণ ইন্টারেক্টিভ ক্লাস নোট + ৩টি মাল্টি-ট্যাব ৩ডি/ক্যানভাস অ্যানিমেশন (৩ডি অরবিটাল, আউফবাউ Z=1..36, ৪-ব্লক ম্যাপ, মোসলে X-ray, বোরের দীর্ঘ সারণি ও কুইজ)।",
    summaryBn:
      "৭-ধাপের সম্পূর্ণ ইন্টারেক্টিভ ক্লাস নোট + ৩টি মাল্টি-ট্যাব ৩ডি/ক্যানভাস অ্যানিমেশন (৩ডি অরবিটাল, আউফবাউ Z=1..36, ৪-ব্লক ম্যাপ, মোসলে X-ray, বোরের দীর্ঘ সারণি ও কুইজ)।",
    animationFeatures: [
      "৩ডি অরবিটাল মাউস-ড্র্যাগ সিমুলেটর ও 4s বনাম 3d অনুপ্রবেশ গ্রাফ",
      "আউফবাউ অ্যাটম বিল্ডার (Z=1..36), ৭ পর্যায় ও ক্লিকেবল ৪-ব্লক ম্যাপ",
      "মোসলের X-ray গ্রাফ, মূল বইয়ের অনুচ্ছেদ ৩.১.১ ও ইন্টারেক্টিভ কুইজ",
      "স্টিকি সূচিপত্র, KaTeX সমীকরণ ও লাইট/ডার্ক মোড",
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
