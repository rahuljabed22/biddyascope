"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3B from "./SolutionSheet3B.jsx";
import { SOLUTION_3B_SECTIONS } from "./sections.js";

const SECTIONS = SOLUTION_3B_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3SolutionSheet3B() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩B)"
      sections={SECTIONS}
      renderContent={() => <SolutionSheet3B />}
    />
  );
}
