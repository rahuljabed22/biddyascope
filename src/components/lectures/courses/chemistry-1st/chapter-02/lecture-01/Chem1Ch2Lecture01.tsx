"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture01 from "./Lecture01.jsx";
import { LECTURE_01_SECTIONS } from "./sections.js";

export default function Chem1Ch2Lecture01() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ১"
      sections={LECTURE_01_SECTIONS}
      renderContent={(isDark) => <Lecture01 isDark={isDark} />}
    />
  );
}
