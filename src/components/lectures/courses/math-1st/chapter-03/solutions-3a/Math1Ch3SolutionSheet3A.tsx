"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3A from "./SolutionSheet3A.jsx";
import { SOLUTION_3A_SECTIONS } from "./sections.js";

const SECTIONS = SOLUTION_3A_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3SolutionSheet3A() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩A)"
      sections={SECTIONS}
      renderContent={() => <SolutionSheet3A />}
    />
  );
}
