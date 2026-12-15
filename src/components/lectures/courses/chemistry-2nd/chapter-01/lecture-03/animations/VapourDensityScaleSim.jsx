"use client";

import React, { useState } from 'react';

const GASES = {
  He: { label: 'He (M=4)', name: 'হিলিয়াম (He)', M: 4, color: '#06b6d4' },
  CH4: { label: 'CH₄ (M=16)', name: 'মিথেন (CH₄)', M: 16, color: '#10b981' },
  N2: { label: 'N₂ (M=28)', name: 'নাইট্রোজেন (N₂)', M: 28, color: '#3b82f6' },
  D15: { label: 'D=15 গ্যাস (M=30)', name: 'D=15 গ্যাস (যেমন C₂H₆ / NO)', M: 30, color: '#8b5cf6' },
  O2: { label: 'O₂ (M=32)', name: 'অক্সিজেন (O₂)', M: 32, color: '#f59e0b' },
  CO2: { label: 'CO₂ (M=44)', name: 'কার্বন ডাই-অক্সাইড (CO₂)', M: 44, color: '#ef4444' },
};

export default function VapourDensityScaleSim() {
  const [cur, setCur] = useState('D15');
  const g = GASES[cur];
  const D = g.M / 2;
  const floats = D < 14.4;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {Object.entries(GASES).map(([k, item]) => (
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
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-3 text-xs sm:text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center text-center">
          <div className="sm:col-span-5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] p-3 space-y-1">
            <div className="text-xs text-[var(--muted)]">বাম পাল্লা (সমান আয়তনের H₂ বেলুন)</div>
            <div className="font-mono font-bold text-base text-[#3b82f6]">{D}টি H₂ বেলুন</div>
            <div className="font-mono text-xs text-[var(--muted)]">প্রতিটি H₂ = 2 ⇒ মোট = {D} × 2 = {g.M}</div>
          </div>

          <div className="sm:col-span-1 font-bold text-lg text-[var(--fg)]">=</div>

          <div
            className="sm:col-span-5 rounded-lg border-2 bg-[var(--surface)] p-3 space-y-1"
            style={{ borderColor: g.color }}
          >
            <div className="text-xs text-[var(--muted)]">ডান পাল্লা (সমান আয়তনের ১টি বেলুন)</div>
            <div className="font-bold text-base" style={{ color: g.color }}>
              ১টি {g.name} বেলুন
            </div>
            <div className="font-mono text-xs text-[var(--fg)]">
              D = <strong>{D}</strong> · M = 2D = <strong>{g.M} g mol⁻¹</strong>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--card-border)] text-xs">
          <span className="text-[var(--muted)]">
            বাতাসের গড় বাষ্পঘনত্ব <strong className="font-mono text-[var(--fg)]">D_air ≈ 14.4</strong>
          </span>
          <span className={`font-semibold ${floats ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
            {floats
              ? `D = ${D} < 14.4 ⇒ বাতাসের চেয়ে হালকা (ওপরে ভাসবে!)`
              : `D = ${D} > 14.4 ⇒ বাতাসের চেয়ে ভারী (নিচে জমবে!)`}
          </span>
        </div>
      </div>
    </div>
  );
}
