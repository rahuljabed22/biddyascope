"use client";

import React, { useState } from 'react';

const TYPES = {
  direct: {
    tab: 'সরাসরি ও বৃদ্ধি/হ্রাস',
    title: 'ধরন ১: সরাসরি চাপ-আয়তন ও ভগ্নাংশ বৃদ্ধি/হ্রাস',
    formula: 'P₁V₁ = P₂V₂  |  চাপের পরিবর্তন ΔP = P₂ − P₁',
    trap: '"⅓ অংশ হ্রাস" মানে নতুন আয়তন V₂ = V − V/3 = ⅔V (কখনোই V/3 নয়!) এবং "চাপের পরিবর্তন" মানে ΔP = P₂ − P₁।',
    bars: [
      { label: 'অবস্থা ১ (760 mmHg)', pct: 100, val: 'আয়তন = V', color: '#3b82f6' },
      { label: 'অবস্থা ২ (1140 mmHg)', pct: 66.7, val: 'আয়তন = ⅔V (ΔP = +380 mmHg)', color: '#f59e0b' },
    ],
  },
  marble: {
    tab: 'মার্বেল ও গ্যাস',
    title: 'ধরন ২: অসংকোচনশীল মার্বেল মিশ্রিত গ্যাস',
    formula: 'P₁(V_মোট১ − x) = P₂(V_মোট২ − x)',
    trap: 'কঠিন মার্বেলের আয়তন (x = 60 cm³) চাপে কমে না—কেবল বিশুদ্ধ গ্যাস অংশটাই 90 cm³ থেকে কমে 60 cm³ হয়।',
    bars: [
      { label: '1000 kPa (মোট 150 cm³)', pct: 100, val: 'মার্বেল 60 + গ্যাস 90 cm³', color: '#3b82f6' },
      { label: '1500 kPa (মোট 120 cm³)', pct: 80, val: 'মার্বেল 60 + গ্যাস 60 cm³', color: '#10b981' },
    ],
  },
  cyl: {
    tab: 'সিলিন্ডার → বেলুন',
    title: 'ধরন ৩: সিলিন্ডার থেকে নির্গত গ্যাস ও বাস্তব বেলুন ভর্তি',
    formula: 'নির্গত = V_মোট − V_সিলিন্ডার  |  n = (P₁ − P₂)V₁ / (P₂V_b)',
    trap: 'দুই পাশের চাপ সমান হলেই গ্যাস বের হওয়া থেমে যায়—তাই সিলিন্ডারের নিজস্ব 50 L গ্যাস ভেতরেই থেকে যায়!',
    bars: [
      { label: 'সিলিন্ডারে অবশিষ্ট (2 atm)', pct: 20, val: '50 L (সিলিন্ডারে থাকে)', color: '#f59e0b' },
      { label: 'বেলুনে ব্যবহারযোগ্য (2 atm)', pct: 80, val: '200 L → 200 ÷ 2 = 100টি বেলুন', color: '#10b981' },
    ],
  },
  balloon: {
    tab: 'বেলুন ফাটার উচ্চতা',
    title: 'ধরন ৪: আকাশে উড়ন্ত বেলুন ফাটার উচ্চতা (৪ ধাপ)',
    formula: 'V₂ = (7/5)V₁ → P₂ = P₁V₁/V₂ → ΔP = P₁ − P₂ → H = ΔP / (চাপ হ্রাসের হার)',
    trap: 'চাপ হ্রাস ΔP = 0.5 atm-কে 760 দিয়ে গুণ করে 380 mmHg-তে নিয়ে 0.5 mmHg/m দিয়ে ভাগ করলে H = 760 m!',
    bars: [
      { label: 'ভূপৃষ্ঠ (1.75 atm)', pct: 71.4, val: 'V₁ = 2.5 m³ (সর্বোচ্চের 5/7)', color: '#3b82f6' },
      { label: '760 m উচ্চতা (1.25 atm)', pct: 100, val: 'V₂ = 3.5 m³ → ফাটার সীমা!', color: '#ef4444' },
    ],
  },
  density: {
    tab: 'ঘনত্ব ও চাপ',
    title: 'ধরন ৫: স্থির তাপমাত্রায় ঘনত্ব ও চাপ (P ∝ d)',
    formula: 'P₁ / d₁ = P₂ / d₂  ⇒  d₂ = d₁ × (P₂ / P₁)',
    trap: 'একটি চাপ atm-এ ও অন্যটি mm(Hg)-এ থাকলে আগে দুটোকে একই এককে (1 atm = 760 mmHg) রূপান্তর করবে!',
    bars: [
      { label: '1.01 atm (767.6 mmHg)', pct: 98.4, val: 'd₁ = 2.50 g/L', color: '#3b82f6' },
      { label: '780 mmHg', pct: 100, val: 'd₂ = 2.54 g/L', color: '#10b981' },
    ],
  },
};

export default function BoyleProblemPatternsWidget() {
  const [cur, setCur] = useState('direct');
  const item = TYPES[cur];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {Object.entries(TYPES).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => setCur(k)}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              cur === k
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {v.tab}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-2.5 text-xs sm:text-sm">
        <div className="font-bold text-[var(--fg)]">{item.title}</div>
        <div className="font-mono text-xs sm:text-sm font-semibold text-[var(--primary)]">{item.formula}</div>

        <div className="space-y-2 pt-1">
          {item.bars.map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex flex-wrap justify-between gap-1 text-xs">
                <span className="text-[var(--muted)]">{b.label}</span>
                <span className="font-mono font-semibold text-[var(--fg)]">{b.val}</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[var(--card-border)] overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${b.pct}%`, background: b.color }} />
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-[var(--muted)] pt-2 border-t border-[var(--card-border)] leading-relaxed">
          <strong className="text-[var(--fg)]">সতর্কতা:</strong> {item.trap}
        </div>
      </div>
    </div>
  );
}
