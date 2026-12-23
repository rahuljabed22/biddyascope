"use client";

import React from 'react';

export function SlopeProofFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(ক): সূক্ষ্মকোণে ঢাল (+) ও স্থূলকোণে ঢাল (−)
        </div>
        <svg viewBox="0 0 245 152" className="w-full max-w-[260px] h-auto">
          <line x1="10" y1="108" x2="235" y2="108" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="122" y1="144" x2="122" y2="10" stroke="var(--muted)" strokeWidth="1.3" />
          <text x="224" y="102" fontSize="12" fill="var(--muted)">X</text>
          <text x="128" y="18" fontSize="12" fill="var(--muted)">Y</text>

          <line x1="142" y1="138" x2="218" y2="18" stroke="var(--success)" strokeWidth="2.6" />
          <path d="M 186 108 A 24 24 0 0 0 175 88" fill="none" stroke="var(--success)" strokeWidth="2.2" />
          <text x="190" y="96" fontSize="12" fontWeight="700" fill="var(--success)">θ (+)</text>

          <line x1="102" y1="138" x2="26" y2="18" stroke="var(--warning)" strokeWidth="2.6" />
          <path d="M 58 108 A 22 22 0 0 1 68 89" fill="none" stroke="var(--muted)" strokeWidth="1.8" strokeDasharray="3,2" />
          <text x="44" y="99" fontSize="12" fontWeight="700" fill="var(--muted)">φ</text>
          <path d="M 108 108 A 25 25 0 0 0 68 87" fill="none" stroke="var(--warning)" strokeWidth="2.2" />
          <text x="68" y="76" fontSize="11.5" fontWeight="700" fill="var(--warning)">180°−φ</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">
          m = tan θ (+) · m = −tan φ (−)
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ১(খ): দুই বিন্দুগামী রেখার ঢাল (△PQR)
        </div>
        <svg viewBox="0 0 245 152" className="w-full max-w-[260px] h-auto">
          <line x1="10" y1="126" x2="235" y2="126" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="36" y1="144" x2="36" y2="10" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="28" y1="137" x2="220" y2="6" stroke="var(--primary)" strokeWidth="2.6" />

          <polygon points="90,94 196,94 196,21" fill="var(--primary)" fillOpacity="0.13" />
          <line x1="90" y1="94" x2="196" y2="94" stroke="var(--primary)" strokeWidth="2.1" />
          <line x1="196" y1="94" x2="196" y2="21" stroke="var(--success)" strokeWidth="2.1" />

          <path d="M 118 94 A 28 28 0 0 0 113 78" fill="none" stroke="var(--warning)" strokeWidth="2.2" />
          <text x="122" y="88" fontSize="12" fontWeight="700" fill="var(--warning)">θ</text>
          <text x="126" y="110" fontSize="12" fontWeight="700" fill="var(--primary)">x₂ − x₁</text>
          <text x="199" y="62" fontSize="11.5" fontWeight="700" fill="var(--success)">y₂−y₁</text>

          <circle cx="90" cy="94" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="42" y="85" fontSize="11.5" fontWeight="700" fill="var(--fg)">P(x₁,y₁)</text>
          <circle cx="196" cy="21" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="140" y="18" fontSize="11.5" fontWeight="700" fill="var(--fg)">Q(x₂,y₂)</text>
          <text x="200" y="100" fontSize="12" fontWeight="700" fill="var(--muted)">R</text>
        </svg>
        <div className="font-mono text-center text-[var(--primary)] font-semibold mt-1">
          m = QR/PR = (y₂ − y₁)/(x₂ − x₁)
        </div>
      </div>
    </div>
  );
}

export function BasicFormsFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">অক্ষের সমান্তরাল রেখা</div>
        <svg viewBox="0 0 165 130" className="w-full max-w-[175px] h-auto">
          <line x1="12" y1="92" x2="154" y2="92" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="48" y1="122" x2="48" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="16" y1="42" x2="150" y2="42" stroke="var(--primary)" strokeWidth="2.6" />
          <rect x="16" y="16" width="84" height="19" rx="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="0.9" />
          <text x="58" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">y = b (m=0)</text>
          <line x1="118" y1="14" x2="118" y2="118" stroke="var(--success)" strokeWidth="2.6" />
          <rect x="123" y="61" width="34" height="18" rx="4" fill="var(--card)" stroke="var(--success)" strokeWidth="0.9" />
          <text x="140" y="73.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">x = a</text>
          <text x="36" y="106" fontSize="12" fill="var(--muted)">O</text>
        </svg>
        <div className="font-mono text-[var(--muted)]">x-অক্ষ: y=0 · y-অক্ষ: x=0</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">মূলবিন্দুগামী: y = mx</div>
        <svg viewBox="0 0 165 130" className="w-full max-w-[175px] h-auto">
          <line x1="12" y1="100" x2="154" y2="100" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="42" y1="122" x2="42" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
          <polygon points="42,100 126,100 126,34" fill="var(--primary)" fillOpacity="0.12" />
          <line x1="20" y1="117" x2="146" y2="18" stroke="var(--primary)" strokeWidth="2.6" />
          <line x1="126" y1="100" x2="126" y2="34" stroke="var(--success)" strokeDasharray="3,2" strokeWidth="1.8" />
          <circle cx="126" cy="34" r="4" fill="var(--primary)" />
          <text x="102" y="24" fontSize="11.5" fontWeight="700" fill="var(--fg)">P(x,y)</text>
          <text x="80" y="114" fontSize="11.5" fontWeight="700" fill="var(--fg)">x</text>
          <text x="131" y="72" fontSize="11.5" fontWeight="700" fill="var(--success)">y</text>
          <text x="64" y="94" fontSize="11.5" fontWeight="700" fill="var(--warning)">θ</text>
        </svg>
        <div className="font-mono text-[var(--primary)] font-semibold">tan θ = y/x ⇒ y = mx</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">ঢাল-ছেদক: y = mx + c</div>
        <svg viewBox="0 0 165 130" className="w-full max-w-[175px] h-auto">
          <line x1="12" y1="106" x2="154" y2="106" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="50" y1="124" x2="50" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
          <polygon points="50,72 130,72 130,24" fill="var(--warning)" fillOpacity="0.14" />
          <line x1="12" y1="95" x2="150" y2="12" stroke="var(--primary)" strokeWidth="2.6" />
          <line x1="50" y1="72" x2="130" y2="72" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.5" />
          <line x1="130" y1="106" x2="130" y2="24" stroke="var(--success)" strokeDasharray="3,2" strokeWidth="1.5" />
          <line x1="50" y1="106" x2="50" y2="72" stroke="var(--purple)" strokeWidth="3" />
          <text x="35" y="93" fontSize="12" fontWeight="700" fill="var(--purple)">c</text>
          <circle cx="50" cy="72" r="4" fill="var(--purple)" />
          <text x="35" y="68" fontSize="11.5" fontWeight="700" fill="var(--fg)">D</text>
          <circle cx="130" cy="24" r="4" fill="var(--primary)" />
          <text x="104" y="17" fontSize="11.5" fontWeight="700" fill="var(--fg)">P(x,y)</text>
          <text x="134" y="52" fontSize="11.5" fontWeight="700" fill="var(--success)">y−c</text>
          <text x="86" y="86" fontSize="11.5" fontWeight="700" fill="var(--fg)">x</text>
        </svg>
        <div className="font-mono text-[var(--primary)] font-semibold">m = (y−c)/x ⇒ y = mx+c</div>
      </div>
    </div>
  );
}

