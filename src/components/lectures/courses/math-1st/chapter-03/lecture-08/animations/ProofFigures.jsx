"use client";

import React from 'react';

export function IntersectionFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(ক): ছেদকারী রেখাদ্বয় (a₁b₂ − a₂b₁ ≠ 0)
        </div>
        <svg viewBox="0 0 264 162" className="w-full max-w-[290px] h-auto">
          <defs>
            <marker id="pf8-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--primary)" />
            </marker>
            <marker id="pf8-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--success)" />
            </marker>
          </defs>

          <line x1="22" y1="120" x2="232" y2="30" stroke="var(--primary)" strokeWidth="2.5" />
          <path d="M 184 23 Q 198 30 202 41" fill="none" stroke="var(--primary)" strokeWidth="1.2" markerEnd="url(#pf8-arr-p)" />
          <rect x="136" y="6" width="114" height="20" rx="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="1" />
          <text x="193" y="19.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">a₁x + b₁y + c₁ = 0</text>

          <line x1="26" y1="30" x2="226" y2="122" stroke="var(--success)" strokeWidth="2.5" />
          <path d="M 68 25 Q 60 34 55 41" fill="none" stroke="var(--success)" strokeWidth="1.2" markerEnd="url(#pf8-arr-s)" />
          <rect x="8" y="6" width="114" height="20" rx="4" fill="var(--card)" stroke="var(--success)" strokeWidth="1" />
          <text x="65" y="19.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">a₂x + b₂y + c₂ = 0</text>

          <circle cx="126" cy="76" r="5" fill="var(--danger)" stroke="var(--card)" strokeWidth="1.6" />
          <rect x="148" y="66" width="108" height="21" rx="4.5" fill="var(--card)" stroke="var(--danger)" strokeWidth="1" />
          <text x="202" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">ছেদবিন্দু (x₁, y₁)</text>

          <rect x="10" y="134" width="244" height="22" rx="4" fill="var(--surface)" stroke="var(--card-border)" />
          <text x="132" y="148.5" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--fg)">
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
        <svg viewBox="0 0 264 162" className="w-full max-w-[290px] h-auto">
          <defs>
            <marker id="pf8-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--warning)" />
            </marker>
          </defs>

          <line x1="18" y1="114" x2="236" y2="26" stroke="var(--warning)" strokeWidth="2.5" />
          <path d="M 88 28 Q 96 42 104 75" fill="none" stroke="var(--warning)" strokeWidth="1.2" markerEnd="url(#pf8-arr-w)" />
          <rect x="12" y="10" width="114" height="20" rx="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="1" />
          <text x="69" y="23.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warning)">ঢাল m₁ = −a₁/b₁</text>

          <line x1="28" y1="146" x2="246" y2="58" stroke="var(--warning)" strokeWidth="2.5" strokeDasharray="6,3" />
          <path d="M 182 132 Q 176 116 172 92" fill="none" stroke="var(--warning)" strokeWidth="1.2" markerEnd="url(#pf8-arr-w)" />
          <rect x="132" y="132" width="116" height="20" rx="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="1" />
          <text x="190" y="145.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warning)">ঢাল m₂ = −a₂/b₂</text>

          <line x1="130" y1="68" x2="142" y2="98" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="2,2" />
          <rect x="148" y="76" width="96" height="19" rx="4" fill="var(--card)" stroke="var(--card-border)" />
          <text x="196" y="89" textAnchor="middle" fontSize="10" fill="var(--muted)">কখনোই মিলবে না</text>
        </svg>
        <div className="font-mono text-center text-[var(--danger)] font-semibold mt-1">
          হর = 0 (অসংজ্ঞায়িত) ⇒ কোনো ছেদবিন্দু নেই
        </div>
      </div>
    </div>
  );
}
