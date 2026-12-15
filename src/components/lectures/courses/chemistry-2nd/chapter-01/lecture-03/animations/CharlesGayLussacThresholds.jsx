"use client";

import React, { useState } from 'react';

export default function CharlesGayLussacThresholds() {
  const [mode, setMode] = useState('balloon');
  const [temp, setTemp] = useState(35);

  const switchMode = (m) => {
    setMode(m);
    if (m === 'balloon') setTemp(35);
    else if (m === 'cylinder') setTemp(25);
    else setTemp(100);
  };

  let curVal = 0;
  let limitVal = 0;
  let pct = 0;
  let exceeded = false;
  let unit = '';
  let minT = 0;
  let maxT = 100;
  let statusMsg = '';
  let limitNote = '';

  if (mode === 'balloon') {
    minT = 0;
    maxT = 50;
    const T = temp + 273;
    curVal = (980 * T) / 273;
    limitVal = 1120;
    pct = Math.min(100, (curVal / 1200) * 100);
    exceeded = curVal > limitVal;
    unit = 'cm³';
    limitNote = 'সর্বোচ্চ সীমা = 1120 cm³ (39°C)';
    statusMsg = exceeded
      ? 'POP! 39°C অতিক্রম করায় বেলুনটি ফেটে গেছে!'
      : `নিরাপদ! ${temp}°C-এ আয়তন 1120 cm³-এর কম, তাই বেলুন ফাটবে না।`;
  } else if (mode === 'cylinder') {
    minT = 25;
    maxT = 110;
    const T = temp + 273;
    curVal = (250 * T) / 298;
    limitVal = 300;
    pct = Math.min(100, (curVal / 330) * 100);
    exceeded = curVal > limitVal;
    unit = 'atm';
    limitNote = 'সহ্যসীমা = 300 atm (84.6°C)';
    statusMsg = exceeded
      ? 'বিস্ফোরিত! 84.6°C ছাড়াতেই চাপ 300 atm অতিক্রম করেছে!'
      : 'নিরাপদ আছে — 84.6°C-এ পৌঁছলেই চাপ 300 atm ছুঁয়ে যাবে।';
  } else {
    minT = 23;
    maxT = 135;
    const T = temp + 273;
    curVal = (752.4 * T) / 296;
    limitVal = 1000;
    pct = Math.min(100, (curVal / 1100) * 100);
    exceeded = curVal > limitVal;
    unit = 'torr';
    limitNote = 'ভালভ খোলার সীমা = 1000 torr (120.4°C)';
    statusMsg = exceeded
      ? 'ভালভ খুলে গেছে! (P > 1000 torr)'
      : `ভালভ খুলবে না! ${temp}°C-এ চাপ মাত্র ${curVal.toFixed(1)} torr (< 1000 torr)।`;
  }

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {[
          { id: 'balloon', label: 'বেলুন ফাটবে? (চার্লস)' },
          { id: 'cylinder', label: 'সিলিন্ডার বিস্ফোরণ (গে-লুসাক)' },
          { id: 'valve', label: 'সেফটি ভালভ (গে-লুসাক)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchMode(t.id)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer transition ${
              mode === t.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <span>তাপমাত্রা (t):</span>
        <input
          type="range"
          min={minT}
          max={maxT}
          step={0.5}
          value={temp}
          onChange={(e) => setTemp(parseFloat(e.target.value))}
          className="flex-1 min-w-[160px] accent-[var(--primary)] touch-none"
        />
        <span className="font-mono font-semibold text-[var(--fg)]">
          {temp}°C ({(temp + 273).toFixed(1)} K)
        </span>
      </label>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-2.5 text-xs sm:text-sm">
        <div className="flex flex-wrap justify-between gap-2 font-mono text-xs">
          <span>
            বর্তমান মান = <strong>{curVal.toFixed(1)} {unit}</strong>
          </span>
          <span className="text-[var(--muted)]">{limitNote}</span>
        </div>

        <div className="h-4 w-full rounded-full bg-[var(--card-border)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${pct}%`,
              background: exceeded ? '#ef4444' : pct > 80 ? '#f59e0b' : '#10b981',
            }}
          />
        </div>

        <div className={`font-semibold text-xs sm:text-sm ${exceeded ? 'text-[#ef4444]' : 'text-[#10b981]'}`}>
          {statusMsg}
        </div>
      </div>
    </div>
  );
}
