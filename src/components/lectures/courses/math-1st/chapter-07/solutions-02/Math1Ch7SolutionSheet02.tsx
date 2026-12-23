"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet02 from "./SolutionSheet02.jsx";
import { SOLUTION_02_SECTIONS } from "./sections.js";

export default function Math1Ch7SolutionSheet02() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট ২"
      sections={SOLUTION_02_SECTIONS}
      renderContent={() => <SolutionSheet02 />}
    />
  );
}