export function PointTwoPointFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ২(ক): বিন্দু-ঢাল আকার — Q(x₁, y₁) ও ঢাল m
        </div>
        <svg viewBox="0 0 250 155" className="w-full max-w-[260px] h-auto">
          <line x1="12" y1="132" x2="238" y2="132" stroke="var(--muted)" strokeWidth="1.2" opacity="0.7" />
          <line x1="34" y1="146" x2="34" y2="10" stroke="var(--muted)" strokeWidth="1.2" opacity="0.7" />
          <text x="228" y="126" fontSize="12" fill="var(--muted)">X</text>
          <text x="39" y="18" fontSize="12" fill="var(--muted)">Y</text>

          <line x1="48" y1="126" x2="224" y2="16" stroke="var(--primary)" strokeWidth="2.6" />
          <polygon points="94,97 182,97 182,42" fill="var(--primary)" fillOpacity="0.12" />
          <line x1="94" y1="97" x2="182" y2="97" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4,2" />
          <line x1="182" y1="97" x2="182" y2="42" stroke="var(--success)" strokeWidth="2" strokeDasharray="4,2" />
          <text x="122" y="112" fontSize="11.5" fontWeight="700" fill="var(--primary)">x − x₁</text>
          <text x="187" y="75" fontSize="11.5" fontWeight="700" fill="var(--success)">y − y₁</text>

          <circle cx="94" cy="97" r="4.5" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="42" y="88" fontSize="11.5" fontWeight="700" fill="var(--fg)">Q(x₁, y₁)</text>
          <circle cx="182" cy="42" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="130" y="32" fontSize="11.5" fontWeight="700" fill="var(--fg)">P(x, y)</text>
        </svg>
        <div className="font-mono text-center text-[var(--primary)] font-semibold mt-1">
          (y − y₁)/(x − x₁) = m ⇒ y − y₁ = m(x − x₁)
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-semibold mb-1.5 text-center text-[var(--fg)]">
          চিত্র ২(খ): দুই-বিন্দু আকার — Q(x₁,y₁) ও R(x₂,y₂)
        </div>
        <svg viewBox="0 0 250 155" className="w-full max-w-[260px] h-auto">
          <line x1="12" y1="132" x2="238" y2="132" stroke="var(--muted)" strokeWidth="1.2" opacity="0.7" />
          <line x1="34" y1="146" x2="34" y2="10" stroke="var(--muted)" strokeWidth="1.2" opacity="0.7" />
          <text x="228" y="126" fontSize="12" fill="var(--muted)">X</text>
          <text x="39" y="18" fontSize="12" fill="var(--muted)">Y</text>

          <line x1="42" y1="128" x2="226" y2="16" stroke="var(--success)" strokeWidth="2.6" />
          <circle cx="78" cy="106" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="44" y="96" fontSize="11.5" fontWeight="700" fill="var(--fg)">P(x, y)</text>
          <circle cx="136" cy="71" r="4.5" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="142" y="84" fontSize="11.5" fontWeight="700" fill="var(--fg)">Q(x₁, y₁)</text>
          <circle cx="194" cy="35" r="4.5" fill="var(--danger)" stroke="#fff" strokeWidth="1.4" />
          <text x="135" y="25" fontSize="11.5" fontWeight="700" fill="var(--fg)">R(x₂, y₂)</text>

          <rect x="108" y="102" width="132" height="22" rx="5" fill="var(--surface)" stroke="var(--card-border)" />
          <text x="174" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--fg)">ঢাল(PQ) = ঢাল(QR)</text>
        </svg>
        <div className="font-mono text-center text-[var(--success)] font-semibold mt-1">
          (x − x₁)/(x₁ − x₂) = (y − y₁)/(y₁ − y₂)
        </div>
      </div>
    </div>
  );
}
