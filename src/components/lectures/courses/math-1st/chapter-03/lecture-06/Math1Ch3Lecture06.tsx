"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture06 from "./Lecture06.jsx";
import { LECTURE_06_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture06() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৬"
      sections={LECTURE_06_SECTIONS}
      renderContent={(isDark) => <Lecture06 isDark={isDark} />}
    />
  );
}
