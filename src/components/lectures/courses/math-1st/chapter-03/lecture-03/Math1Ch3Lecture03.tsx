"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture03 from "./Lecture03.jsx";
import { LECTURE_03_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture03() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৩"
      sections={LECTURE_03_SECTIONS}
      renderContent={(isDark) => <Lecture03 isDark={isDark} />}
    />
  );
}
