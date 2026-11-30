import type {
  CornerChapter,
  CornerSubjectKey,
  CornerSubjectMeta,
  PaperNumber,
} from "./student-corner-types";

export const CORNER_SUBJECTS: CornerSubjectMeta[] = [
  { key: "physics", name: "Physics", nameBn: "পদার্থবিজ্ঞান" },
  { key: "chemistry", name: "Chemistry", nameBn: "রসায়ন" },
  { key: "math", name: "Higher Math", nameBn: "উচ্চতর গণিত" },
  { key: "biology", name: "Biology", nameBn: "জীববিজ্ঞান" },
];

type SeedChapterTuple = [
  subjectKey: CornerSubjectKey,
  paper: PaperNumber,
  chapterNo: number,
  title: string,
  titleBn: string
];

const CHAPTER_SEEDS: SeedChapterTuple[] = [
  // Physics 1st Paper (10)
  ["physics", 1, 1, "Physical World & Measurement", "ভৌত জগৎ ও পরিমাপ"],
  ["physics", 1, 2, "Vector", "ভেক্টর"],
  ["physics", 1, 3, "Dynamics", "গতিবিদ্যা"],
  ["physics", 1, 4, "Newtonian Mechanics", "নিউটনীয় বলবিদ্যা"],
  ["physics", 1, 5, "Work, Energy & Power", "কাজ, শক্তি ও ক্ষমতা"],
  ["physics", 1, 6, "Gravitation & Gravity", "মহাকর্ষ ও অভিকর্ষ"],
  ["physics", 1, 7, "Structural Properties of Matter", "পদার্থের গাঠনিক ধর্ম"],
  ["physics", 1, 8, "Periodic Motion", "পর্যাবৃত্ত গতি"],
  ["physics", 1, 9, "Waves", "তরঙ্গ"],
  ["physics", 1, 10, "Ideal Gas & Kinetic Theory", "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব"],

  // Physics 2nd Paper (10)
  ["physics", 2, 1, "Thermodynamics", "তাপগতিবিদ্যা"],
  ["physics", 2, 2, "Static Electricity", "স্থির তড়িৎ"],
  ["physics", 2, 3, "Current Electricity", "চল তড়িৎ"],
  ["physics", 2, 4, "Magnetic Effects of Current & Magnetism", "তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব"],
  ["physics", 2, 5, "Electromagnetic Induction & AC", "তড়িৎ চৌম্বক আবেশ ও পরিবর্তী প্রবাহ"],
  ["physics", 2, 6, "Geometrical Optics", "জ্যামিতিক আলোকবিজ্ঞান"],
  ["physics", 2, 7, "Physical Optics", "ভৌত আলোকবিজ্ঞান"],
  ["physics", 2, 8, "Introduction to Modern Physics", "আধুনিক পদার্থবিজ্ঞানের সূচনা"],
  ["physics", 2, 9, "Atomic Model & Nuclear Physics", "পরমাণুর মডেল এবং নিউক্লিয়ার পদার্থবিজ্ঞান"],
  ["physics", 2, 10, "Semiconductor & Electronics", "সেমিকন্ডাক্টর ও ইলেকট্রনিক্স"],

  // Chemistry 1st Paper (5)
  ["chemistry", 1, 1, "Safe Use of Laboratory", "ল্যাবরেটরির নিরাপদ ব্যবহার"],
  ["chemistry", 1, 2, "Qualitative Chemistry", "গুণগত রসায়ন"],
  ["chemistry", 1, 3, "Periodic Properties & Chemical Bonding", "মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন"],
  ["chemistry", 1, 4, "Chemical Changes", "রাসায়নিক পরিবর্তন"],
  ["chemistry", 1, 5, "Vocational Chemistry", "কর্মমুখী রসায়ন"],

  // Chemistry 2nd Paper (5)
  ["chemistry", 2, 1, "Environmental Chemistry", "পরিবেশ রসায়ন"],
  ["chemistry", 2, 2, "Organic Chemistry", "জৈব রসায়ন"],
  ["chemistry", 2, 3, "Quantitative Chemistry", "পরিমাণগত রসায়ন"],
  ["chemistry", 2, 4, "Electrochemistry", "তড়িৎ রসায়ন"],
  ["chemistry", 2, 5, "Economic Chemistry", "অর্থনৈতিক রসায়ন"],

  // Higher Math 1st Paper (10)
  ["math", 1, 1, "Matrices & Determinants", "ম্যাট্রিক্স ও নির্ণায়ক"],
  ["math", 1, 2, "Vectors", "ভেক্টর"],
  ["math", 1, 3, "Straight Lines", "সরলরেখা"],
  ["math", 1, 4, "Circle", "বৃত্ত"],
  ["math", 1, 5, "Permutations & Combinations", "বিন্যাস ও সমাবেশ"],
  ["math", 1, 6, "Trigonometric Ratios", "ত্রিকোণমিতিক অনুপাত"],
  ["math", 1, 7, "Trigonometric Ratios of Associated Angles", "সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত"],
  ["math", 1, 8, "Functions & Graphs", "ফাংশন ও ফাংশনের লেখচিত্র"],
  ["math", 1, 9, "Differentiation", "অন্তরীকরণ"],
  ["math", 1, 10, "Integration", "যোগজীকরণ"],

  // Higher Math 2nd Paper (10)
  ["math", 2, 1, "Real Numbers & Inequalities", "বাস্তব সংখ্যা ও অসমতা"],
  ["math", 2, 2, "Linear Programming", "যোগাশ্রয়ী প্রোগ্রাম"],
  ["math", 2, 3, "Complex Numbers", "জটিল সংখ্যা"],
  ["math", 2, 4, "Polynomials & Polynomial Equations", "বহুপদী ও বহুপদী সমীকরণ"],
  ["math", 2, 5, "Binomial Expansion", "দ্বিপদী বিস্তৃতি"],
  ["math", 2, 6, "Conics", "কনিক"],
  ["math", 2, 7, "Inverse Trigonometric Functions & Equations", "বিপরীত ত্রিকোণমিতিক ফাংশন ও সমীকরণ"],
  ["math", 2, 8, "Statics", "স্থিতিবিদ্যা"],
  ["math", 2, 9, "Motion of Particles in a Plane", "সমতলে বস্তুকণার গতি"],
  ["math", 2, 10, "Measures of Dispersion & Probability", "বিস্তার পরিমাপ ও সম্ভাবনা"],

  // Biology 1st Paper (12)
  ["biology", 1, 1, "Cell & Its Structure", "কোষ ও এর গঠন"],
  ["biology", 1, 2, "Cell Division", "কোষ বিভাজন"],
  ["biology", 1, 3, "Cell Chemistry", "কোষ রসায়ন"],
  ["biology", 1, 4, "Microorganisms", "অণুজীব"],
  ["biology", 1, 5, "Algae & Fungi", "শৈবাল ও ছত্রাক"],
  ["biology", 1, 6, "Bryophyta & Pteridophyta", "ব্রায়োফাইটা ও টেরিডোফাইটা"],
  ["biology", 1, 7, "Gymnosperms & Angiosperms", "নগ্নবীজী ও আবৃতবীজী উদ্ভিদ"],
  ["biology", 1, 8, "Tissue & Tissue System", "টিস্যু ও টিস্যুতন্ত্র"],
  ["biology", 1, 9, "Plant Physiology", "উদ্ভিদ শারীরতত্ত্ব"],
  ["biology", 1, 10, "Plant Reproduction", "উদ্ভিদ প্রজনন"],
  ["biology", 1, 11, "Biotechnology", "জীবপ্রযুক্তি"],
  ["biology", 1, 12, "Environment, Distribution & Conservation", "জীবের পরিবেশ, বিস্তার ও সংরক্ষণ"],

  // Biology 2nd Paper (12)
  ["biology", 2, 1, "Animal Diversity & Classification", "প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস"],
  ["biology", 2, 2, "Introduction to Animals", "প্রাণীর পরিচিতি"],
  ["biology", 2, 3, "Human Physiology: Digestion & Absorption", "মানব শারীরতত্ত্ব: পরিপাক ও শোষণ"],
  ["biology", 2, 4, "Human Physiology: Blood & Circulation", "মানব শারীরতত্ত্ব: রক্ত ও সঞ্চালন"],
  ["biology", 2, 5, "Human Physiology: Breathing & Respiration", "মানব শারীরতত্ত্ব: শ্বাসক্রিয়া ও শ্বসন"],
  ["biology", 2, 6, "Human Physiology: Wastes & Excretion", "মানব শারীরতত্ত্ব: বর্জ্য ও নিষ্কাশন"],
  ["biology", 2, 7, "Human Physiology: Locomotion & Organ Movement", "মানব শারীরতত্ত্ব: চলন ও অঙ্গচালনা"],
  ["biology", 2, 8, "Human Physiology: Coordination & Control", "মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ"],
  ["biology", 2, 9, "Continuity of Human Life", "মানব জীবনের ধারাবাহিকতা"],
  ["biology", 2, 10, "Defense of Human Body", "মানবদেহের প্রতিরক্ষা"],
  ["biology", 2, 11, "Genetics & Evolution", "জিনতত্ত্ব ও বিবর্তন"],
  ["biology", 2, 12, "Animal Behavior", "প্রাণীর আচরণ"],
];

const SUBJECT_PREFIX: Record<CornerSubjectKey, string> = {
  physics: "phy",
  chemistry: "chem",
  math: "math",
  biology: "bio",
};

export const DEFAULT_HSC_CHAPTERS: Omit<CornerChapter, "createdAt">[] =
  CHAPTER_SEEDS.map(([subjectKey, paper, chapterNo, title, titleBn]) => ({
    id: `ch-${SUBJECT_PREFIX[subjectKey]}-${paper}-${String(chapterNo).padStart(2, "0")}`,
    subjectKey,
    paper,
    chapterNo,
    title,
    titleBn,
  }));

export function isValidCornerSubjectKey(v: string): v is CornerSubjectKey {
  return v === "physics" || v === "chemistry" || v === "math" || v === "biology";
}
