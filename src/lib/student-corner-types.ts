export type CornerSubjectKey = "physics" | "chemistry" | "math" | "biology";

export type PaperNumber = 1 | 2;

/**
 * Dynamic interactive Next.js lecture modes (no static PDF uploads):
 * - "nextjs": Native React/Next.js interactive animated component from registry
 * - "slides": Dynamic animated interactive slide deck with formulas & quizzes
 * - "code":   Custom interactive HTML/CSS/JS/SVG/Canvas animation sandbox
 */
export type MaterialType = "nextjs" | "slides" | "code";

/**
 * Student Corner content sections:
 * - "lecture":      Interactive animated Lecture Sheets (লেকচার শিট)
 * - "math_problem": Coded Mathematical Problem Sets (ম্যাথমেটিক্যাল প্রবলেম)
 */
export type MaterialCategory = "lecture" | "math_problem";

export interface CornerSubjectMeta {
  key: CornerSubjectKey;
  name: string;
  nameBn: string;
}

export interface CornerChapter {
  id: string;
  subjectKey: CornerSubjectKey;
  paper: PaperNumber;
  chapterNo: number;
  title: string;
  titleBn: string;
  createdAt: string;
}

export interface InteractiveSlideQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InteractiveSlide {
  id: string;
  title: string;
  subtitle?: string;
  concept: string;
  formula?: string;
  bulletPoints: string[];
  callout?: string;
  quiz?: InteractiveSlideQuiz;
}

export interface BuiltinLectureModuleMeta {
  key: string;
  category?: MaterialCategory;
  subjectKey: CornerSubjectKey;
  paper: PaperNumber;
  defaultChapterId: string;
  defaultLectureNo: number;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  animationFeatures: string[];
}

export interface LectureMaterial {
  id: string;
  chapterId: string;
  category: MaterialCategory;
  lectureNo: number;
  title: string;
  description: string;
  materialType: MaterialType;
  componentKey: string;
  slides: InteractiveSlide[];
  customCode: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudentAccount {
  id: string;
  username: string;
  fullName: string;
  phone: string;
  hscBatch: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudentSession {
  studentId: string;
  username: string;
}
