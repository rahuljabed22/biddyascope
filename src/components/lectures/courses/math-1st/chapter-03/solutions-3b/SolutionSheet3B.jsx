"use client";

import React from 'react';
import SolutionSheetView from '../components/SolutionSheetView.jsx';
import { PATTERN_0, PATTERN_1 } from './data/patternsPart1.js';
import { PATTERN_2, PATTERN_3, PATTERN_4 } from './data/patternsPart2.js';
import { FIGURES_3B } from './data/figures3B.js';

const ALL_PATTERNS = [PATTERN_0, PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4];

export default function SolutionSheet3B() {
  return (
    <SolutionSheetView
      kicker="সমাধান শিট (৩B)"
      title="রেখাংশের বিভক্তকরণ, সমত্রিখণ্ডন, ভরকেন্দ্র ও চতুর্থ শীর্ষ — ৩১টি চিত্রসহ সম্পূর্ণ সমাধান"
      subtitle="একটিও গাণিতিক ধাপ বাদ না দিয়ে ৫টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের চিত্রসহ পূর্ণ সমাধান দেওয়া হয়েছে।"
      placeholder="সমস্যা নম্বর (যেমন ১৯) বা বিষয় (যেমন সমত্রিখণ্ডন, ভরকেন্দ্র, রম্বস, বর্গ)..."
      patterns={ALL_PATTERNS}
      figures={FIGURES_3B}
    />
  );
}
