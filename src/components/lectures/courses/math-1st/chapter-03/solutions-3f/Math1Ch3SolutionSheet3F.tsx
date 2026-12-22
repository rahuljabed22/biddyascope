"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3F from "./SolutionSheet3F.jsx";
import { SOLUTION_3F_SECTIONS } from "./sections.js";

export default function Math1Ch3SolutionSheet3F() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩F)"
      sections={SOLUTION_3F_SECTIONS}
      renderContent={() => <SolutionSheet3F />}
    />
  );
}
