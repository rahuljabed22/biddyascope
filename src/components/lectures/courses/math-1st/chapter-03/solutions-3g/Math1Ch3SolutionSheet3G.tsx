"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import SolutionSheet3G from "./SolutionSheet3G.jsx";
import { SOL3G_SECTIONS } from "./sections.js";

const SECTIONS = SOL3G_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export default function Math1Ch3SolutionSheet3G() {
  return (
    <CourseLectureLayout
      lectureNumber="সমাধান শিট (৩G)"
      sections={SECTIONS}
      renderContent={() => <SolutionSheet3G />}
    />
  );
}
