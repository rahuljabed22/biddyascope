"use client";

import React, { useState } from 'react';

const SUBS = {
  H2O: { label: 'H₂O (18)', M: 18, atoms: 3, isGas: false, note: 'প্রতি অণুতে ৩টি পরমাণু (২টি H + ১টি O)' },
  O2: { label: 'O₂ (32)', M: 32, atoms: 2, isGas: true, note: 'দ্বিপরমাণুক: পরমাণু = ২ × অণু' },
  CO2: { label: 'CO₂ (44)', M: 44, atoms: 3, isGas: true, note: 'ত্রিপরমাণুক: পরমাণু = ৩ × অণু' },
  CH4: { label: 'CH₄ (16)', M: 16, atoms: 5, isGas: true, note: 'পঞ্চপরমাণুক: পরমাণু = ৫ × অণু' },
  NH3: { label: 'NH₃ (17)', M: 17, atoms: 4, isGas: true, note: 'চতুর্পরমাণুক: পরমাণু = ৪ × অণু' },
  C: { label: 'C (12)', M: 12, atoms: 1, isGas: false, note: 'একপরমাণুক কঠিন (গ্রাফাইট কার্বন)' },
};

function fmtSci(x) {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(x));
  const m = (x / 10 ** e).toFixed(3);
  return `${m} × 10^${e}`;
}

export default function MoleBridgeCalculator() {
  const [cur, setCur] = useState('H2O');
  const [w, setW] = useState(18);

  const s = SUBS[cur];
  const n = w / s.M;
  const mols = n * 6.022e23;
  const atms = mols * s.atoms;
  const vStp = n * 22.414;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {Object.entries(SUBS).map(([k, item]) => (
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

      <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <span>পদার্থের ভর (w):</span>
        <input
          type="range"
          min={1}
          max={100}
          step={1}
          value={w}
          onChange={(e) => setW(parseInt(e.target.value, 10))}
          className="flex-1 min-w-[160px] accent-[var(--primary)] touch-none"
        />
        <span className="font-mono font-semibold text-[var(--fg)]">{w} g</span>
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="text-[var(--muted)] font-sans">মোল সংখ্যা (n = w/M)</div>
          <div className="font-bold text-sm text-[var(--primary)] mt-0.5">{n.toFixed(3)} mol</div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="text-[var(--muted)] font-sans">STP আয়তন</div>
          <div className="font-bold text-sm text-[var(--fg)] mt-0.5">
            {s.isGas ? `${vStp.toFixed(2)} L` : 'তরল / কঠিন'}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="text-[var(--muted)] font-sans">অণু (n × Nₐ)</div>
          <div className="font-bold text-sm text-[#10b981] mt-0.5">{fmtSci(mols)}</div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="text-[var(--muted)] font-sans">মোট পরমাণু</div>
          <div className="font-bold text-sm text-[#f59e0b] mt-0.5">{fmtSci(atms)}</div>
        </div>
      </div>

      <div className="text-xs text-[var(--muted)]">{s.note}</div>
    </div>
  );
}
