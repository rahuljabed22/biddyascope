"use client";

import React from 'react';
import SolutionSheetView from '../components/SolutionSheetView.jsx';
import { PATTERN_0, PATTERN_1, PATTERN_2 } from './data/patternsAll.js';
import { FIGURES_3D } from './data/figures3D.js';

const ALL_PATTERNS = [PATTERN_0, PATTERN_1, PATTERN_2];

export default function SolutionSheet3D() {
  return (
    <SolutionSheetView
      kicker="সমাধান শিট (৩D)"
      title="সঞ্চারপথ (Locus) ও পরামিতিক সঞ্চারপথ — ২০টি চিত্রসহ সম্পূর্ণ সমাধান"
      subtitle="একটিও গাণিতিক ধাপ বাদ না দিয়ে ৩টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের চিত্রসহ পূর্ণ সমাধান দেওয়া হয়েছে।"
      placeholder="সমস্যা নম্বর (যেমন ১১) বা বিষয় (যেমন বৃত্ত, পরাবৃত্ত, অধিবৃত্ত, পরামিতি)..."
      patterns={ALL_PATTERNS}
      figures={FIGURES_3D}
    />
  );
}
