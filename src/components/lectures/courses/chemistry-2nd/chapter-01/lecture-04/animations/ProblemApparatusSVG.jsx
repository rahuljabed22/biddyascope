"use client";

import React from 'react';

export default function ProblemApparatusSVG({ type, data = {} }) {
  const wrapClass = 'my-2.5 w-full max-w-[660px] py-1.5 border-y border-[var(--card-border)]/70';

  if (type === 'mixing-flask') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 198" className="w-full h-auto block" role="img" aria-label="মিশ্রণ ফ্লাস্ক চিত্র">
          <g transform="translate(14, 14)">
            <rect x="0" y="0" width="184" height="44" rx="8" fill="#0ea5e9" fillOpacity="0.12" stroke="#0284c7" strokeWidth="1.5" />
            <text x="12" y="19" fontSize="13" fontWeight="700" fill="var(--fg)">H₂ গ্যাস = 12.45 g</text>
            <text x="12" y="36" fontSize="12" fill="var(--muted)">M = 2.016 → 6.18 mol</text>
          </g>
          <g transform="translate(14, 70)">
            <rect x="0" y="0" width="184" height="44" rx="8" fill="#6366f1" fillOpacity="0.12" stroke="#4f46e5" strokeWidth="1.5" />
            <text x="12" y="19" fontSize="13" fontWeight="700" fill="var(--fg)">N₂ গ্যাস = 60.67 g</text>
            <text x="12" y="36" fontSize="12" fill="var(--muted)">M = 28.01 → 2.17 mol</text>
          </g>
          <g transform="translate(14, 126)">
            <rect x="0" y="0" width="184" height="44" rx="8" fill="#f59e0b" fillOpacity="0.12" stroke="#d97706" strokeWidth="1.5" />
            <text x="12" y="19" fontSize="13" fontWeight="700" fill="var(--fg)">NH₃ গ্যাস = 2.38 g</text>
            <text x="12" y="36" fontSize="12" fill="var(--muted)">M = 17.03 → 0.14 mol</text>
          </g>
          <path d="M 198 36 C 232 36, 228 92, 266 92" fill="none" stroke="#0284c7" strokeWidth="2" />
          <path d="M 198 92 L 266 92" fill="none" stroke="#4f46e5" strokeWidth="2" />
          <path d="M 198 148 C 232 148, 228 96, 266 96" fill="none" stroke="#d97706" strokeWidth="2" />
          <g transform="translate(274, 10)">
            <path d="M 48 6 L 74 6 L 70 20 L 52 20 Z" fill="#b45309" />
            <path d="M 50 20 L 50 44 A 54 54 0 1 0 72 44 L 72 20" fill="#0ea5e9" fillOpacity="0.14" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="2.2" />
            <circle cx="38" cy="84" r="3.5" fill="#0284c7" /><circle cx="56" cy="70" r="3.5" fill="#0284c7" />
            <circle cx="82" cy="78" r="3.5" fill="#0284c7" /><circle cx="92" cy="96" r="3.5" fill="#0284c7" />
            <circle cx="36" cy="112" r="3.5" fill="#0284c7" /><circle cx="70" cy="126" r="3.5" fill="#0284c7" />
            <circle cx="58" cy="104" r="5" fill="#4f46e5" /><circle cx="80" cy="108" r="5" fill="#4f46e5" />
            <circle cx="48" cy="124" r="4.5" fill="#d97706" />
            <text x="61" y="176" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">SATP মিশ্রণ ফ্লাস্ক</text>
          </g>
          <g transform="translate(414, 22)">
            <text x="0" y="16" fontSize="13" fontWeight="700" fill="var(--fg)">মোট মোল n = 8.48 mol</text>
            <rect x="0" y="32" width="208" height="22" rx="5" fill="#0284c7" />
            <rect x="151" y="32" width="53" height="22" fill="#4f46e5" />
            <rect x="204" y="32" width="4" height="22" rx="2" fill="#d97706" />
            <text x="74" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">H₂ : 72.8%</text>
            <text x="177" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">25.5%</text>
            <text x="0" y="82" fontSize="12.5" fontWeight="700" fill="#0284c7">X(H₂) = 0.7282 (হালকা বলে সর্বাধিক!)</text>
            <text x="0" y="106" fontSize="12.5" fontWeight="700" fill="#4f46e5">X(N₂) = 0.2554</text>
            <text x="0" y="130" fontSize="12.5" fontWeight="700" fill="#d97706">X(NH₃) = 0.0165</text>
            <text x="0" y="154" fontSize="12" fill="var(--muted)">মোট যোগফল = 1.000</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'steel-cylinder') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 202" className="w-full h-auto block" role="img" aria-label="স্টিল গ্যাস সিলিন্ডার ও প্রেশার গেজ">
          <g transform="translate(22, 16)">
            <rect x="20" y="8" width="12" height="114" rx="6" fill="var(--card)" stroke="var(--fg)" strokeOpacity="0.6" strokeWidth="1.5" />
            <rect x="23" y="32" width="6" height="90" rx="3" fill="#ef4444" />
            <circle cx="26" cy="126" r="11" fill="#ef4444" stroke="var(--fg)" strokeOpacity="0.6" strokeWidth="1.5" />
            <text x="44" y="38" fontSize="13" fontWeight="700" fill="#ef4444">T = 90°C</text>
            <text x="44" y="56" fontSize="12" fill="var(--muted)">= 363 K</text>
            <text x="8" y="160" fontSize="12" fontWeight="600" fill="var(--muted)">থার্মোমিটার</text>
          </g>
          <g transform="translate(168, 6)">
            <rect x="54" y="8" width="40" height="7" rx="3.5" fill="#d97706" />
            <rect x="66" y="15" width="16" height="15" rx="2" fill="#b45309" />
            <path d="M 82 22 L 122 22 L 122 38" fill="none" stroke="#b45309" strokeWidth="3" />
            <g transform="translate(122, 52)">
              <circle cx="0" cy="0" r="22" fill="var(--card)" stroke="#475569" strokeWidth="2.8" />
              <line x1="0" y1="0" x2="11" y2="-10" stroke="#ef4444" strokeWidth="2.4" />
              <text x="28" y="-4" fontSize="13" fontWeight="800" fill="#ef4444">Pₘ = 25.27 atm</text>
              <text x="28" y="13" fontSize="12" fill="var(--muted)">বোর্ডন প্রেশার গেজ</text>
            </g>
            <path d="M 24 58 Q 24 30 74 30 Q 124 30 124 58 L 124 156 Q 124 166 112 166 L 36 166 Q 24 166 24 156 Z" fill="#64748b" fillOpacity="0.22" stroke="var(--fg)" strokeOpacity="0.7" strokeWidth="2.4" />
            <text x="74" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">V = 10.0 L</text>
            <text x="74" y="79" textAnchor="middle" fontSize="12" fill="var(--muted)">দৃঢ় স্টিল সিলিন্ডার</text>
            <circle cx="44" cy="102" r="4" fill="#0284c7" /><circle cx="72" cy="98" r="4" fill="#0284c7" />
            <circle cx="102" cy="108" r="4" fill="#0284c7" /><circle cx="58" cy="134" r="5" fill="#4f46e5" />
            <circle cx="92" cy="138" r="5" fill="#4f46e5" /><circle cx="76" cy="150" r="4.5" fill="#d97706" />
            <path d="M 48 186 Q 54 170 60 186 M 68 186 Q 74 168 80 186 M 88 186 Q 94 170 100 186" fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <g transform="translate(418, 86)">
            <text x="0" y="0" fontSize="13" fontWeight="700" fill="var(--fg)">আংশিক চাপ (Pᵢ = Xᵢ Pₘ):</text>
            <rect x="0" y="12" width="204" height="24" rx="5" fill="#0ea5e9" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.2" />
            <text x="10" y="29" fontSize="12.5" fontWeight="700" fill="var(--fg)">P(H₂) = 18.40 atm</text>
            <rect x="0" y="42" width="204" height="24" rx="5" fill="#6366f1" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="1.2" />
            <text x="10" y="59" fontSize="12.5" fontWeight="700" fill="var(--fg)">P(N₂) = 6.45 atm</text>
            <rect x="0" y="72" width="204" height="24" rx="5" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="1.2" />
            <text x="10" y="89" fontSize="12.5" fontWeight="700" fill="var(--fg)">P(NH₃) = 0.417 atm</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'humid-barometer') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 184" className="w-full h-auto block" role="img" aria-label="গরমকালের আর্দ্র বায়ু ও ব্যারোমিটার">
          <g transform="translate(14, 12)">
            <rect x="0" y="0" width="286" height="156" rx="12" fill="#38bdf8" fillOpacity="0.12" stroke="var(--card-border)" strokeWidth="1.5" />
            <circle cx="42" cy="36" r="15" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
            <path d="M 102 44 Q 102 30 118 30 Q 126 18 142 24 Q 156 22 160 34 Q 172 36 170 46 Q 170 54 158 54 L 112 54 Q 102 54 102 44 Z" fill="#ffffff" fillOpacity="0.8" stroke="#0ea5e9" strokeWidth="1.4" />
            <circle cx="88" cy="84" r="4.5" fill="#64748b" fillOpacity="0.45" />
            <circle cx="152" cy="82" r="4.5" fill="#64748b" fillOpacity="0.45" />
            <circle cx="212" cy="88" r="4.5" fill="#64748b" fillOpacity="0.45" />
            <path d="M 128 96 Q 134 106 128 110 Q 122 106 128 96 Z" fill="#0284c7" />
            <path d="M 238 60 Q 244 70 238 74 Q 232 70 238 60 Z" fill="#0284c7" />
            <path d="M 74 114 Q 80 124 74 128 Q 68 124 74 114 Z" fill="#0284c7" />
            <text x="143" y="144" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--fg)">গরমকালের বায়ু (25°C) : শুষ্ক বায়ু + জলীয়বাষ্প</text>
          </g>
          <g transform="translate(318, 12)">
            <rect x="24" y="6" width="12" height="118" rx="6" fill="var(--card)" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="1.5" />
            <rect x="27" y="30" width="6" height="94" fill="#64748b" />
            <rect x="10" y="122" width="40" height="16" rx="2" fill="#64748b" fillOpacity="0.45" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="1.4" />
            <text x="30" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">ব্যারোমিটার</text>
          </g>
          <g transform="translate(388, 18)">
            <text x="0" y="18" fontSize="13" fontWeight="700" fill="var(--fg)">বায়ুর মোট চাপ Pₘ = 0.977 atm</text>
            <text x="0" y="44" fontSize="12.5" fontWeight="700" fill="#4f46e5">মোল ভগ্নাংশ X(H₂O) = 0.0287</text>
            <rect x="0" y="66" width="234" height="62" rx="8" fill="#0ea5e9" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.5" />
            <text x="12" y="90" fontSize="12.5" fontWeight="700" fill="var(--fg)">জলীয়বাষ্পের আংশিক চাপ:</text>
            <text x="12" y="114" fontSize="13.5" fontWeight="800" fill="#0284c7">0.0287 × 0.977 = 0.028 atm</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'evacuated-manifold') {
    const { sources = [], targetVol, targetNote, results = [] } = data;
    const isThree = sources.length === 3;
    const h = isThree ? 202 : 190;
    return (
      <div className={wrapClass}>
        <svg viewBox={`0 0 640 ${h}`} className="w-full h-auto block" role="img" aria-label="শূন্য ফ্লাস্কে গ্যাস স্থানান্তর চিত্র">
          {sources.map((s, idx) => {
            const y = isThree ? 12 + idx * 60 : 16 + idx * 84;
            const bh = isThree ? 48 : 70;
            return (
              <g key={idx} transform={`translate(14, ${y})`}>
                <rect x="0" y="0" width="218" height={bh} rx="9" fill={s.color} fillOpacity="0.12" stroke={s.color} strokeWidth="1.6" />
                <text x="12" y={isThree ? 20 : 24} fontSize="13" fontWeight="800" fill={s.color}>{s.title}</text>
                <text x="12" y={isThree ? 38 : 44} fontSize="12.5" fill="var(--fg)">{s.line1}</text>
                {s.line2 && <text x="12" y="61" fontSize="12" fill="var(--muted)">{s.line2}</text>}
                <path
                  d={`M 218 ${bh / 2} C 254 ${bh / 2}, 250 ${h / 2 - y}, 286 ${h / 2 - y}`}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.2"
                />
              </g>
            );
          })}
          {/* Evacuated receiving flask */}
          <g transform={`translate(302, ${h / 2 - 74})`}>
            <path d="M 48 6 L 48 30 A 50 50 0 1 0 70 30 L 70 6" fill="#14b8a6" fillOpacity="0.12" stroke="var(--fg)" strokeOpacity="0.7" strokeWidth="2.2" />
            <rect x="44" y="3" width="30" height="5" rx="2" fill="var(--card)" stroke="var(--fg)" strokeOpacity="0.6" strokeWidth="1.2" />
            <text x="59" y="84" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">{targetVol}</text>
            <text x="59" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">{targetNote || 'শূন্য ফ্লাস্ক'}</text>
          </g>
          {/* Right readout */}
          <g transform="translate(438, 18)">
            <rect x="0" y="0" width="188" height={h - 36} rx="10" fill="#14b8a6" fillOpacity="0.10" stroke="#0d9488" strokeWidth="1.6" />
            {results.map((r, i) => (
              <text
                key={i}
                x="12"
                y={28 + i * 28}
                fontSize={r.bold ? '13.5' : '12.5'}
                fontWeight={r.bold ? '800' : '600'}
                fill={r.color || 'var(--fg)'}
              >
                {r.text}
              </text>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'stp-transfer') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 192" className="w-full h-auto block" role="img" aria-label="STP অক্সিজেন থেকে ২০ লিটার পাত্রে আংশিক চাপ">
          <g transform="translate(16, 14)">
            <rect x="12" y="18" width="124" height="126" rx="10" fill="#0ea5e9" fillOpacity="0.14" stroke="#0284c7" strokeWidth="2" />
            <text x="74" y="46" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284c7">STP-তে O₂</text>
            <text x="74" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--fg)">V = 16.8 L</text>
            <text x="74" y="92" textAnchor="middle" fontSize="12" fill="var(--muted)">(0°C, 1 atm)</text>
            <rect x="22" y="106" width="104" height="28" rx="6" fill="#0284c7" />
            <text x="74" y="125" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">n = 0.75 mol</text>
          </g>
          <path d="M 156 84 L 228 84" fill="none" stroke="#0284c7" strokeWidth="2.6" />
          <polygon points="226,78 238,84 226,90" fill="#0284c7" />
          <text x="196" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">0.75 mol O₂</text>
          <g transform="translate(246, 14)">
            <rect x="8" y="18" width="152" height="126" rx="16" fill="#6366f1" fillOpacity="0.10" stroke="var(--fg)" strokeOpacity="0.7" strokeWidth="2.2" />
            <text x="84" y="64" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--fg)">V = 20 L পাত্র</text>
            <text x="84" y="88" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ef4444">T = 27°C = 300 K</text>
            <text x="84" y="116" textAnchor="middle" fontSize="12" fill="var(--muted)">N₂ ও O₂ মিশ্রণ</text>
          </g>
          <g transform="translate(422, 18)">
            <rect x="0" y="0" width="204" height="58" rx="7" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="1.3" />
            <text x="10" y="22" fontSize="12.5" fontWeight="800" fill="#b45309">ফাঁদ: মোট চাপ 1 atm লাগবে না!</text>
            <text x="10" y="44" fontSize="12" fill="var(--fg)">সরাসরি P(O₂) = nRT / V</text>
            <rect x="0" y="70" width="204" height="70" rx="8" fill="#0ea5e9" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.6" />
            <text x="12" y="96" fontSize="12.5" fontWeight="700" fill="var(--fg)">O₂-এর আংশিক চাপ:</text>
            <text x="12" y="124" fontSize="14" fontWeight="800" fill="#0284c7">P(O₂) = 0.9225 atm</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'pneumatic-trough') {
    const { gas, v1, tempC, pTotal, f, pDry, p2, v2, mass, unitTrap } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 206" className="w-full h-auto block" role="img" aria-label="পানির ওপর গ্যাস সংগ্রহের ল্যাব চিত্র">
          {/* Realistic Pneumatic Trough */}
          <g transform="translate(14, 8)">
            <path d="M 18 130 L 18 178 L 204 178 L 204 130" fill="none" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="2.2" />
            <path d="M 20 142 Q 52 138 84 142 T 148 142 T 202 142 L 202 176 L 20 176 Z" fill="#38bdf8" fillOpacity="0.45" />
            <path d="M 52 158 L 52 20 Q 52 10 66 10 L 138 10 Q 152 10 152 20 L 152 158" fill="var(--card)" fillOpacity="0.35" stroke="var(--fg)" strokeOpacity="0.72" strokeWidth="2.2" />
            <path d="M 54 118 Q 78 114 102 118 T 150 118 L 150 158 L 54 158 Z" fill="#0ea5e9" fillOpacity="0.48" />
            <path d="M 74 112 Q 70 104 74 96 M 102 112 Q 98 104 102 96 M 130 112 Q 126 104 130 96" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <text x="102" y="50" textAnchor="middle" fontSize="13" fontWeight="800" fill="#059669">{gas} + জলীয়বাষ্প</text>
            <text x="102" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--fg)">V₁ = {v1}</text>
            <text x="176" y="88" fontSize="12" fontWeight="700" fill="#ef4444">{tempC}°C</text>
            <text x="112" y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">আর্দ্র সংগ্রহ: {pTotal}</text>
          </g>
          {/* Subtraction Panel */}
          <g transform="translate(234, 16)">
            <rect x="0" y="0" width="212" height="162" rx="10" fill={unitTrap ? '#f59e0b' : '#0ea5e9'} fillOpacity="0.10" stroke={unitTrap ? '#d97706' : '#0284c7'} strokeWidth="1.6" />
            <text x="106" y="22" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={unitTrap ? '#b45309' : 'var(--fg)'}>
              {unitTrap ? 'আগে atm → kPa, পরে বিয়োগ!' : 'জলীয়বাষ্পের চাপ বাদ দাও:'}
            </text>
            <text x="12" y="48" fontSize="12" fill="var(--fg)">মোট চাপ = {unitTrap || pTotal}</text>
            <text x="12" y="70" fontSize="12" fill="#0284c7">(−) বাষ্পচাপ f = {f}</text>
            <line x1="12" y1="82" x2="200" y2="82" stroke="var(--fg)" strokeOpacity="0.35" strokeWidth="1.2" />
            <text x="12" y="106" fontSize="13" fontWeight="800" fill="#059669">শুষ্ক P₁ = {pDry}</text>
            <text x="12" y="134" fontSize="12" fill="var(--muted)">STP প্রমাণ P₂ = {p2}</text>
          </g>
          <path d="M 450 96 L 472 96" fill="none" stroke="#059669" strokeWidth="2.4" />
          <polygon points="470,90 482,96 470,102" fill="#059669" />
          {/* Dry STP Result */}
          <g transform="translate(486, 18)">
            <rect x="0" y="0" width="142" height="158" rx="10" fill="#10b981" fillOpacity="0.13" stroke="#059669" strokeWidth="1.8" />
            <text x="71" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#059669">STP-তে শুষ্ক {gas}</text>
            <text x="71" y="48" textAnchor="middle" fontSize="12" fill="var(--muted)">T₂ = 273 K</text>
            <line x1="14" y1="62" x2="128" y2="62" stroke="#059669" strokeOpacity="0.35" strokeWidth="1.2" />
            <text x="71" y="92" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--fg)">V₂ = {v2}</text>
            {mass && <text x="71" y="128" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#059669">ভর = {mass}</text>}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'pneumatic-reverse') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 202" className="w-full h-auto block" role="img" aria-label="উল্টো পদ্ধতিতে জলীয়বাষ্পের চাপ নির্ণয়">
          <g transform="translate(14, 16)">
            <rect x="0" y="0" width="160" height="158" rx="10" fill="#7c3aed" fillOpacity="0.12" stroke="#7c3aed" strokeWidth="1.8" />
            <text x="80" y="24" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#7c3aed">ধাপ ১: জানা STP</text>
            <text x="80" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--fg)">V₂ = 92 mL</text>
            <text x="80" y="78" textAnchor="middle" fontSize="12.5" fill="var(--fg)">P₂ = 760 mm(Hg)</text>
            <text x="80" y="102" textAnchor="middle" fontSize="12.5" fill="var(--fg)">T₂ = 273 K</text>
            <text x="80" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7c3aed">→ শুষ্ক P₁ = 737.62</text>
          </g>
          <path d="M 180 94 L 210 94" fill="none" stroke="#7c3aed" strokeWidth="2.5" />
          <polygon points="208,88 220,94 208,100" fill="#7c3aed" />
          <g transform="translate(226, 8)">
            <path d="M 14 130 L 14 176 L 190 176 L 190 130" fill="none" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="2.2" />
            <path d="M 16 142 Q 52 138 92 142 T 188 142 L 188 174 L 16 174 Z" fill="#38bdf8" fillOpacity="0.45" />
            <path d="M 46 156 L 46 20 Q 46 10 60 10 L 132 10 Q 146 10 146 20 L 146 156" fill="var(--card)" fillOpacity="0.35" stroke="var(--fg)" strokeOpacity="0.72" strokeWidth="2.2" />
            <path d="M 48 118 Q 74 114 98 118 T 144 118 L 144 156 L 48 156 Z" fill="#0ea5e9" fillOpacity="0.48" />
            <text x="96" y="48" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--fg)">V₁ = 100 mL</text>
            <text x="96" y="72" textAnchor="middle" fontSize="12" fill="#ef4444" fontWeight="800">অজানা f = ?</text>
            <text x="166" y="84" fontSize="12" fontWeight="700" fill="#0284c7">15°C</text>
            <text x="102" y="192" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">মোট = 750 mm(Hg)</text>
          </g>
          <g transform="translate(432, 20)">
            <rect x="0" y="0" width="194" height="152" rx="10" fill="#ef4444" fillOpacity="0.10" stroke="#dc2626" strokeWidth="1.6" />
            <text x="97" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">ধাপ ২: অজানা f</text>
            <text x="12" y="56" fontSize="12.5" fill="var(--fg)">750 − 737.62</text>
            <rect x="16" y="96" width="162" height="36" rx="7" fill="#dc2626" />
            <text x="97" y="119" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">f = 12.38 mm(Hg)</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'stopcock-bulbs') {
    const { left, right, centerTop, centerBottom, panelTitle, panelLines = [], accent = '#0d9488' } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 198" className="w-full h-auto block" role="img" aria-label="স্টপকক যুক্ত দুটি গ্যাস পাত্র">
          {/* Left Chamber */}
          <g transform="translate(14, 16)">
            <rect x="0" y="8" width="138" height="122" rx="16" fill="#0ea5e9" fillOpacity="0.13" stroke="#0284c7" strokeWidth="2.2" />
            <text x="69" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0284c7">{left.title}</text>
            {left.lines.map((l, i) => (
              <text key={i} x="69" y={58 + i * 21} textAnchor="middle" fontSize="12" fontWeight={i === 0 ? '700' : '500'} fill="var(--fg)">{l}</text>
            ))}
            {left.foot && <text x="69" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">{left.foot}</text>}
          </g>
          {/* Center Stop-cock */}
          <g transform="translate(152, 72)">
            <rect x="0" y="4" width="82" height="16" fill="#94a3b8" fillOpacity="0.2" stroke="var(--fg)" strokeOpacity="0.65" strokeWidth="2" />
            <rect x="32" y="-12" width="18" height="48" rx="5" fill="#f59e0b" fillOpacity="0.34" stroke="#b45309" strokeWidth="1.8" />
            <text x="41" y="-20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">{centerTop || 'স্টপকক'}</text>
            {centerBottom && <text x="41" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">{centerBottom}</text>}
          </g>
          {/* Right Chamber */}
          <g transform="translate(234, 16)">
            <rect x="0" y="8" width="138" height="122" rx="16" fill="#10b981" fillOpacity="0.13" stroke="#059669" strokeWidth="2.2" />
            <text x="69" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#059669">{right.title}</text>
            {right.lines.map((l, i) => (
              <text key={i} x="69" y={58 + i * 21} textAnchor="middle" fontSize="12" fontWeight={i === 0 ? '700' : '500'} fill="var(--fg)">{l}</text>
            ))}
            {right.foot && <text x="69" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">{right.foot}</text>}
          </g>
          {/* Right Summary Panel */}
          <g transform="translate(388, 16)">
            <rect x="0" y="0" width="238" height="164" rx="10" fill={accent} fillOpacity="0.10" stroke={accent} strokeWidth="1.6" />
            <text x="12" y="24" fontSize="12.5" fontWeight="800" fill={accent}>{panelTitle}</text>
            {panelLines.map((pl, idx) => (
              <text
                key={idx}
                x="12"
                y={50 + idx * 26}
                fontSize={pl.bold ? '13' : '12'}
                fontWeight={pl.bold ? '800' : '600'}
                fill={pl.color || 'var(--fg)'}
              >
                {pl.text}
              </text>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'heated-tank') {
    const { feeds = [], stage1, stage2, extraNote } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 204" className="w-full h-auto block" role="img" aria-label="তাপমাত্রা বৃদ্ধিতে মিশ্রণের চাপ পরিবর্তন">
          {feeds.map((f, i) => (
            <g key={i} transform={`translate(12, ${14 + i * (feeds.length === 2 ? 78 : 56)})`}>
              <rect x="0" y="0" width="186" height={feeds.length === 2 ? 64 : 44} rx="8" fill={f.color} fillOpacity="0.12" stroke={f.color} strokeWidth="1.5" />
              <text x="10" y="19" fontSize="12.5" fontWeight="800" fill={f.color}>{f.title}</text>
              <text x="10" y="37" fontSize="12" fill="var(--fg)">{f.sub}</text>
              {f.sub2 && <text x="10" y="54" fontSize="11.5" fill="var(--muted)">{f.sub2}</text>}
            </g>
          ))}
          <path d="M 202 96 L 236 96" fill="none" stroke="#0284c7" strokeWidth="2.4" />
          <polygon points="234,90 246,96 234,102" fill="#0284c7" />
          <g transform="translate(252, 20)">
            <rect x="0" y="18" width="130" height="122" rx="14" fill="#0ea5e9" fillOpacity="0.12" stroke="#0284c7" strokeWidth="2" />
            <text x="65" y="44" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0284c7">{stage1.title}</text>
            <text x="65" y="68" textAnchor="middle" fontSize="12" fill="var(--fg)">{stage1.vol}</text>
            <rect x="10" y="88" width="110" height="34" rx="6" fill="#0284c7" />
            <text x="65" y="110" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">{stage1.val}</text>
          </g>
          <path d="M 388 96 L 434 96" fill="none" stroke="#ef4444" strokeWidth="2.6" />
          <polygon points="432,90 444,96 432,102" fill="#ef4444" />
          <text x="412" y="82" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ef4444">তাপ দাও</text>
          <g transform="translate(450, 18)">
            <rect x="0" y="18" width="176" height="122" rx="14" fill="#ef4444" fillOpacity="0.11" stroke="#dc2626" strokeWidth="2" />
            <text x="88" y="44" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#dc2626">{stage2.title}</text>
            <text x="88" y="66" textAnchor="middle" fontSize="12" fill="var(--fg)">{stage2.sub}</text>
            <rect x="14" y="82" width="148" height="36" rx="6" fill="#dc2626" />
            <text x="88" y="105" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{stage2.val}</text>
            <path d="M 54 162 Q 62 144 70 162 M 80 162 Q 88 142 96 162 M 106 162 Q 114 144 122 162" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
            {extraNote && <text x="88" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">{extraNote}</text>}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'race-lanes') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 192" className="w-full h-auto block" role="img" aria-label="তিন জোড়া গ্যাসের ব্যাপন হারের তুলনা">
          <text x="14" y="18" fontSize="12.5" fontWeight="800" fill="var(--fg)">হালকা গ্যাস সবসময় দ্রুততর (r ∝ 1/√M):</text>
          <g transform="translate(14, 28)">
            <rect x="0" y="0" width="612" height="44" rx="8" fill="#0ea5e9" fillOpacity="0.09" stroke="#0284c7" strokeWidth="1.3" />
            <text x="12" y="27" fontSize="12.5" fontWeight="800" fill="#0284c7">(ক) Kr বনাম O₂</text>
            <rect x="144" y="8" width="150" height="11" rx="5" fill="#64748b" />
            <text x="302" y="18" fontSize="11.5" fill="var(--muted)">Kr (83.8): 1.00</text>
            <rect x="144" y="25" width="243" height="11" rx="5" fill="#0284c7" />
            <text x="395" y="35" fontSize="12" fontWeight="800" fill="#0284c7">O₂ (32): 1.62 গুণ দ্রুত!</text>
          </g>
          <g transform="translate(14, 82)">
            <rect x="0" y="0" width="612" height="44" rx="8" fill="#6366f1" fillOpacity="0.09" stroke="#4f46e5" strokeWidth="1.3" />
            <text x="12" y="27" fontSize="12.5" fontWeight="800" fill="#4f46e5">(খ) N₂ বনাম C₂H₂</text>
            <rect x="144" y="8" width="196" height="11" rx="5" fill="#64748b" />
            <text x="348" y="18" fontSize="11.5" fill="var(--muted)">N₂ (28): 1.00</text>
            <rect x="144" y="25" width="205" height="11" rx="5" fill="#4f46e5" />
            <text x="357" y="35" fontSize="12" fontWeight="800" fill="#4f46e5">C₂H₂ (26): 1.04 গুণ দ্রুত!</text>
          </g>
          <g transform="translate(14, 136)">
            <rect x="0" y="0" width="612" height="44" rx="8" fill="#10b981" fillOpacity="0.09" stroke="#059669" strokeWidth="1.3" />
            <text x="12" y="27" fontSize="12.5" fontWeight="800" fill="#059669">(গ) H₂ বনাম O₂</text>
            <rect x="144" y="8" width="64" height="11" rx="5" fill="#64748b" />
            <text x="216" y="18" fontSize="11.5" fill="var(--muted)">O₂ (32): 1.00</text>
            <rect x="144" y="25" width="256" height="11" rx="5" fill="#059669" />
            <text x="408" y="35" fontSize="12" fontWeight="800" fill="#059669">H₂ (2): ঠিক 4 গুণ দ্রুত!</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'isotope-membrane') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 182" className="w-full h-auto block" role="img" aria-label="নিয়ন আইসোটোপ সচ্ছিদ্র পর্দা ব্যাপন">
          <rect x="14" y="16" width="612" height="142" rx="12" fill="var(--card)" fillOpacity="0.4" stroke="var(--fg)" strokeOpacity="0.55" strokeWidth="1.8" />
          <text x="86" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--fg)">প্রাকৃতিক Ne</text>
          <circle cx="54" cy="70" r="10" fill="#0284c7" /><text x="54" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">20</text>
          <circle cx="110" cy="92" r="11" fill="#4f46e5" /><text x="110" y="96" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">21</text>
          <circle cx="64" cy="122" r="12" fill="#d97706" /><text x="64" y="126" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">22</text>
          <rect x="166" y="18" width="14" height="138" fill="#94a3b8" fillOpacity="0.35" stroke="#64748b" strokeDasharray="5 5" />
          <text x="173" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--muted)">সচ্ছিদ্র পর্দা</text>
          <g transform="translate(196, 38)">
            <line x1="0" y1="12" x2="246" y2="12" stroke="#0284c7" strokeWidth="2.8" strokeDasharray="6 4" />
            <circle cx="256" cy="12" r="12" fill="#0284c7" /><text x="256" y="16" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">²⁰Ne</text>
            <text x="278" y="17" fontSize="12.5" fontWeight="800" fill="#0284c7">1.05 (সর্বাধিক!)</text>
          </g>
          <g transform="translate(196, 78)">
            <line x1="0" y1="12" x2="210" y2="12" stroke="#4f46e5" strokeWidth="2.8" strokeDasharray="6 4" />
            <circle cx="220" cy="12" r="12" fill="#4f46e5" /><text x="220" y="16" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">²¹Ne</text>
            <text x="242" y="17" fontSize="12.5" fontWeight="800" fill="#4f46e5">1.02 (দ্বিতীয়)</text>
          </g>
          <g transform="translate(196, 118)">
            <line x1="0" y1="12" x2="176" y2="12" stroke="#d97706" strokeWidth="2.8" strokeDasharray="6 4" />
            <circle cx="186" cy="12" r="12" fill="#d97706" /><text x="186" y="16" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">²²Ne</text>
            <text x="208" y="17" fontSize="12.5" fontWeight="800" fill="#b45309">1.00 (ভিত্তি)</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'pinhole-stopwatch') {
    const { top, bottom, formula, calc, ans, ansColor = '#0284c7' } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 192" className="w-full h-auto block" role="img" aria-label="সূক্ষ্ম ছিদ্রপথে অনুব্যাপন ও স্টপওয়াচ চিত্র">
          {[top, bottom].map((row, idx) => (
            <g key={idx} transform={`translate(14, ${12 + idx * 92})`}>
              <rect x="0" y="4" width="174" height="64" rx="10" fill={row.color} fillOpacity="0.13" stroke={row.color} strokeWidth="2" />
              <text x="87" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill={row.color}>{row.title}</text>
              <text x="87" y="50" textAnchor="middle" fontSize="12" fill="var(--fg)">{row.sub}</text>
              <rect x="174" y="4" width="8" height="24" fill="#475569" />
              <rect x="174" y="44" width="8" height="24" fill="#475569" />
              <circle cx="194" cy="36" r="3" fill={row.color} /><circle cx="208" cy="34" r="3" fill={row.color} /><circle cx="222" cy="39" r="3" fill={row.color} />
              <g transform="translate(262, 36)">
                <circle cx="0" cy="0" r="22" fill="var(--card)" stroke={row.color} strokeWidth="2.2" />
                <line x1="0" y1="0" x2={idx === 0 ? 7 : 11} y2={idx === 0 ? -11 : 7} stroke={row.color} strokeWidth="2.2" />
                <text x="30" y="-4" fontSize="13" fontWeight="800" fill={row.color}>{row.time}</text>
                <text x="30" y="14" fontSize="12" fill="var(--muted)">{row.note}</text>
              </g>
            </g>
          ))}
          <g transform="translate(454, 18)">
            <rect x="0" y="0" width="172" height="150" rx="10" fill={ansColor} fillOpacity="0.10" stroke={ansColor} strokeWidth="1.6" />
            <text x="86" y="28" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--fg)">সমআয়তন সূত্র:</text>
            <text x="86" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ansColor}>{formula}</text>
            <text x="86" y="78" textAnchor="middle" fontSize="12" fill="var(--muted)">{calc}</text>
            <rect x="12" y="96" width="148" height="36" rx="7" fill={ansColor} />
            <text x="86" y="119" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">{ans}</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'nozzle-ratio') {
    const { top, bottom, eq1, eq2, ans, ansColor = '#0284c7' } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 182" className="w-full h-auto block" role="img" aria-label="নিঃসরণ হারের অনুপাত চিত্র">
          {[top, bottom].map((row, idx) => (
            <g key={idx} transform={`translate(14, ${14 + idx * 84})`}>
              <rect x="0" y="4" width="148" height="58" rx="10" fill={row.color} fillOpacity="0.14" stroke={row.color} strokeWidth="2" />
              <text x="74" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill={row.color}>{row.title}</text>
              <text x="74" y="48" textAnchor="middle" fontSize="12" fill="var(--fg)">{row.sub}</text>
              <rect x="148" y="4" width="8" height="20" fill="#475569" />
              <rect x="148" y="42" width="8" height="20" fill="#475569" />
              <line x1="164" y1="33" x2={164 + row.barLen} y2="33" stroke={row.color} strokeWidth="4" />
              <polygon points={`${162 + row.barLen},27 ${174 + row.barLen},33 ${162 + row.barLen},39`} fill={row.color} />
              <text x={164 + row.barLen / 2} y="22" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={row.color}>{row.rateLabel}</text>
            </g>
          ))}
          <g transform="translate(442, 18)">
            <rect x="0" y="0" width="184" height="142" rx="10" fill={ansColor} fillOpacity="0.10" stroke={ansColor} strokeWidth="1.6" />
            <text x="92" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--fg)">{eq1}</text>
            <text x="92" y="58" textAnchor="middle" fontSize="12" fill="var(--muted)">{eq2}</text>
            <rect x="14" y="84" width="156" height="38" rx="7" fill={ansColor} />
            <text x="92" y="108" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">{ans}</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'syringe-effusion') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 194" className="w-full h-auto block" role="img" aria-label="অসম আয়তনের গ্যাস সিরিঞ্জ নিঃসরণ">
          <g transform="translate(14, 14)">
            <rect x="0" y="22" width="10" height="24" rx="2" fill="#64748b" />
            <rect x="10" y="31" width="20" height="6" fill="#64748b" />
            <rect x="30" y="8" width="170" height="52" rx="6" fill="#10b981" fillOpacity="0.14" stroke="#059669" strokeWidth="2" />
            <polygon points="200,26 218,32 218,36 200,42" fill="#059669" />
            <text x="115" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#059669">হাইড্রোকার্বন: 180 mL</text>
            <text x="115" y="48" textAnchor="middle" fontSize="12" fill="var(--fg)">সময় t₁ = 15 মিনিট</text>
            <rect x="230" y="12" width="176" height="44" rx="7" fill="#10b981" fillOpacity="0.14" stroke="#059669" strokeWidth="1.4" />
            <text x="318" y="30" textAnchor="middle" fontSize="12" fill="var(--muted)">r₁ = 180 / 15</text>
            <text x="318" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill="#059669">= 12 mL/min</text>
          </g>
          <g transform="translate(14, 104)">
            <rect x="0" y="22" width="10" height="24" rx="2" fill="#64748b" />
            <rect x="10" y="31" width="20" height="6" fill="#64748b" />
            <rect x="30" y="8" width="170" height="52" rx="6" fill="#6366f1" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="2" />
            <polygon points="200,26 218,32 218,36 200,42" fill="#4f46e5" />
            <text x="115" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#4f46e5">SO₂ গ্যাস: 120 mL</text>
            <text x="115" y="48" textAnchor="middle" fontSize="12" fill="var(--fg)">সময় t₂ = 20 মি. (M=64)</text>
            <rect x="230" y="12" width="176" height="44" rx="7" fill="#6366f1" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="1.4" />
            <text x="318" y="30" textAnchor="middle" fontSize="12" fill="var(--muted)">r₂ = 120 / 20</text>
            <text x="318" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4f46e5">= 6 mL/min</text>
          </g>
          <g transform="translate(438, 22)">
            <rect x="0" y="0" width="188" height="148" rx="10" fill="#10b981" fillOpacity="0.11" stroke="#059669" strokeWidth="1.6" />
            <text x="94" y="28" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#059669">r₁ / r₂ = 12 / 6 = 2</text>
            <text x="94" y="56" textAnchor="middle" fontSize="12.5" fill="var(--fg)">2 = √(64 / M₁)</text>
            <text x="94" y="80" textAnchor="middle" fontSize="12" fill="var(--muted)">M₁ = 64 / 4</text>
            <rect x="16" y="96" width="156" height="36" rx="7" fill="#059669" />
            <text x="94" y="119" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">M₁ = 16 (CH₄)</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'smoke-tube') {
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 198" className="w-full h-auto block" role="img" aria-label="২৫ সেমি কাচনলে HCl ও NH3 সাদা ধোঁয়ার বলয়">
          <text x="320" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">২৫ cm কাচনল: ভারী HCl (M=36.5) বনাম হালকা NH₃ (M=17)</text>
          <g transform="translate(0, 10)">
            <rect x="44" y="40" width="26" height="52" rx="4" fill="#b45309" />
            <ellipse cx="76" cy="66" rx="11" ry="22" fill="#fecaca" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="570" y="40" width="26" height="52" rx="4" fill="#b45309" />
            <ellipse cx="564" cy="66" rx="11" ry="22" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <rect x="70" y="42" width="500" height="48" fill="#0ea5e9" fillOpacity="0.08" stroke="var(--fg)" strokeOpacity="0.7" strokeWidth="2.2" />
            <ellipse cx="273" cy="66" rx="10" ry="23" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="92" y1="66" x2="254" y2="66" stroke="#ef4444" strokeWidth="2.6" />
            <polygon points="252,60 264,66 252,72" fill="#ef4444" />
            <line x1="548" y1="66" x2="292" y2="66" stroke="#0284c7" strokeWidth="2.6" />
            <polygon points="294,60 282,66 294,72" fill="#0284c7" />
            <text x="273" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--fg)">সাদা ধোঁয়া (NH₄Cl)</text>
            <line x1="70" y1="112" x2="273" y2="112" stroke="#dc2626" strokeWidth="2" />
            <line x1="273" y1="94" x2="273" y2="120" stroke="var(--fg)" strokeWidth="2" />
            <line x1="273" y1="112" x2="570" y2="112" stroke="#0284c7" strokeWidth="2" />
            <text x="172" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">x = 10.14 cm (বাঁ দিক থেকে)</text>
            <text x="422" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284c7">25 − x = 14.86 cm</text>
            <text x="320" y="168" textAnchor="middle" fontSize="12" fill="var(--muted)">ভারী HCl ধীরে চলে বলে ধোঁয়ার বলয় HCl-এর কাছাকাছি জমে!</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'dual-tanks') {
    const { tanks = [] } = data;
    return (
      <div className={wrapClass}>
        <svg viewBox="0 0 640 190" className="w-full h-auto block" role="img" aria-label="একাধিক গ্যাস পাত্র তুলনা চিত্র">
          {tanks.map((t, i) => {
            const w = tanks.length === 3 ? 196 : 296;
            const gap = 14;
            const x = 14 + i * (w + gap);
            return (
              <g key={i} transform={`translate(${x}, 14)`}>
                <rect x="0" y="0" width={w} height="158" rx="12" fill={t.color} fillOpacity="0.11" stroke={t.color} strokeWidth="2" />
                <text x={w / 2} y="26" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={t.color}>{t.title}</text>
                {t.lines.map((l, j) => (
                  <text key={j} x={w / 2} y={52 + j * 21} textAnchor="middle" fontSize="12" fill="var(--fg)">{l}</text>
                ))}
                <rect x="16" y="112" width={w - 32} height="34" rx="7" fill={t.color} />
                <text x={w / 2} y="134" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">{t.badge}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return null;
}
