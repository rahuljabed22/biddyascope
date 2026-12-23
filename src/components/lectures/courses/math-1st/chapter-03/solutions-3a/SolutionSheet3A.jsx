"use client";

import React from 'react';
import SolutionSheetView from '../components/SolutionSheetView.jsx';
import { PATTERN_0, PATTERN_1, PATTERN_2 } from './data/patternsPart1.js';
import { PATTERN_3, PATTERN_4 } from './data/patternsPart2.js';
import { FIGURES_3A } from './data/figures3A.js';

const ALL_PATTERNS = [PATTERN_0, PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4];

export default function SolutionSheet3A() {
  return (
    <SolutionSheetView
      kicker="সমাধান শিট (৩A)"
      title="স্থানাঙ্ক রূপান্তর (কার্তেসীয় ↔ পোলার) ও দুই বিন্দুর দূরত্ব — ৪৬টি চিত্রসহ সম্পূর্ণ সমাধান"
      subtitle="একটিও গাণিতিক ধাপ, চতুর্ভাগ যাচাই বা বর্গমূল বাদ না দিয়ে ৫টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের চিত্রসহ পূর্ণ সমাধান দেওয়া হয়েছে।"
      placeholder="সমস্যা নম্বর (যেমন ২৬) বা বিষয় (যেমন পোলার, জ্যা, রম্বস, সমবাহু)..."
      patterns={ALL_PATTERNS}
      figures={FIGURES_3A}
    />
  );
}
