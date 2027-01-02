"use client";

import React from 'react';
import SolutionSheetView from '../components/SolutionSheetView.jsx';
import { PATTERN_1, PATTERN_2, PATTERN_3 } from './data/patternsPart1.js';
import { PATTERN_4, PATTERN_5 } from './data/patternsPart2.js';
import { PATTERN_6, PATTERN_7 } from './data/patternsPart3.js';
import { FIGURES_3G_PART1 } from './data/figures3GPart1.js';
import { FIGURES_3G_PART2 } from './data/figures3GPart2.js';

const ALL_PATTERNS = [PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4, PATTERN_5, PATTERN_6, PATTERN_7];
const FIGURES_3G = { ...FIGURES_3G_PART1, ...FIGURES_3G_PART2 };

export default function SolutionSheet3G() {
  return (
    <SolutionSheetView
      kicker="সমাধান শিট (৩G)"
      title="পার্শ্ব, লম্ব দূরত্ব, সমান্তরাল দূরত্ব, কোণের সমদ্বিখণ্ডক ও ত্রিভুজের কেন্দ্র — ৫৭টি চিত্রসহ সম্পূর্ণ সমাধান"
      subtitle="একটিও গাণিতিক ধাপ, ল.সা.গু, চিহ্ন যাচাই বা সমীকরণ বাদ না দিয়ে ৭টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের নিজস্ব চিত্রসহ পূর্ণ সমাধান দেওয়া হয়েছে।"
      placeholder="সমস্যা নম্বর (যেমন ৩১) বা বিষয় (যেমন সমদ্বিখণ্ডক, অন্তঃকেন্দ্র, লম্বকেন্দ্র, প্রতিবিম্ব)..."
      patterns={ALL_PATTERNS}
      figures={FIGURES_3G}
    />
  );
}
