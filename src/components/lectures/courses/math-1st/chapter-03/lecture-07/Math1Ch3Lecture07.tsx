"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture07 from "./Lecture07.jsx";
import { LECTURE_07_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture07() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৭"
      sections={LECTURE_07_SECTIONS}
      renderContent={(isDark) => <Lecture07 isDark={isDark} />}
    />
  );
}
