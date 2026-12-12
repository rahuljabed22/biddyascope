"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture02 from "./Lecture02.jsx";
import { LECTURE_02_SECTIONS } from "./sections.js";

export default function Chem1Ch2Lecture02() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ২"
      sections={LECTURE_02_SECTIONS}
      renderContent={(isDark) => <Lecture02 isDark={isDark} />}
    />
  );
}
