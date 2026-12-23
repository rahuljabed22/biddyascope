"use client";

import React from 'react';

export function GeneralProofFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(ক): যেকোনো ৩ বিন্দুর নির্ণায়ক = ০ ⇒ সরলরেখা
        </div>
        <svg viewBox="0 0 250 150" className="w-full max-w-[260px] h-auto">
          <path d="M 22 126 Q 105 14 226 118" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4,3" opacity="0.7" />
          <polygon points="48,96 120,66 196,94" fill="var(--danger)" fillOpacity="0.13" stroke="var(--danger)" strokeWidth="1" strokeDasharray="2,2" />
          <text x="122" y="88" textAnchor="middle" fontSize="11" fill="var(--danger)">বক্ররেখা: △ ≠ 0</text>

          <line x1="20" y1="136" x2="232" y2="24" stroke="var(--primary)" strokeWidth="2.8" />
          <circle cx="56" cy="117" r="4.5" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="48" y="138" fontSize="12" fontWeight="700" fill="var(--fg)">P₁</text>
          <circle cx="128" cy="79" r="4.5" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="112" y="69" fontSize="12" fontWeight="700" fill="var(--fg)">P₂</text>
          <circle cx="198" cy="42" r="4.5" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="184" y="31" fontSize="12" fontWeight="700" fill="var(--fg)">P₃</text>

          <rect x="108" y="114" width="134" height="24" rx="5" fill="var(--surface)" stroke="var(--card-border)" />
          <text x="175" y="130" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--primary)">△P₁P₂P₃ = 0 (সমরেখ)</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">ax + by + c = 0 (একঘাত ⇒ সরলরেখা)</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(খ): a, b বা c শূন্য হলে কী হয়?
        </div>
        <svg viewBox="0 0 250 150" className="w-full max-w-[260px] h-auto">
          <line x1="12" y1="92" x2="238" y2="92" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="92" y1="142" x2="92" y2="10" stroke="var(--muted)" strokeWidth="1.3" />
          <text x="228" y="86" fontSize="12" fill="var(--muted)">X</text>
          <text x="97" y="18" fontSize="12" fill="var(--muted)">Y</text>
          <text x="79" y="106" fontSize="12" fill="var(--muted)">O</text>

          <line x1="18" y1="42" x2="232" y2="42" stroke="var(--primary)" strokeWidth="2.4" />
          <rect x="14" y="14" width="144" height="20" rx="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="0.9" />
          <text x="86" y="27.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">a = 0 (x-অক্ষের সমান্তরাল)</text>

          <line x1="176" y1="14" x2="176" y2="140" stroke="var(--warning)" strokeWidth="2.4" />
          <rect x="182" y="108" width="60" height="32" rx="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="0.9" />
          <text x="212" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warning)">b = 0</text>
          <text x="212" y="135" textAnchor="middle" fontSize="10" fill="var(--warning)">(উল্লম্ব)</text>

          <line x1="44" y1="136" x2="164" y2="26" stroke="var(--success)" strokeWidth="2.4" />
          <circle cx="92" cy="92" r="4" fill="var(--success)" />
          <rect x="14" y="106" width="128" height="20" rx="4" fill="var(--card)" stroke="var(--success)" strokeWidth="0.9" />
          <text x="78" y="119.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">c = 0 (মূলবিন্দুগামী)</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">শর্ত: a ও b একসাথে 0 হতে পারবে না</div>
      </div>
    </div>
  );
}

