"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3E from "./SolutionSheet3E.jsx";
import { SOLUTION_3E_SECTIONS } from "./sections.js";

export default function Math1Ch3SolutionSheet3E() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩E)"
      sections={SOLUTION_3E_SECTIONS}
      renderContent={() => <SolutionSheet3E />}
    />
  );
}
