"use client";

import React, { useState } from 'react';

export default function PressureEffusionRaceSim() {
  const [pA, setPA] = useState(1.0);
  const [mA, setMA] = useState(16);
  const [pB, setPB] = useState(2.0);
  const [mB, setMB] = useState(44);

  const massFactor = Math.sqrt(mB / mA);
  const pressureFactor = pA / pB;
  const totalRatio = pressureFactor * massFactor; // rA / rB

  const aPct = Math.min(100, (totalRatio / (1 + totalRatio)) * 100);
  const bPct = 100 - aPct;

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">ভিন্ন চাপে অনুব্যাপনের দৌড় (চাপ বনাম আণবিক ভর)</div>
        <div className="text-xs font-mono font-bold text-[var(--primary)]">
          r(A) / r(B) = {totalRatio.toFixed(2)} : 1
        </div>
      </div>

      {/* Visual Speed Comparison Bars */}
      <div className="space-y-2.5 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-semibold">
            <span className="text-sky-600 dark:text-sky-400">গ্যাস A (P = {pA.toFixed(1)} atm, M = {mA})</span>
            <span>{totalRatio >= 1 ? 'এগিয়ে আছে!' : 'পিছিয়ে'}</span>
          </div>
          <div className="h-4 w-full rounded-full bg-[var(--card-border)] overflow-hidden">
            <div className="h-full bg-sky-500 transition-all duration-200 rounded-full" style={{ width: `${aPct}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between font-semibold">
            <span className="text-rose-600 dark:text-rose-400">গ্যাস B (P = {pB.toFixed(1)} atm, M = {mB})</span>
            <span>{totalRatio < 1 ? 'বেশি চাপে এগিয়ে গেছে!' : 'পিছিয়ে'}</span>
          </div>
          <div className="h-4 w-full rounded-full bg-[var(--card-border)] overflow-hidden">
            <div className="h-full bg-rose-500 transition-all duration-200 rounded-full" style={{ width: `${bPct}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-sky-600 dark:text-sky-400">
            <span>P(A)</span><span>{pA.toFixed(1)} atm</span>
          </div>
          <input type="range" min={0.5} max={4} step={0.5} value={pA} onChange={(e) => setPA(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-sky-600 dark:text-sky-400">
            <span>M(A)</span><span>{mA}</span>
          </div>
          <input type="range" min={2} max={80} step={2} value={mA} onChange={(e) => setMA(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-rose-600 dark:text-rose-400">
            <span>P(B)</span><span>{pB.toFixed(1)} atm</span>
          </div>
          <input type="range" min={0.5} max={4} step={0.5} value={pB} onChange={(e) => setPB(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-rose-600 dark:text-rose-400">
            <span>M(B)</span><span>{mB}</span>
          </div>
          <input type="range" min={2} max={80} step={2} value={mB} onChange={(e) => setMB(Number(e.target.value))} />
        </label>
      </div>

      <div className="text-xs text-[var(--muted)] pt-1 border-t border-[var(--card-border)] flex flex-wrap gap-x-4 gap-y-1">
        <span>সমচাপে শুধু ভরের কারণে: <strong className="text-[var(--fg)]">{massFactor.toFixed(2)} : 1</strong></span>
        <span>চাপের অনুপাত (P_A/P_B): <strong className="text-[var(--fg)]">{pressureFactor.toFixed(2)}</strong></span>
      </div>
    </div>
  );
}
