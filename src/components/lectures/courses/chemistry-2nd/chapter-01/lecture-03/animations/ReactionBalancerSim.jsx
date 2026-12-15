"use client";

import React, { useState } from 'react';

const FUELS = [
  { label: 'CH₄ (মিথেন)', x: 1, y: 4, z: 0 },
  { label: 'C₃H₈ (প্রোপেন)', x: 3, y: 8, z: 0 },
  { label: 'C₄H₁₀ (বিউটেন · ভগ্নাংশ!)', x: 4, y: 10, z: 0 },
  { label: 'C₂H₅OH (ইথানল)', x: 2, y: 6, z: 1 },
  { label: 'C₆H₁₂O₆ (গ্লুকোজ)', x: 6, y: 12, z: 6 },
];

const ABCD_STEPS = [
  {
    tag: 'ধাপ ১',
    eq: 'a FeS₂  +  b O₂  ⟶  c Fe₂O₃  +  d SO₂',
    title: 'প্রতিটি যৌগের সামনে a, b, c, d বসাও',
    desc: 'অক্ষরগুলো হলো প্যাকেটের সংখ্যা। প্রতিটি প্যাকেটে যত পরমাণু আছে (পায়ের নিচের ছোট সংখ্যা), তা দিয়ে সামনের অক্ষর গুণ করলেই মোট পরমাণু পাওয়া যায়।',
    vals: 'a = ?, b = ?, c = ?, d = ?',
  },
  {
    tag: 'ধাপ ২ (a = 1)',
    eq: '1 FeS₂  +  b O₂  ⟶  c Fe₂O₃  +  d SO₂',
    title: 'সবচেয়ে জটিল যৌগটির সহগ 1 ধরো (a = 1)',
    desc: 'বিক্রিয়ার সমতা আসলে একটা অনুপাত। তাই যেকোনো একটাকে 1 ধরে বাকি সব বের করে শেষে পূর্ণসংখ্যা বানানো যায়।',
    vals: 'a = 1, b = ?, c = ?, d = ?',
  },
  {
    tag: 'ধাপ ৩ (Fe)',
    eq: '1 FeS₂  +  b O₂  ⟶  (½) Fe₂O₃  +  d SO₂',
    title: 'বাম = ডান করে Fe (লোহা) মেলাও',
    desc: 'বামে Fe আছে a × 1 = 1টি, ডানে Fe আছে c × 2 = 2cটি। সুতরাং 1 = 2c ⇒ c = ½।',
    vals: 'a = 1, c = ½',
  },
  {
    tag: 'ধাপ ৪ (S)',
    eq: '1 FeS₂  +  b O₂  ⟶  (½) Fe₂O₃  +  2 SO₂',
    title: 'এবার S (সালফার) মেলাও',
    desc: 'বামে S আছে a × 2 = 2টি, ডানে S আছে d × 1 = dটি। সুতরাং d = 2।',
    vals: 'a = 1, c = ½, d = 2',
  },
  {
    tag: 'ধাপ ৫ (O)',
    eq: '1 FeS₂  +  (11/4) O₂  ⟶  (½) Fe₂O₃  +  2 SO₂',
    title: 'শেষে O (অক্সিজেন) মেলাও',
    desc: 'বামে O = 2bটি। ডানে O = 3c + 2d = 3(½) + 2(2) = 3/2 + 4 = 11/2টি। সুতরাং 2b = 11/2 ⇒ b = 11/4।',
    vals: 'a = 1, b = 11/4, c = ½, d = 2',
  },
  {
    tag: 'ধাপ ৬ (×4)',
    eq: '4 FeS₂  +  11 O₂  ⟶  2 Fe₂O₃  +  8 SO₂',
    title: 'নিচের হর কাটার জন্য সবাইকে ৪ দিয়ে গুণ করো!',
    desc: 'ভগ্নাংশের নিচে হর আছে ৪ ও ২ (ল.সা.গু = ৪)। a, b, c, d সবাইকে ৪ দিয়ে গুণ করলেই নিখুঁত পূর্ণসংখ্যা চলে আসে: Fe = 4, S = 8, O = 22!',
    vals: 'a = 4, b = 11, c = 2, d = 8 ✓',
  },
];

