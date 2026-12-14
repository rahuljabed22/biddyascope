"use client";

import React from 'react';

export function FourLociFig() {
  return (
    <div className="my-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">ধ্রুব দূরত্ব: PA = r</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <circle cx="65" cy="54" r="36" fill="var(--primary)" fillOpacity="0.09" stroke="var(--primary)" strokeWidth="2.2" strokeDasharray="4,2" />
          <line x1="65" y1="54" x2="94" y2="33" stroke="var(--warning)" strokeWidth="2.2" />
          <circle cx="65" cy="54" r="3.8" fill="var(--fg)" />
          <circle cx="94" cy="33" r="4.5" fill="var(--warning)" />
          <text x="53" y="69" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="98" y="32" fontSize="12" fontWeight="700" fill="var(--warning)">P</text>
          <text x="72" y="42" fontSize="12" fontWeight="700" fill="var(--warning)">r</text>
        </svg>
        <div className="font-semibold text-[var(--primary)] mt-0.5">⇒ বৃত্ত</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">সমদূরবর্তী: PA = PB</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <line x1="22" y1="74" x2="108" y2="74" stroke="var(--muted)" strokeWidth="1.4" />
          <line x1="65" y1="12" x2="65" y2="96" stroke="var(--success)" strokeWidth="2.4" strokeDasharray="4,2" />
          <line x1="22" y1="74" x2="65" y2="30" stroke="var(--warning)" strokeWidth="1.8" />
          <line x1="108" y1="74" x2="65" y2="30" stroke="var(--warning)" strokeWidth="1.8" />
          <circle cx="22" cy="74" r="3.8" fill="var(--fg)" />
          <circle cx="108" cy="74" r="3.8" fill="var(--fg)" />
          <circle cx="65" cy="30" r="4.5" fill="var(--success)" />
          <text x="15" y="91" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="102" y="91" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="72" y="30" fontSize="12" fontWeight="700" fill="var(--success)">P</text>
        </svg>
        <div className="font-semibold text-[var(--success)] mt-0.5">⇒ লম্বদ্বিখণ্ডক</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">সমকোণ: ∠APB = 90°</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <circle cx="65" cy="54" r="38" fill="var(--purple)" fillOpacity="0.09" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="4,2" />
          <line x1="27" y1="54" x2="103" y2="54" stroke="var(--fg)" strokeWidth="1.8" />
          <line x1="27" y1="54" x2="86" y2="22" stroke="var(--warning)" strokeWidth="2" />
          <line x1="103" y1="54" x2="86" y2="22" stroke="var(--warning)" strokeWidth="2" />
          <circle cx="27" cy="54" r="3.8" fill="var(--fg)" />
          <circle cx="103" cy="54" r="3.8" fill="var(--fg)" />
          <circle cx="86" cy="22" r="4.5" fill="var(--purple)" />
          <text x="14" y="60" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="108" y="60" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="72" y="16" fontSize="12" fontWeight="700" fill="var(--purple)">P(90°)</text>
        </svg>
        <div className="font-semibold text-[var(--purple)] mt-0.5">⇒ AB ব্যাসের বৃত্ত</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">অনুপাত: PA:PB = m:n</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <circle cx="48" cy="54" r="30" fill="var(--warning)" fillOpacity="0.1" stroke="var(--warning)" strokeWidth="2.2" strokeDasharray="4,2" />
          <line x1="56" y1="54" x2="72" y2="36" stroke="var(--primary)" strokeWidth="1.8" />
          <line x1="108" y1="54" x2="72" y2="36" stroke="var(--success)" strokeWidth="1.8" />
          <circle cx="56" cy="54" r="3.8" fill="var(--fg)" />
          <circle cx="108" cy="54" r="3.8" fill="var(--fg)" />
          <circle cx="72" cy="36" r="4.5" fill="var(--warning)" />
          <text x="50" y="70" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="104" y="70" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="75" y="30" fontSize="12" fontWeight="700" fill="var(--warning)">P</text>
        </svg>
        <div className="font-semibold text-[var(--warning)] mt-0.5">⇒ বৃত্ত (m ≠ n)</div>
      </div>
    </div>
  );
}

export function ParametricConicsFig() {
  return (
    <div className="my-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">সরলরেখা</div>
        <svg viewBox="0 0 120 90" className="w-full max-w-[120px] h-auto">
          <line x1="10" y1="68" x2="110" y2="68" stroke="var(--muted)" strokeWidth="1" />
          <line x1="36" y1="84" x2="36" y2="8" stroke="var(--muted)" strokeWidth="1" />
          <line x1="16" y1="78" x2="104" y2="14" stroke="var(--primary)" strokeWidth="2.5" />
          <circle cx="64" cy="43" r="4" fill="var(--warning)" />
        </svg>
        <div className="font-mono text-center text-[var(--muted)]">(t−1, 2t+3)</div>
        <div className="font-mono font-semibold text-[var(--primary)]">2x − y + 5 = 0</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">পরাবৃত্ত</div>
        <svg viewBox="0 0 120 90" className="w-full max-w-[120px] h-auto">
          <line x1="10" y1="46" x2="110" y2="46" stroke="var(--muted)" strokeWidth="1" />
          <line x1="30" y1="84" x2="30" y2="8" stroke="var(--muted)" strokeWidth="1" />
          <path d="M 100 12 Q 30 28 30 46 Q 30 64 100 80" fill="none" stroke="var(--success)" strokeWidth="2.5" />
          <circle cx="64" cy="24" r="4" fill="var(--warning)" />
        </svg>
        <div className="font-mono text-center text-[var(--muted)]">(at², 2at)</div>
        <div className="font-mono font-semibold text-[var(--success)]">y² = 4ax</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">বৃত্ত / উপবৃত্ত</div>
        <svg viewBox="0 0 120 90" className="w-full max-w-[120px] h-auto">
          <line x1="10" y1="46" x2="110" y2="46" stroke="var(--muted)" strokeWidth="1" />
          <line x1="60" y1="84" x2="60" y2="8" stroke="var(--muted)" strokeWidth="1" />
          <ellipse cx="60" cy="46" rx="42" ry="26" fill="var(--purple)" fillOpacity="0.1" stroke="var(--purple)" strokeWidth="2.4" />
          <circle cx="90" cy="28" r="4" fill="var(--warning)" />
        </svg>
        <div className="font-mono text-center text-[var(--muted)]">(a cos t, b sin t)</div>
        <div className="font-mono font-semibold text-[var(--purple)]">x²/a² + y²/b² = 1</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">অধিবৃত্ত</div>
        <svg viewBox="0 0 120 90" className="w-full max-w-[120px] h-auto">
          <line x1="10" y1="46" x2="110" y2="46" stroke="var(--muted)" strokeWidth="1" />
          <line x1="60" y1="84" x2="60" y2="8" stroke="var(--muted)" strokeWidth="1" />
          <path d="M 102 12 Q 72 34 72 46 Q 72 58 102 80" fill="none" stroke="var(--warning)" strokeWidth="2.4" />
          <path d="M 18 12 Q 48 34 48 46 Q 48 58 18 80" fill="none" stroke="var(--warning)" strokeWidth="2.4" />
          <circle cx="82" cy="28" r="4" fill="var(--primary)" />
        </svg>
        <div className="font-mono text-center text-[var(--muted)]">(a sec t, b tan t)</div>
        <div className="font-mono font-semibold text-[var(--warning)]">x²/a² − y²/b² = 1</div>
      </div>
    </div>
  );
}
