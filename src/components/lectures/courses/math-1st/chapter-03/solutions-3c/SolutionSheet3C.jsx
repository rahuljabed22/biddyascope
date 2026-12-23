"use client";

import React from 'react';
import SolutionSheetView from '../components/SolutionSheetView.jsx';
import { PATTERN_0, PATTERN_1 } from './data/patternsPart1.js';
import { PATTERN_2, PATTERN_3, PATTERN_4 } from './data/patternsPart2.js';
import { FIGURES_3C } from './data/figures3C.js';

const ALL_PATTERNS = [PATTERN_0, PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4];

export default function SolutionSheet3C() {
  return (
    <SolutionSheetView
      kicker="সমাধান শিট (৩C)"
      title="ত্রিভুজ ও চতুর্ভুজের ক্ষেত্রফল, লম্ব-উচ্চতা এবং সমরেখতা — ২৫টি চিত্রসহ সম্পূর্ণ সমাধান"
      subtitle="একটিও গাণিতিক ধাপ বাদ না দিয়ে ৫টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের চিত্রসহ পূর্ণ সমাধান দেওয়া হয়েছে।"
      placeholder="সমস্যা নম্বর (যেমন ২৩) বা বিষয় (যেমন ক্ষেত্রফল, সমরেখ, মধ্যমা, চতুর্ভুজ)..."
      patterns={ALL_PATTERNS}
      figures={FIGURES_3C}
    />
  );
}
