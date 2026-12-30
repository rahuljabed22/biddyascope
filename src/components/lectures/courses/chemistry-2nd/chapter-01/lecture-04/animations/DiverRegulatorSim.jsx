"use client";

import React, { useState } from 'react';

export default function DiverRegulatorSim() {
  const [depthFt, setDepthFt] = useState(250);
  const [mixType, setMixType] = useState('heliox'); // 'heliox' (2.5% O2) | 'air' (21% O2)

  // Every ~33.9 ft of seawater adds ~1 atm; calibrated so 250 ft -> 8.38 atm!
  const waterP = 1 + (depthFt / 250) * 7.38;
  const xO2 = mixType === 'heliox' ? 0.025 : 0.21;
  const pO2 = xO2 * waterP;
  const isToxic = pO2 > 1.4;
  const isHypoxic = pO2 < 0.16;

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">ডুবুরির রেগুলেটর ফিজিক্স (বাইরের চাপ ↔ ফুসফুসের চাপ)</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMixType('heliox')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold border cursor-pointer ${
              mixType === 'heliox'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            নিরাপদ হিলিওক্স (2.5% O₂)
          </button>
          <button
            type="button"
            onClick={() => setMixType('air')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold border cursor-pointer ${
              mixType === 'air'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            সাধারণ বাতাস (21% O₂)
          </button>
        </div>
      </div>

      {/* 3-Stage Flow Diagram: Cylinder -> Regulator -> Lungs */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 640 164" className="w-full min-w-[300px] h-auto block" role="img" aria-label="সিলিন্ডার থেকে রেগুলেটর হয়ে ফুসফুসে গ্যাসের চাপ">
          {/* Stage 1: Cylinder */}
          <g transform="translate(12, 16)">
            <rect x="0" y="0" width="166" height="128" rx="12" fill="#475569" fillOpacity="0.16" stroke="var(--fg)" strokeOpacity="0.6" strokeWidth="1.8" />
            <text x="83" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">১. পিঠের সিলিন্ডার</text>
            <text x="83" y="48" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0284c7">চাপ ≈ 200 atm</text>
            <text x="83" y="72" textAnchor="middle" fontSize="12" fill="var(--muted)">অতি উচ্চ চাপে ভরা</text>
            <rect x="14" y="86" width="138" height="28" rx="6" fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="1.2" />
            <text x="83" y="105" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284c7">
              X(O₂) = {(xO2 * 100).toFixed(1)}%
            </text>
          </g>

          {/* Arrow 1 -> 2 */}
          <path d="M 182 80 L 214 80" stroke="#0284c7" strokeWidth="2.6" />
          <polygon points="212,74 224,80 212,86" fill="#0284c7" />

          {/* Stage 2: Regulator Valve */}
          <g transform="translate(228, 22)">
            <rect x="0" y="0" width="164" height="116" rx="12" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="1.8" />
            <text x="82" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">২. রেগুলেটর ভালভ</text>
            <text x="82" y="48" textAnchor="middle" fontSize="12" fill="var(--fg)">চাপ কমিয়ে বাইরের</text>
            <text x="82" y="66" textAnchor="middle" fontSize="12" fill="var(--fg)">পানির সমান করে!</text>
            <text x="82" y="94" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#059669">X(O₂) একদম স্থির থাকে</text>
          </g>

          {/* Arrow 2 -> 3 */}
          <path d="M 396 80 L 428 80" stroke="#d97706" strokeWidth="2.6" />
          <polygon points="426,74 438,80 426,86" fill="#d97706" />

          {/* Stage 3: Diver Lungs vs Water Pressure */}
          <g transform="translate(442, 12)">
            <rect
              x="0"
              y="0"
              width="186"
              height="138"
              rx="12"
              fill={isToxic ? '#ef4444' : isHypoxic ? '#f59e0b' : '#10b981'}
              fillOpacity="0.13"
              stroke={isToxic ? '#dc2626' : isHypoxic ? '#d97706' : '#059669'}
              strokeWidth="2"
            />
            <text x="93" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">৩. ডুবুরির ফুসফুস</text>
            <text x="93" y="44" textAnchor="middle" fontSize="12" fill="var(--muted)">
              বাইরের পানি = ভেতরের Pₘ
            </text>
            <text x="93" y="64" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--fg)">
              Pₘ = {waterP.toFixed(2)} atm
            </text>
            <line x1="14" y1="74" x2="172" y2="74" stroke="var(--card-border)" strokeWidth="1.2" />
            <text
              x="93"
              y="96"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill={isToxic ? '#dc2626' : isHypoxic ? '#b45309' : '#059669'}
            >
              P(O₂) = {pO2.toFixed(2)} atm
            </text>
            <text
              x="93"
              y="120"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={isToxic ? '#dc2626' : isHypoxic ? '#b45309' : '#059669'}
            >
              {isToxic ? 'বিপদ! অক্সিজেন বিষক্রিয়া!' : isHypoxic ? 'সতর্কতা: O₂ কম (অগভীর)' : 'সম্পূর্ণ নিরাপদ শ্বাস!'}
            </text>
          </g>
        </svg>
      </div>

      <label className="block space-y-1 text-xs">
        <div className="flex justify-between font-semibold">
          <span>পানির গভীরতা (বাইরের চাপ)</span>
          <span className="font-mono text-[var(--primary)]">
            {depthFt} ft → Pₘ = {waterP.toFixed(2)} atm
          </span>
        </div>
        <input type="range" min={0} max={300} step={10} value={depthFt} onChange={(e) => setDepthFt(Number(e.target.value))} />
      </label>
    </div>
  );
}
