"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture04 from "./Lecture04.jsx";
import { LECTURE_04_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture04() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৪"
      sections={LECTURE_04_SECTIONS}
      renderContent={(isDark) => <Lecture04 isDark={isDark} />}
    />
  );
}
