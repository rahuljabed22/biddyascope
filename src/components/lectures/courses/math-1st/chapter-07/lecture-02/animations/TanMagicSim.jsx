"use client";

import React, { useState } from 'react';

const TAN_CASES = [
  {
    btn: 'tan70° = tan20° + 2tan50°',
    t1: '70° = 50° + 20°  (আর 70° + 20° = 90° ⇒ tan70°·tan20° = 1)',
    t2: 'tan70° = (tan50° + tan20°)/(1 − tan50°tan20°) ⇒ tan70° − tan70°tan20°tan50° = tan50° + tan20°',
    t3: 'tan70° − (1)·tan50° = tan50° + tan20° ⇒ tan70° = tan20° + 2tan50°',
  },
  {
    btn: 'tan54° = tan36° + 2tan18°',
    t1: '54° = 36° + 18°  (আর 54° + 36° = 90° ⇒ tan54°·tan36° = 1)',
    t2: 'tan54° = (tan36° + tan18°)/(1 − tan36°tan18°) ⇒ tan54° − tan54°tan36°tan18° = tan36° + tan18°',
    t3: 'tan54° − (1)·tan18° = tan36° + tan18° ⇒ tan54° = tan36° + 2tan18°',
  },
  {
    btn: 'tan36° + tan9° + tan36°tan9° = 1',
    t1: '36° + 9° = 45° ⇒ tan(36° + 9°) = tan 45° = 1',
    t2: '(tan36° + tan9°)/(1 − tan36°tan9°) = 1 ⇒ tan36° + tan9° = 1 − tan36°tan9°',
    t3: 'tan36° + tan9° + tan36°tan9° = 1  (উভয় পক্ষে +1 করলে (1+tanA)(1+tanB) = 2)',
  },
  {
    btn: 'tan5A·tan3A·tan2A',
    t1: '5A = 3A + 2A ⇒ tan 5A = tan(3A + 2A)',
    t2: 'tan5A = (tan3A + tan2A)/(1 − tan3A·tan2A) ⇒ tan5A − tan5A·tan3A·tan2A = tan3A + tan2A',
    t3: 'tan5A·tan3A·tan2A = tan5A − tan3A − tan2A',
  },
];

export default function TanMagicSim() {
  const [mode, setMode] = useState(1);
  const [tanIdx, setTanIdx] = useState(0);
  const [theta, setTheta] = useState(8);
  const [sign, setSign] = useState('+');

  const cur = TAN_CASES[tanIdx];
  const opp = sign === '+' ? '−' : '+';
  const s = sign === '+' ? '+' : '−';
  const resAngle = sign === '+' ? 45 + theta : 45 - theta;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[var(--card-border)]">
        <button
          type="button"
          onClick={() => setMode(1)}
          className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
            mode === 1
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
          }`}
        >
          প্যাটার্ন ৪: ম্যাজিক tan (A+B=C)
        </button>
        <button
          type="button"
          onClick={() => setMode(2)}
          className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
            mode === 2
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
          }`}
        >
          প্যাটার্ন ৫: ৪৫° হ্যাক (cos ± sin)
        </button>
      </div>

      {mode === 1 ? (
        <div className="space-y-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {TAN_CASES.map((c, i) => (
              <button
                key={c.btn}
                type="button"
                onClick={() => setTanIdx(i)}
                className={`min-h-[38px] px-2.5 rounded-lg border font-mono text-xs cursor-pointer ${
                  i === tanIdx
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                    : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                }`}
              >
                {c.btn}
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ১ — বড় কোণ = ছোট দুটির যোগফল:</div>
            <div className="font-mono font-bold text-[var(--fg)] mt-0.5 break-words">{cur.t1}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ২ — উভয় পক্ষে tan নিয়ে আর-গুণন:</div>
            <div className="font-mono text-[var(--fg)] mt-0.5 break-words">{cur.t2}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ৩ — ৯০° কাটাকাটি বা পক্ষান্তর:</div>
            <div className="font-mono font-bold text-[var(--success)] mt-0.5 break-words">{cur.t3}</div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 flex-1 min-w-[180px]">
              <span className="text-[var(--muted)] shrink-0">কোণ θ:</span>
              <input
                type="range"
                min="5"
                max="40"
                value={theta}
                onChange={(e) => setTheta(Number(e.target.value))}
                aria-label="কোণ থিটা"
              />
              <span className="font-mono font-bold text-[var(--fg)] w-9 text-right">{theta}°</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['+', '-'].map((sg) => (
                <button
                  key={sg}
                  type="button"
                  onClick={() => setSign(sg)}
                  className={`min-h-[38px] px-2.5 rounded-lg border font-mono font-semibold cursor-pointer ${
                    sign === sg
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                      : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                  }`}
                >
                  {sg === '+' ? '+ / −' : '− / +'}
                </button>
              ))}
              {[
                [8, '+'],
                [25, '+'],
                [27, '-'],
              ].map(([t, sg]) => (
                <button
                  key={`${t}${sg}`}
                  type="button"
                  onClick={() => {
                    setTheta(t);
                    setSign(sg);
                  }}
                  className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] font-mono cursor-pointer"
                >
                  {t}°
                </button>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1.5 font-mono">
            <div className="text-[var(--fg)] break-words">
              (cos {theta}° {s} sin {theta}°) / (cos {theta}° {opp} sin {theta}°)
            </div>
            <div className="text-[var(--muted)] break-words">
              ÷ cos {theta}° ⇒ (1 {s} tan {theta}°) / (1 {opp} tan {theta}°) = (tan 45° {s} tan {theta}°) / (1 {opp} tan 45° tan {theta}°)
            </div>
            <div className="font-bold text-sm text-[var(--success)]">
              = tan(45° {s} {theta}°) = tan {resAngle}° (বা cot {90 - resAngle}°)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
