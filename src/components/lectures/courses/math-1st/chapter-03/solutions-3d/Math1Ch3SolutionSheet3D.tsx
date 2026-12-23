"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3D from "./SolutionSheet3D.jsx";
import { SOLUTION_3D_SECTIONS } from "./sections.js";

const SECTIONS = SOLUTION_3D_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3SolutionSheet3D() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩D)"
      sections={SECTIONS}
      renderContent={() => <SolutionSheet3D />}
    />
  );
}