export function ParaTriFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ২(ক): সামান্তরিক OABC ও কর্ণ AC
        </div>
        <svg viewBox="0 0 250 155" className="w-full max-w-[260px] h-auto">
          <line x1="16" y1="126" x2="236" y2="126" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="42" y1="144" x2="42" y2="10" stroke="var(--muted)" strokeWidth="1.3" />
          <text x="226" y="120" fontSize="12" fill="var(--muted)">X</text>
          <text x="47" y="18" fontSize="12" fill="var(--muted)">Y</text>
          <text x="28" y="139" fontSize="12" fill="var(--muted)">O</text>

          <polygon points="42,126 162,126 202,46 82,46" fill="var(--primary)" fillOpacity="0.12" stroke="var(--primary)" strokeWidth="2.2" />
          <line x1="162" y1="126" x2="82" y2="46" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5,3" />
          <rect x="128" y="74" width="52" height="18" rx="4" fill="var(--card)" stroke="var(--danger)" strokeWidth="0.9" />
          <text x="154" y="86.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">কর্ণ AC</text>
          <rect x="14" y="68" width="42" height="18" rx="4" fill="var(--card)" stroke="var(--success)" strokeWidth="0.9" />
          <text x="35" y="80.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">y = 2x</text>
          <rect x="100" y="18" width="84" height="18" rx="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="0.9" />
          <text x="142" y="30.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warning)">y = 2 (CB=3)</text>

          <circle cx="42" cy="126" r="3.8" fill="var(--fg)" />
          <circle cx="162" cy="126" r="4.2" fill="var(--primary)" />
          <circle cx="202" cy="46" r="4.2" fill="var(--warning)" />
          <circle cx="82" cy="46" r="4.2" fill="var(--success)" />

          <text x="148" y="142" fontSize="11.5" fontWeight="700" fill="var(--primary)">A(3,0)</text>
          <text x="184" y="38" fontSize="11.5" fontWeight="700" fill="var(--warning)">B(4,2)</text>
          <text x="58" y="38" fontSize="11.5" fontWeight="700" fill="var(--success)">C(1,2)</text>
        </svg>
        <div className="font-mono text-center text-[var(--danger)] font-semibold mt-1">
          OA = CB = 3 ⇒ AC: x + y − 3 = 0
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ২(খ): y = mx, y = m₁x ও y = b ত্রিভুজ
        </div>
        <svg viewBox="0 0 250 155" className="w-full max-w-[260px] h-auto">
          <line x1="14" y1="126" x2="236" y2="126" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="46" y1="144" x2="46" y2="10" stroke="var(--muted)" strokeWidth="1.3" />
          <text x="226" y="120" fontSize="12" fill="var(--muted)">X</text>
          <text x="51" y="18" fontSize="12" fill="var(--muted)">Y</text>
          <text x="32" y="139" fontSize="12" fill="var(--muted)">O</text>

          <polygon points="46,126 106,54 190,54" fill="var(--success)" fillOpacity="0.18" />
          <line x1="18" y1="54" x2="234" y2="54" stroke="var(--warning)" strokeWidth="2.2" />
          <rect x="6" y="30" width="34" height="18" rx="4" fill="var(--card)" stroke="var(--warning)" strokeWidth="0.9" />
          <text x="23" y="42.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warning)">y = b</text>
          <line x1="30" y1="145" x2="136" y2="18" stroke="var(--danger)" strokeWidth="2.2" />
          <rect x="136" y="8" width="48" height="18" rx="4" fill="var(--card)" stroke="var(--danger)" strokeWidth="0.9" />
          <text x="160" y="20.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">y = m₁x</text>
          <line x1="20" y1="139" x2="230" y2="34" stroke="var(--primary)" strokeWidth="2.2" />
          <rect x="196" y="18" width="46" height="18" rx="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="0.9" />
          <text x="219" y="30.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--primary)">y = mx</text>

          <line x1="148" y1="54" x2="148" y2="126" stroke="var(--muted)" strokeWidth="1.3" strokeDasharray="3,2" />
          <text x="152" y="96" fontSize="11" fontWeight="700" fill="var(--muted)">উচ্চতা b</text>

          <circle cx="106" cy="54" r="4" fill="var(--danger)" />
          <text x="70" y="46" fontSize="11" fontWeight="700" fill="var(--fg)">B(b/m₁,b)</text>
          <circle cx="190" cy="54" r="4" fill="var(--primary)" />
          <text x="174" y="70" fontSize="11" fontWeight="700" fill="var(--fg)">A(b/m,b)</text>
        </svg>
        <div className="font-mono text-center text-[var(--success)] font-semibold mt-1">
          △ = (b²/2)(1/m − 1/m₁)
        </div>
      </div>
    </div>
  );
}
