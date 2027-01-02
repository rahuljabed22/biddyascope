"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture09 from "./Lecture09.jsx";
import { LECTURE_09_SECTIONS } from "./sections.js";

const SECTIONS = LECTURE_09_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3Lecture09() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৯"
      sections={SECTIONS}
      renderContent={(isDark) => <Lecture09 isDark={isDark} />}
    />
  );
}
