"use client";

import React from 'react';

export function IntersectionFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(ক): ছেদকারী রেখাদ্বয় (a₁b₂ − a₂b₁ ≠ 0)
        </div>
        <svg viewBox="0 0 250 148" className="w-full max-w-[260px] h-auto">
          <line x1="22" y1="126" x2="224" y2="24" stroke="var(--primary)" strokeWidth="2.6" />
          <text x="148" y="34" fontSize="11" fontWeight="700" fill="var(--primary)">a₁x+b₁y+c₁=0</text>

          <line x1="30" y1="22" x2="216" y2="128" stroke="var(--success)" strokeWidth="2.6" />
          <text x="16" y="18" fontSize="11" fontWeight="700" fill="var(--success)">a₂x+b₂y+c₂=0</text>

          <circle cx="122" cy="75" r="5.5" fill="var(--danger)" stroke="#fff" strokeWidth="1.6" />
          <rect x="132" y="64" width="106" height="22" rx="5" fill="var(--surface)" stroke="var(--card-border)" />
          <text x="185" y="79" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">ছেদবিন্দু (x₁, y₁)</text>

          <rect x="12" y="122" width="226" height="20" rx="4" fill="var(--surface)" stroke="var(--card-border)" />
          <text x="125" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--fg)">
            x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁)
          </text>
        </svg>
        <div className="font-mono text-center text-[var(--primary)] font-semibold mt-1">
          একটি মাত্র সাধারণ বিন্দু পাওয়া যায়
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(খ): সমান্তরাল রেখা (a₁b₂ − a₂b₁ = 0)
        </div>
        <svg viewBox="0 0 250 148" className="w-full max-w-[260px] h-auto">
          <line x1="20" y1="108" x2="218" y2="18" stroke="var(--warning)" strokeWidth="2.6" />
          <text x="58" y="62" fontSize="11" fontWeight="700" fill="var(--warning)">ঢাল m₁ = −a₁/b₁</text>
          <line x1="34" y1="138" x2="232" y2="48" stroke="var(--warning)" strokeWidth="2.6" strokeDasharray="6,3" />
          <text x="108" y="122" fontSize="11" fontWeight="700" fill="var(--warning)">ঢাল m₂ = −a₂/b₂</text>
          <line x1="126" y1="60" x2="140" y2="90" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="2,2" />
          <text x="145" y="79" fontSize="11" fill="var(--muted)">কখনোই মিলবে না</text>
        </svg>
        <div className="font-mono text-center text-[var(--danger)] font-semibold mt-1">
          হর = 0 (অসংজ্ঞায়িত) ⇒ কোনো ছেদবিন্দু নেই
        </div>
      </div>
    </div>
  );
}
