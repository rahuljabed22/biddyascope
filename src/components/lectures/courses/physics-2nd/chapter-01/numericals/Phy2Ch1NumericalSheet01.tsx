"use client";

import React from "react";
import CourseLectureLayout from "../../../../shared/CourseLectureLayout";
import NumericalSheet from "./NumericalSheet.jsx";
import { NUMERICAL_SECTIONS } from "./sections.js";

export default function Phy2Ch1NumericalSheet01() {
  return (
    <CourseLectureLayout
      lectureNumber="নিউমেরিকাল শিট"
      sections={NUMERICAL_SECTIONS}
      renderContent={() => <NumericalSheet />}
    />
  );
}
