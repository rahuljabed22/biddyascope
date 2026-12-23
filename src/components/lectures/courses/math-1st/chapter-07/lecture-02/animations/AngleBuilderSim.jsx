"use client";

import React, { useState } from 'react';

const ITEMS = [
  {
    btn: 'sin 15°',
    s1: 'sin 15° = sin(45° − 30°)',
    s2: '= sin 45° cos 30° − cos 45° sin 30°',
    s3: '= (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1) / (2√2) = (√6 − √2) / 4',
    ans: '(√3 − 1)/(2√2) বা (√6 − √2)/4',
  },
  {
    btn: 'cos 15° (= sin 75°)',
    s1: 'cos 15° = cos(45° − 30°)  [cos চিহ্ন উল্টে দেয়]',
    s2: '= cos 45° cos 30° + sin 45° sin 30°',
    s3: '= (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1) / (2√2) = (√6 + √2) / 4',
    ans: '(√3 + 1)/(2√2) বা (√6 + √2)/4',
  },
  {
    btn: 'tan 15° (= cot 75°)',
    s1: 'tan 15° = tan(45° − 30°)',
    s2: '= (tan 45° − tan 30°) / (1 + tan 45° tan 30°)',
    s3: '= (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) = (√3 − 1)² / (3 − 1) = (4 − 2√3)/2',
    ans: '2 − √3',
  },
  {
    btn: 'tan 75° (= cot 15°)',
    s1: 'tan 75° = tan(45° + 30°)',
    s2: '= (tan 45° + tan 30°) / (1 − tan 45° tan 30°)',
    s3: '= (1 + 1/√3)/(1 − 1/√3) = (√3 + 1)/(√3 − 1) = (√3 + 1)² / (3 − 1) = (4 + 2√3)/2',
    ans: '2 + √3',
  },
  {
    btn: 'sin 105°',
    s1: 'sin 105° = sin(60° + 45°)',
    s2: '= sin 60° cos 45° + cos 60° sin 45°',
    s3: '= (√3/2)(1/√2) + (1/2)(1/√2) = (√3 + 1) / (2√2) = (√6 + √2) / 4',
    ans: '(√6 + √2)/4',
  },
  {
    btn: 'cosec 375°',
    s1: 'cosec 375° = cosec(360° + 15°) = cosec 15° = 1 / sin 15°',
    s2: '= 4 / (√6 − √2)',
    s3: 'লব ও হরকে (√6 + √2) দিয়ে গুণ: 4(√6 + √2) / (6 − 2) = 4(√6 + √2) / 4',
    ans: '√6 + √2',
  },
];

export default function AngleBuilderSim() {
  const [idx, setIdx] = useState(0);
  const cur = ITEMS[idx];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="text-sm font-bold text-[var(--fg)]">অজানা কোণ ভাঙার মেশিন (30°, 45°, 60° ব্যবহার করে)</div>

      <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[var(--card-border)]">
        {ITEMS.map((item, i) => (
          <button
            key={item.btn}
            type="button"
            onClick={() => setIdx(i)}
            className={`min-h-[38px] px-2.5 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
              i === idx
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {item.btn}
          </button>
        ))}
      </div>

      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">ধাপ ১ — পরিচিত আদর্শ কোণে ভাঙা:</div>
          <div className="font-mono font-bold text-[var(--fg)] mt-0.5 break-words">{cur.s1}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">ধাপ ২ — যৌগিক কোণের সূত্র প্রয়োগ:</div>
          <div className="font-mono text-[var(--fg)] mt-0.5 break-words">{cur.s2}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">ধাপ ৩ — মান বসিয়ে করণী নিরসন:</div>
          <div className="font-mono text-[var(--fg)] mt-0.5 break-words">{cur.s3}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)] flex flex-wrap justify-between gap-2">
          <span className="text-[var(--muted)]">চূড়ান্ত নিখুঁত মান:</span>
          <span className="font-mono font-bold text-sm text-[var(--success)]">{cur.ans}</span>
        </div>
      </div>
    </div>
  );
}
