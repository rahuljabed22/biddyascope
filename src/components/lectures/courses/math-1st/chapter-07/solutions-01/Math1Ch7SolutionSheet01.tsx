"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet01 from "./SolutionSheet01.jsx";
import { SOLUTION_01_SECTIONS } from "./sections.js";

export default function Math1Ch7SolutionSheet01() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট ১"
      sections={SOLUTION_01_SECTIONS}
      renderContent={() => <SolutionSheet01 />}
    />
  );
}
