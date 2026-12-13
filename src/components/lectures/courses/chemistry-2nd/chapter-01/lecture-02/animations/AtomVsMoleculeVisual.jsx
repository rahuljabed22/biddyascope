"use client";

import React, { useState } from 'react';

export default function AtomVsMoleculeVisual() {
  const [scale, setScale] = useState('small'); // 'small' (5 balls) vs 'mole' (1 mole)

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-xs sm:text-sm font-bold text-[var(--fg)]">
          ১৬ g + ১৬ g = ৩২ g অক্সিজেনে কয়টি অণু (O₂) ও কয়টি পরমাণু (O)?
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale('small')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              scale === 'small'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            সহজ সংখ্যা (৫টি করে)
          </button>
          <button
            type="button"
            onClick={() => setScale('mole')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              scale === 'mole'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            আসল সংখ্যা (১ মোল)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-center text-xs">
        {/* Two separate atom groups */}
        <div className="sm:col-span-5 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 text-center space-y-1.5">
            <div className="font-semibold text-[var(--fg)]">১ম দল (O পরমাণু)</div>
            <svg viewBox="0 0 110 38" className="w-full h-9">
              {[15, 35, 55, 75, 95].map((cx) => (
                <circle key={cx} cx={cx} cy="19" r="7.5" fill="#3b82f6" />
              ))}
            </svg>
            <div className="font-mono font-bold text-[#3b82f6]">
              {scale === 'small' ? '৫টি পরমাণু' : '1 × 6.022×10²³টি'}
            </div>
            <div className="text-[var(--muted)]">ভর = ১৬ g</div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 text-center space-y-1.5">
            <div className="font-semibold text-[var(--fg)]">২য় দল (O পরমাণু)</div>
            <svg viewBox="0 0 110 38" className="w-full h-9">
              {[15, 35, 55, 75, 95].map((cx) => (
                <circle key={cx} cx={cx} cy="19" r="7.5" fill="#10b981" />
              ))}
            </svg>
            <div className="font-mono font-bold text-[#10b981]">
              {scale === 'small' ? '৫টি পরমাণু' : '1 × 6.022×10²³টি'}
            </div>
            <div className="text-[var(--muted)]">ভর = ১৬ g</div>
          </div>
        </div>

        {/* Arrow */}
        <div className="sm:col-span-1 text-center font-bold text-base text-[var(--muted)]">
          <span className="hidden sm:inline">→</span>
          <span className="sm:hidden">↓ জোড়া বাঁধলে ↓</span>
        </div>

        {/* Paired O2 molecules */}
        <div className="sm:col-span-5 rounded-xl border-2 border-[var(--primary)] bg-[var(--card)] p-3 text-center space-y-2">
          <div className="font-bold text-[var(--fg)]">জোড়া বাঁধা অক্সিজেন অণু (O₂) — মোট ৩২ g</div>
          <svg viewBox="0 0 220 40" className="w-full h-10">
            {[22, 66, 110, 154, 198].map((x) => (
              <g key={x}>
                <line x1={x - 7} y1="20" x2={x + 7} y2="20" stroke="#9ca3af" strokeWidth="3" />
                <circle cx={x - 8} cy="20" r="7.5" fill="#3b82f6" />
                <circle cx={x + 8} cy="20" r="7.5" fill="#10b981" />
              </g>
            ))}
          </svg>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[var(--card-border)] font-mono">
            <div>
              <div className="text-[var(--muted)] font-sans">মোট অণু (জোড়া)</div>
              <div className="font-bold text-[var(--primary)]">
                {scale === 'small' ? '৫টি অণু (O₂)' : '1 × Nₐ অণু'}
              </div>
            </div>
            <div>
              <div className="text-[var(--muted)] font-sans">মোট পরমাণু (বল)</div>
              <div className="font-bold text-[#f59e0b]">
                {scale === 'small' ? '১০টি পরমাণু (O)' : '2 × Nₐ পরমাণু'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
