"use client";

import React, { useState } from 'react';

const SYSTEMS = {
  latm: {
    tab: 'L·atm একক',
    name: 'লিটার-অ্যাটমস্ফিয়ার (L·atm) — রসায়নের অঙ্কে সবচেয়ে বেশি ব্যবহৃত',
    R: '0.082058 ≈ 0.0821 L·atm·mol⁻¹·K⁻¹',
    derive: 'R = (1 atm × 22.414 L) ÷ (1 mol × 273.15 K)',
    P: 'atm',
    V: 'L (বা dm³)',
    M: 'g mol⁻¹ (ভর g-এ)',
    k: '1.363 × 10⁻²⁵ L·atm·K⁻¹·molecule⁻¹',
    tip: 'চাপ atm-এ ও আয়তন লিটারে থাকলে সরাসরি R = 0.0821 বসাবে।',
  },
  si: {
    tab: 'SI (জুল) একক',
    name: 'SI বা জুল (Joule) একক — পদার্থবিজ্ঞান, শক্তি ও RMS বেগের অঙ্কে বাধ্যতামূলক',
    R: '8.314 J·mol⁻¹·K⁻¹',
    derive: 'R = (101325 N·m⁻² × 22.414×10⁻³ m³) ÷ (1 mol × 273.15 K)',
    P: 'Pa (বা N m⁻²)',
    V: 'm³ (ঘনমিটার)',
    M: 'kg mol⁻¹ (ভর kg-এ)',
    k: '1.381 × 10⁻²³ J·K⁻¹·molecule⁻¹',
    tip: 'R = 8.314 বসালে চাপ অবশ্যই Pa-এ, আয়তন m³-এ এবং আণবিক ভর kg-এ নিতে হবে (যেমন O₂ = 32×10⁻³ kg)।',
  },
  cgs: {
    tab: 'CGS (আর্গ)',
    name: 'CGS বা আর্গ (erg) একক',
    R: '8.314 × 10⁷ erg·mol⁻¹·K⁻¹ (≈ 8.32 × 10⁷)',
    derive: 'R = (76 × 13.6 × 981 dyne·cm⁻² × 22414 cm³) ÷ (1 mol × 273.15 K)',
    P: 'dyne·cm⁻²',
    V: 'cm³ (বা mL)',
    M: 'g mol⁻¹ (ভর g-এ)',
    k: '1.381 × 10⁻¹⁶ erg·K⁻¹·molecule⁻¹',
    tip: 'মনে রাখো: 1 J = 10⁷ erg এবং 1 dyne·cm = 1 erg।',
  },
  cal: {
    tab: 'ক্যালরি',
    name: 'ক্যালরি (Calorie) একক — খাদ্যবস্তুর Food Value ও তাপরসায়নে ব্যবহৃত',
    R: '1.987 cal·mol⁻¹·K⁻¹ (≈ 2 cal)',
    derive: 'R = 8.314 J·mol⁻¹·K⁻¹ ÷ 4.184 J/cal',
    P: 'তাপশক্তি (cal)',
    V: '—',
    M: 'mol⁻¹',
    k: '3.30 × 10⁻²⁴ cal·K⁻¹·molecule⁻¹',
    tip: 'যেহেতু 1 cal = 4.184 J, তাই SI মান 8.314-কে 4.184 দিয়ে ভাগ করলেই 1.987 আসে।',
  },
  fps: {
    tab: 'FPS / ইঞ্জিনিয়ারিং',
    name: 'FPS বা ইঞ্জিনিয়ারিং একক — ফুট-পাউন্ড পদ্ধতিতে যান্ত্রিক চাপে',
    R: '2783.63 ft·lb·mol⁻¹·K⁻¹',
    derive: 'R = (14.7 × 144 lb·ft⁻² × 359 ft³) ÷ (1 lb-mol × 273 K)',
    P: 'lb·ft⁻² (বা psi)',
    V: 'ft³ (ঘনফুট)',
    M: 'lb-mol⁻¹',
    k: '—',
    tip: 'ফুট-পাউন্ড ইঞ্জিনিয়ারিং পদ্ধতিতে যান্ত্রিক চাপ ও কাজ পরিমাপে এটি ব্যবহৃত হয়।',
  },
};

export default function GasConstantUnitMatcher() {
  const [cur, setCur] = useState('latm');
  const s = SYSTEMS[cur];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {Object.entries(SYSTEMS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => setCur(key)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer transition ${
              cur === key
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-3 text-xs sm:text-sm">
        <div className="font-bold text-[var(--fg)]">{s.name}</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-[var(--card-border)] bg-[var(--surface)] px-3 py-2">
            <div className="text-xs text-[var(--muted)]">মোলার গ্যাস ধ্রুবক (R)</div>
            <div className="font-mono font-bold text-sm text-[var(--primary)] mt-0.5">{s.R}</div>
            <div className="font-mono text-[11px] text-[var(--muted)] mt-1">{s.derive}</div>
          </div>
          <div className="rounded-lg border border-[var(--card-border)] bg-[var(--surface)] px-3 py-2">
            <div className="text-xs text-[var(--muted)]">বোল্টজম্যান ধ্রুবক (k = R / Nₐ)</div>
            <div className="font-mono font-bold text-sm text-[var(--fg)] mt-0.5">{s.k}</div>
            <div className="text-[11px] text-[var(--muted)] mt-1">প্রতি ১টি গ্যাস অণুর গ্যাস ধ্রুবক</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
          <div className="rounded-lg border border-[var(--card-border)] px-2.5 py-1.5">
            <span className="text-[var(--muted)] font-sans">চাপ P: </span>
            <strong>{s.P}</strong>
          </div>
          <div className="rounded-lg border border-[var(--card-border)] px-2.5 py-1.5">
            <span className="text-[var(--muted)] font-sans">আয়তন V: </span>
            <strong>{s.V}</strong>
          </div>
          <div className="rounded-lg border border-[var(--card-border)] px-2.5 py-1.5">
            <span className="text-[var(--muted)] font-sans">ভর / M: </span>
            <strong>{s.M}</strong>
          </div>
        </div>

        <div className="text-xs text-[var(--muted)] pt-2 border-t border-[var(--card-border)] leading-relaxed">
          <strong className="text-[var(--fg)]">সতর্কতা:</strong> {s.tip}
        </div>
      </div>
    </div>
  );
}
