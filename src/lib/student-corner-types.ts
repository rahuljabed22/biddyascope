export type CornerSubjectKey = "physics" | "chemistry" | "math" | "biology";

export type PaperNumber = 1 | 2;

export type MaterialType = "file" | "link" | "note";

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

export interface LectureMaterial {
  id: string;
  chapterId: string;
  lectureNo: number;
  title: string;
  description: string;
  materialType: MaterialType;
  externalUrl: string;
  fileName: string;
  fileMime: string;
  fileSize: number;
  noteContent: string;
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
