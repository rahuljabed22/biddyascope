"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import Lecture08 from "./Lecture08.jsx";
import { LECTURE_08_SECTIONS } from "./sections.js";

export default function Math1Ch3Lecture08() {
  return (
    <CourseLectureLayout
      lectureNumber="লেকচার ৮"
      sections={LECTURE_08_SECTIONS}
      renderContent={(isDark) => <Lecture08 isDark={isDark} />}
    />
  );
}
