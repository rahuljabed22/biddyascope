"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture05 from "./Lecture05.jsx";
import { LECTURE_05_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture05() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৫"
      sections={LECTURE_05_SECTIONS}
      renderContent={(isDark) => <Lecture05 isDark={isDark} />}
    />
  );
}
