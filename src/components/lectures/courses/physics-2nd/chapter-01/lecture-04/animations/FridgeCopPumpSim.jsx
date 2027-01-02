"use client";

import React, { useState } from 'react';

export default function FridgeCopPumpSim() {
  const [work, setWork] = useState(100);
  const K = 5;
  const Q2 = work * K;
  const Q1 = Q2 + work;
  const maxQ1 = 200 * (K + 1);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs">
        <span className="font-bold text-[var(--fg)]">COP (K) কেন ১০০%-এর বেশি হয়? (তাপ পাম্প হিসাব)</span>
        <span className="font-mono font-bold text-[var(--primary)]">K = {K}.0 ({K * 100}%)</span>
      </div>

      <label className="block space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-[var(--muted)]">কম্প্রেসারে সরবরাহকৃত বিদ্যুৎ কাজ (W)</span>
          <span className="font-mono font-bold">{work} J</span>
        </div>
        <input type="range" min="50" max="200" step="10" value={work} onChange={(e) => setWork(+e.target.value)} />
      </label>

      <div className="space-y-2.5 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[var(--muted)]">১. কম্প্রেসারের বিদ্যুৎ কাজ (W)</span>
            <span className="font-mono font-bold text-amber-500">{work} J</span>
          </div>
          <div className="h-5 rounded-md bg-[var(--surface)] border border-[var(--card-border)] overflow-hidden">
            <div className="h-full bg-amber-500 transition-all duration-150" style={{ width: `${(work / maxQ1) * 100}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[var(--muted)]">২. ফ্রিজের ভেতর থেকে পাম্প করে সরানো তাপ (Q₂ = 5×W)</span>
            <span className="font-mono font-bold text-blue-500">{Q2} J</span>
          </div>
          <div className="h-5 rounded-md bg-[var(--surface)] border border-[var(--card-border)] overflow-hidden">
            <div className="h-full bg-blue-500 transition-all duration-150" style={{ width: `${(Q2 / maxQ1) * 100}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[var(--muted)]">৩. ঘরের বাইরে বর্জিত মোট তাপ (Q₁ = Q₂ + W)</span>
            <span className="font-mono font-bold text-red-500">{Q1} J</span>
          </div>
          <div className="h-5 rounded-md bg-[var(--surface)] border border-[var(--card-border)] overflow-hidden flex">
            <div className="h-full bg-blue-500/80 transition-all duration-150" style={{ width: `${(Q2 / maxQ1) * 100}%` }} />
            <div className="h-full bg-amber-500 transition-all duration-150" style={{ width: `${(work / maxQ1) * 100}%` }} />
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        <strong>ভুল ধারণা ভাঙো:</strong> ফ্রিজ {work} J বিদ্যুৎ থেকে {Q2} J তাপ <em>সৃষ্টি</em> করছে না—বিদ্যুৎ শুধু পাম্পের মতো আগে থেকেই থাকা তাপকে সরিয়ে দিচ্ছে! তাই শক্তি সংরক্ষণ সূত্র (Q₁ = Q₂ + W) পুরোপুরি অটুট থাকে।
      </p>
    </div>
  );
}
