"use client";

import React, { useState } from 'react';

const STEPS = [
  {
    title: 'ধাপ ১: দরজা বন্ধ — দুই ঘর আলাদা',
    desc: 'বাম ঘরে A গ্যাস (2 L, 6 atm) আর ডান ঘরে B গ্যাস (1 L, 3 atm)। অনেকে ভুল করে ভাবে দরজা খুললেই মোট চাপ 6 + 3 = 9 atm হবে!',
    formula: 'দরজা বন্ধ: P₁ = 6 atm (V₁ = 2 L)  |  P₂ = 3 atm (V₂ = 1 L)',
    showA: '6 atm',
    showB: '3 atm',
    open: false,
    highlight: 'closed',
  },
  {
    title: 'ধাপ ২: দরজা খোলার পর শুধু A-এর হিসাব (বয়েলের সূত্র)',
    desc: 'দরজা খুলতেই গ্যাস A পুরো 2 + 1 = 3 L জায়গা পেল! জায়গা বড় হওয়ায় বয়েলের সূত্রে A-এর চাপ কমে যাবে।',
    formula: 'P_A = (P₁ × V₁) / (V₁ + V₂) = (6 × 2) / (2 + 1) = 12 / 3 = 4 atm',
    showA: '4 atm (নতুন)',
    showB: '—',
    open: true,
    highlight: 'A',
  },
  {
    title: 'ধাপ ৩: দরজা খোলার পর শুধু B-এর হিসাব (বয়েলের সূত্র)',
    desc: 'একইভাবে গ্যাস B আগে ছিল মাত্র 1 L ঘরে; এখন সে পেল 3 L (৩ গুণ বড় জায়গা!)। তাই তার চাপ কমে ৩ ভাগের ১ ভাগ হয়ে যাবে।',
    formula: 'P_B = (P₂ × V₂) / (V₁ + V₂) = (3 × 1) / (2 + 1) = 3 / 3 = 1 atm',
    showA: '—',
    showB: '1 atm (নতুন)',
    open: true,
    highlight: 'B',
  },
  {
    title: 'ধাপ ৪: এবার ডাল্টনের সূত্রে দুজনের কমে যাওয়া চাপ যোগ করো!',
    desc: 'দরজা খোলার পর A দিচ্ছে 4 atm আর B দিচ্ছে 1 atm। তাই মিশ্রণের মোট চাপ হবে 4 + 1 = 5 atm (মোটেই 6 + 3 = 9 atm নয়!)।',
    formula: 'Pₘ = P_A + P_B = 4 + 1 = 5 atm  ⇔  Pₘ(V₁+V₂) = P₁V₁ + P₂V₂',
    showA: '4 atm',
    showB: '1 atm',
    open: true,
    highlight: 'both',
  },
];

export default function StopcockStepperSim() {
  const [stepIdx, setStepIdx] = useState(0);
  const s = STEPS[stepIdx];

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">৪-ধাপে স্টপ-কক অন্তর্দৃষ্টি: কেন Pₘ ≠ P₁ + P₂?</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] disabled:opacity-40 cursor-pointer"
          >
            ← আগের ধাপ
          </button>
          <button
            type="button"
            disabled={stepIdx === STEPS.length - 1}
            onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
            className="min-h-[38px] px-3 rounded-lg text-xs font-bold bg-[var(--primary)] text-white disabled:opacity-40 cursor-pointer"
          >
            পরের ধাপ →
          </button>
        </div>
      </div>

      {/* Visual Two-Room Representation */}
      <svg viewBox="0 0 600 124" className="w-full h-auto block" role="img" aria-label="দুই ঘরের দরজা খোলার উপমা">
        {/* Room A (2 L — wider) */}
        <rect
          x="16"
          y="16"
          width="330"
          height="84"
          rx="10"
          fill="#0ea5e9"
          fillOpacity={s.highlight === 'A' || s.highlight === 'both' || s.highlight === 'closed' ? 0.16 : 0.05}
          stroke="#0284c7"
          strokeWidth="2"
        />
        <text x="180" y="48" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0284c7">
          বাম ঘর (V₁ = 2 L) — গ্যাস A
        </text>
        <text x="180" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--fg)">
          চাপ: {s.showA}
        </text>

        {/* Room B (1 L — narrower) */}
        <rect
          x="390"
          y="16"
          width="194"
          height="84"
          rx="10"
          fill="#10b981"
          fillOpacity={s.highlight === 'B' || s.highlight === 'both' || s.highlight === 'closed' ? 0.16 : 0.05}
          stroke="#059669"
          strokeWidth="2"
        />
        <text x="487" y="48" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#059669">
          ডান ঘর (V₂ = 1 L) — B
        </text>
        <text x="487" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--fg)">
          চাপ: {s.showB}
        </text>

        {/* Connecting Door / Stop-cock */}
        <rect x="346" y="48" width="44" height="20" fill="var(--surface)" stroke="var(--fg)" strokeOpacity="0.6" strokeWidth="1.8" />
        <circle cx="368" cy="58" r="10" fill={s.open ? '#059669' : '#dc2626'} />
        <line
          x1={s.open ? 362 : 368}
          y1={s.open ? 58 : 52}
          x2={s.open ? 374 : 368}
          y2={s.open ? 58 : 64}
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        <text x="368" y="116" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={s.open ? '#059669' : '#dc2626'}>
          {s.open ? 'দরজা খোলা (মোট V = 3 L)' : 'দরজা বন্ধ'}
        </text>
      </svg>

      <div className="space-y-1.5 pt-1">
        <div className="text-sm font-bold text-[var(--primary)]">{s.title}</div>
        <p className="text-xs sm:text-sm text-[var(--fg)] m-0">{s.desc}</p>
        <div className="text-xs font-mono font-bold text-[var(--fg)] pt-1 border-t border-dashed border-[var(--card-border)]">
          {s.formula}
        </div>
      </div>

      {/* Step dots */}
      <div className="flex gap-1.5 pt-0.5">
        {STEPS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStepIdx(i)}
            className={`min-h-[38px] flex-1 rounded-lg text-xs font-bold border cursor-pointer ${
              i === stepIdx
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--card-border)]'
            }`}
          >
            ধাপ {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
