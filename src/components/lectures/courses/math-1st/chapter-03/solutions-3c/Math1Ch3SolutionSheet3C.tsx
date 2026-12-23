"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3C from "./SolutionSheet3C.jsx";
import { SOLUTION_3C_SECTIONS } from "./sections.js";

const SECTIONS = SOLUTION_3C_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3SolutionSheet3C() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩C)"
      sections={SECTIONS}
      renderContent={() => <SolutionSheet3C />}
    />
  );
}
