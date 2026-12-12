"use client";

import React, { useState } from 'react';

export default function AvgAtomicMassSim() {
  const [p35, setP35] = useState(75);
  const p37 = 100 - p35;
  const avg = (35 * p35 + 37 * p37) / 100;
  const fulcrumX = 46 + ((avg - 35) / 2) * 328;
  const r35 = 11 + p35 * 0.13;
  const r37 = 11 + p37 * 0.13;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">গড় আপেক্ষিক পারমাণবিক ভর দাঁড়িপাল্লা (Cl আইসোটোপ)</span>
        <button
          type="button"
          onClick={() => setP35(75)}
          className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
        >
          প্রকৃতির মান (75% : 25%)
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2.5 flex-1 min-w-[200px]">
          <span className="text-[var(--muted)] shrink-0">³⁵Cl-এর প্রাচুর্য:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={p35}
            onChange={(ev) => setP35(+ev.target.value)}
          />
        </label>
        <div className="font-mono font-bold text-xs sm:text-sm">
          <span className="text-[var(--danger)]">³⁵Cl: {p35}%</span> ·{' '}
          <span className="text-[var(--warning)]">³⁷Cl: {p37}%</span>
        </div>
      </div>

      <svg viewBox="0 0 420 112" className="w-full max-w-[460px] mx-auto block">
        <line x1="46" y1="62" x2="374" y2="62" stroke="var(--border)" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="46" cy="38" r={r35} fill="var(--danger)" opacity="0.88" />
        <text x="46" y="42" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
          35
        </text>
        <text x="46" y="84" textAnchor="middle" fill="var(--muted)" fontSize="12">
          ³⁵Cl
        </text>

        <circle cx="374" cy="38" r={r37} fill="var(--warning)" opacity="0.88" />
        <text x="374" y="42" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
          37
        </text>
        <text x="374" y="84" textAnchor="middle" fill="var(--muted)" fontSize="12">
          ³⁷Cl
        </text>

        <line x1="210" y1="55" x2="210" y2="69" stroke="var(--muted)" strokeWidth="1.5" />
        <text x="210" y="84" textAnchor="middle" fill="var(--muted)" fontSize="12">
          36.0
        </text>

        <g transform={`translate(${fulcrumX.toFixed(1)}, 62)`}>
          <polygon points="0,0 -10,18 10,18" fill="var(--primary)" />
          <text x="0" y="36" textAnchor="middle" fill="var(--primary)" fontSize="13" fontWeight="700">
            গড় = {avg.toFixed(2)}
          </text>
        </g>
      </svg>

      <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] font-mono text-center text-xs sm:text-sm text-[var(--fg)]">
        গড় ভর = (35 × {p35} + 37 × {p37}) / 100 = <strong className="text-[var(--primary)]">{avg.toFixed(2)}</strong>
      </div>
    </div>
  );
}