export default function ReactionBalancerSim() {
  const [tab, setTab] = useState('cho');
  const [x, setX] = useState(3);
  const [y, setY] = useState(8);
  const [z, setZ] = useState(0);
  const [step, setStep] = useState(0);

  const o2Num = 2 * x + y / 2 - z; // numerator over 2 => o2 = o2Num / 2
  const needsDouble = o2Num % 2 !== 0;
  const mult = needsDouble ? 2 : 1;
  const cFuel = mult;
  const cO2 = needsDouble ? o2Num : o2Num / 2;
  const cCO2 = x * mult;
  const cH2O = (y / 2) * mult;
  const fuelFormula = `C${x > 1 ? x : ''}H${y}${z > 0 ? `O${z > 1 ? z : ''}` : ''}`;

  const curAbcd = ABCD_STEPS[step];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        <button
          type="button"
          onClick={() => setTab('cho')}
          className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer transition ${
            tab === 'cho'
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
          }`}
        >
          ১. CHO দহন ব্যালেন্সার
        </button>
        <button
          type="button"
          onClick={() => setTab('abcd')}
          className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer transition ${
            tab === 'abcd'
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
          }`}
        >
          ২. ABCD ৬-ধাপ স্টেপার
        </button>
      </div>

      {tab === 'cho' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {FUELS.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => {
                  setX(f.x);
                  setY(f.y);
                  setZ(f.z);
                }}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                  x === f.x && y === f.y && z === f.z
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                    : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[var(--muted)]">
            <label className="flex items-center justify-between gap-2">
              <span>কার্বন (x):</span>
              <input type="range" min={1} max={8} step={1} value={x} onChange={(e) => setX(parseInt(e.target.value, 10))} className="w-28 accent-[var(--primary)] touch-none" />
              <span className="font-mono font-bold text-[var(--fg)] w-5">{x}</span>
            </label>
            <label className="flex items-center justify-between gap-2">
              <span>হাইড্রোজেন (y):</span>
              <input type="range" min={2} max={18} step={2} value={y} onChange={(e) => setY(parseInt(e.target.value, 10))} className="w-28 accent-[var(--primary)] touch-none" />
              <span className="font-mono font-bold text-[var(--fg)] w-5">{y}</span>
            </label>
            <label className="flex items-center justify-between gap-2">
              <span>অক্সিজেন (z):</span>
              <input type="range" min={0} max={6} step={1} value={z} onChange={(e) => setZ(parseInt(e.target.value, 10))} className="w-28 accent-[var(--primary)] touch-none" />
              <span className="font-mono font-bold text-[var(--fg)] w-5">{z}</span>
            </label>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-2 text-center">
            <div className="font-mono text-sm sm:text-base font-bold text-[var(--primary)]">
              {cFuel > 1 ? cFuel : ''}{fuelFormula} + {cO2} O₂ ⟶ {cCO2} CO₂ + {cH2O} H₂O
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-left pt-1">
              <div className="rounded-lg border border-[var(--card-border)] p-2">
                <div className="text-[var(--muted)]">ধাপ ১ (আগে C)</div>
                <div className="font-mono font-semibold text-[var(--fg)]">{x}টি C ⇒ {x} CO₂</div>
              </div>
              <div className="rounded-lg border border-[var(--card-border)] p-2">
                <div className="text-[var(--muted)]">ধাপ ২ (এরপর H)</div>
                <div className="font-mono font-semibold text-[var(--fg)]">{y}টি H ⇒ {y / 2} H₂O</div>
              </div>
              <div className="rounded-lg border border-[var(--card-border)] p-2">
                <div className="text-[var(--muted)]">ধাপ ৩ (শেষে O)</div>
                <div className="font-mono font-semibold text-[var(--fg)]">
                  {needsDouble ? `${o2Num}/2 O₂ ⇒ সব ×2 করে পূর্ণসংখ্যা!` : `${o2Num / 2} O₂ (সরাসরি পূর্ণসংখ্যা!)`}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {ABCD_STEPS.map((s, idx) => (
                <button
                  key={s.tag}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                    step === idx
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                      : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                  }`}
                >
                  {s.tag}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % ABCD_STEPS.length)}
              className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
            >
              {step === ABCD_STEPS.length - 1 ? 'শুরু থেকে দেখো ↺' : 'পরের ধাপ →'}
            </button>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-2">
            <div className="font-mono text-sm sm:text-base font-bold text-center text-[var(--primary)] py-1">
              {curAbcd.eq}
            </div>
            <div className="font-bold text-xs sm:text-sm text-[var(--fg)]">{curAbcd.title}</div>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{curAbcd.desc}</p>
            <div className="font-mono text-xs font-semibold text-[#10b981] pt-1.5 border-t border-[var(--card-border)]">
              বর্তমান মান: {curAbcd.vals}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
