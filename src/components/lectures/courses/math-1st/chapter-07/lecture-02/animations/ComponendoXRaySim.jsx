"use client";

import React, { useState } from 'react';

const CASES = [
  {
    btn: 'বিয়োজন-যোজন (tanθ = k tanφ)',
    sig: 'কোণ দুটির যোগফল θ + φ = α এবং অনুপাত tanθ/tanφ = k/1 দেওয়া, আর প্রমাণে (k−1)/(k+1) আছে।',
    steps: [
      '১) tanθ / tanφ = k / 1 ⇒ (sinθ cosφ) / (cosθ sinφ) = k / 1',
      '২) বিয়োজন-যোজন করে: (sinθ cosφ − cosθ sinφ) / (sinθ cosφ + cosθ sinφ) = (k − 1) / (k + 1)',
      '৩) sin(θ − φ) / sin(θ + φ) = (k − 1)/(k + 1) ⇒ sin(θ − φ) = [(k−1)/(k+1)] sin α',
    ],
  },
  {
    btn: 'রিভার্স-tan ফাঁদ',
    sig: '[tan(α−β) + tanβ] / [1 − tan(α−β)tanβ] দেখতে বিশাল মনে হলেও এটি সরাসরি tan(A+B) সূত্র!',
    steps: [
      '১) A = α − β এবং B = β ধরলে বামপক্ষ = tan(A + B) = tan(α − β + β) = tan α',
      '২) sin α = (m²−n²)/(m²+n²) ⇒ পিথাগোরাসে ভূমি = √[(m²+n²)² − (m²−n²)²] = 2mn',
      '৩) সুতরাং tan α = লম্ব / ভূমি = (m² − n²) / (2mn)',
    ],
  },
  {
    btn: 'হারমোনিক R-পদ্ধতি',
    sig: 'tan α = b/a দেওয়া এবং প্রমাণে √(a² + b²) cos(θ − α) আছে।',
    steps: [
      '১) tan α = b/a ⇒ অতিভুজ √(a²+b²) নিয়ে cos α = a/√(a²+b²) ও sin α = b/√(a²+b²)',
      '২) বামপক্ষ থেকে √(a²+b²) কমন: √(a²+b²)[(a/√(a²+b²))cosθ + (b/√(a²+b²))sinθ]',
      '৩) = √(a²+b²)(cosθ cosα + sinθ sinα) = √(a²+b²) cos(θ − α)',
    ],
  },
  {
    btn: 'বর্গ-সমষ্টি = 0 জিনিয়াস',
    sig: 'cos(β−γ) + cos(γ−α) + cos(α−β) = −3/2 দিয়ে Σcos α = 0 ও Σsin α = 0 প্রমাণ।',
    steps: [
      '১) উভয় পক্ষে 2 গুণ ও পক্ষান্তর: 3 + 2[cos(β−γ) + cos(γ−α) + cos(α−β)] = 0',
      '২) 3-কে লেখো (cos²α+sin²α)+(cos²β+sin²β)+(cos²γ+sin²γ) এবং cos(β−γ) বিস্তার করো',
      '৩) সাজালেই (cosα+cosβ+cosγ)² + (sinα+sinβ+sinγ)² = 0 ⇒ প্রতিটি আলাদাভাবে 0',
    ],
  },
];

export default function ComponendoXRaySim() {
  const [idx, setIdx] = useState(0);
  const cur = CASES[idx];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="text-sm font-bold text-[var(--fg)]">প্যাটার্ন ৭ এক্স-রে: উচ্চতর প্রমাণের ৩-লাইনের চাবি</div>

      <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[var(--card-border)]">
        {CASES.map((c, i) => (
          <button
            key={c.btn}
            type="button"
            onClick={() => setIdx(i)}
            className={`min-h-[38px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              i === idx
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {c.btn}
          </button>
        ))}
      </div>

      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
          <strong className="text-[var(--primary)]">চেনার সিগন্যাল: </strong>
          <span className="text-[var(--fg)]">{cur.sig}</span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1.5 font-mono">
          {cur.steps.map((line, i) => (
            <div
              key={i}
              className={`break-words ${i === cur.steps.length - 1 ? 'font-bold text-[var(--success)]' : 'text-[var(--fg)]'}`}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
