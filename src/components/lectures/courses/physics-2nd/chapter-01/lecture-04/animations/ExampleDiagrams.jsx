"use client";

import React from 'react';

export function Ex1Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 500 130" className="w-full max-w-[500px] h-auto" role="img" aria-label="উৎসের তাপমাত্রা বাড়িয়ে দক্ষতা ৫০ থেকে ৬০ শতাংশে উন্নীতকরণ">
        {/* Case 1 */}
        <rect x="12" y="12" width="180" height="28" rx="6" fill="rgba(239,68,68,0.14)" stroke="#ef4444" strokeWidth="1.8" />
        <text x="102" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">উৎস T₁ = 600 K</text>
        <line x1="102" y1="40" x2="102" y2="86" stroke="#f59e0b" strokeWidth="3.5" />
        <polygon points="102,88 97,79 107,79" fill="#f59e0b" />
        <circle cx="102" cy="64" r="16" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
        <text x="102" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">50%</text>
        <rect x="12" y="90" width="180" height="28" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" strokeWidth="1.8" />
        <text x="102" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">গ্রাহক T₂ = 300 K</text>

        {/* Transition Arrow */}
        <line x1="205" y1="64" x2="290" y2="64" stroke="var(--success)" strokeWidth="3" />
        <polygon points="295,64 285,58 285,70" fill="var(--success)" />
        <text x="248" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--success)">ΔT₁ = +150 K</text>

        {/* Case 2 */}
        <rect x="306" y="12" width="182" height="28" rx="6" fill="rgba(239,68,68,0.22)" stroke="#ef4444" strokeWidth="2" />
        <text x="397" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">নতুন উৎস T₁′ = 750 K</text>
        <line x1="397" y1="40" x2="397" y2="86" stroke="#10b981" strokeWidth="3.5" />
        <polygon points="397,88 392,79 402,79" fill="#10b981" />
        <circle cx="397" cy="64" r="16" fill="var(--card)" stroke="#10b981" strokeWidth="2" />
        <text x="397" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">60%</text>
        <rect x="306" y="90" width="182" height="28" rx="6" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" strokeWidth="1.8" />
        <text x="397" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">গ্রাহক T₂ = 300 K (স্থির)</text>
      </svg>
    </div>
  );
}

export function Ex2Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 500 130" className="w-full max-w-[500px] h-auto" role="img" aria-label="গ্রাহকের তাপমাত্রা ৬২ কেলভিন কমালে দক্ষতা দ্বিগুণ">
        <rect x="12" y="12" width="182" height="28" rx="6" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1.8" />
        <text x="103" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">উৎস T₁ (স্থির)</text>
        <line x1="103" y1="40" x2="103" y2="86" stroke="var(--primary)" strokeWidth="3.5" />
        <circle cx="103" cy="64" r="16" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
        <text x="103" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">η=1/6</text>
        <rect x="12" y="90" width="182" height="28" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.8" />
        <text x="103" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">গ্রাহক T₂</text>

        <line x1="205" y1="104" x2="290" y2="104" stroke="#3b82f6" strokeWidth="3" />
        <polygon points="295,104 285,98 285,110" fill="#3b82f6" />
        <text x="248" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">−62 K হ্রাস</text>

        <rect x="306" y="12" width="182" height="28" rx="6" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1.8" />
        <text x="397" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">উৎস T₁ = 372 K</text>
        <line x1="397" y1="40" x2="397" y2="86" stroke="#10b981" strokeWidth="3.5" />
        <circle cx="397" cy="64" r="16" fill="var(--card)" stroke="#10b981" strokeWidth="2" />
        <text x="397" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">η=1/3</text>
        <rect x="306" y="90" width="182" height="28" rx="6" fill="rgba(59,130,246,0.24)" stroke="#3b82f6" strokeWidth="2" />
        <text x="397" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">T₂ − 62 = 248 K</text>
      </svg>
    </div>
  );
}

export function Ex3Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 500 138" className="w-full max-w-[500px] h-auto" role="img" aria-label="উৎস ও গ্রাহকের গ্যাস সিলিন্ডার থেকে তাপমাত্রার অনুপাত">
        {/* Source Gas Cylinder */}
        <rect x="16" y="16" width="166" height="106" rx="10" fill="rgba(239,68,68,0.14)" stroke="#ef4444" strokeWidth="2" />
        <text x="99" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444">উৎস আধার (T₁)</text>
        <text x="99" y="60" textAnchor="middle" fontSize="12" fill="var(--fg)">P₁ = 4 atm, V₁ = 200 L</text>
        <text x="99" y="80" textAnchor="middle" fontSize="12" fill="var(--fg)">n₁ = 100 mol</text>
        <text x="99" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">T₁ = P₁V₁ / (n₁R)</text>

        {/* Carnot Engine middle */}
        <line x1="182" y1="69" x2="218" y2="69" stroke="#ef4444" strokeWidth="4" />
        <circle cx="250" cy="69" r="30" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.4" />
        <text x="250" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--fg)">কার্নো ইঞ্জিন</text>
        <text x="250" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">η = 75%</text>
        <line x1="282" y1="69" x2="318" y2="69" stroke="#3b82f6" strokeWidth="4" />

        {/* Sink Gas Cylinder */}
        <rect x="318" y="16" width="166" height="106" rx="10" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" strokeWidth="2" />
        <text x="401" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">গ্রাহক আধার (T₂)</text>
        <text x="401" y="60" textAnchor="middle" fontSize="12" fill="var(--fg)">P₂ = 2 atm, V₂ = 200 L</text>
        <text x="401" y="80" textAnchor="middle" fontSize="12" fill="var(--fg)">n₂ = 200 mol</text>
        <text x="401" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">T₂ / T₁ = 1/4</text>
      </svg>
    </div>
  );
}

export function Ex4Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 540 165" className="w-full max-w-[540px] h-auto" role="img" aria-label="তাপ ইঞ্জিনের বর্জিত তাপ দিয়ে দ্বিতীয় সিলিন্ডারে গ্যাস প্রসারণ">
        <rect x="14" y="14" width="132" height="34" rx="8" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="2" />
        <text x="80" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">উৎস (Q₁ = 4000 J)</text>

        <line x1="80" y1="48" x2="80" y2="73" stroke="#ef4444" strokeWidth="4.5" />
        <polygon points="80,76 74,66 86,66" fill="#ef4444" />

        <circle cx="80" cy="100" r="24" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.4" />
        <text x="80" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">ইঞ্জিন</text>

        <line x1="104" y1="100" x2="154" y2="100" stroke="#10b981" strokeWidth="4" />
        <polygon points="158,100 148,94 148,106" fill="#10b981" />
        <text x="164" y="96" fontSize="12" fontWeight="700" fill="#10b981">W = 1500 J</text>
        <text x="164" y="112" fontSize="12" fill="var(--muted)">দক্ষতা η = 37.5%</text>

        <path d="M 80 124 L 80 148 L 354 148 L 354 128" fill="none" stroke="#f59e0b" strokeWidth="4.2" />
        <polygon points="354,124 348,134 360,134" fill="#f59e0b" />
        <text x="218" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f59e0b">বর্জিত তাপ Q₂ = W′ + ΔU′ ━━▶</text>

        <rect x="308" y="56" width="92" height="68" fill="rgba(59,130,246,0.16)" />
        <path d="M 308 24 L 308 124 L 400 124 L 400 24" fill="none" stroke="var(--fg)" strokeWidth="3" />
        <rect x="311" y="48" width="86" height="10" rx="2" fill="var(--muted)" />
        <rect x="351" y="14" width="6" height="34" fill="var(--muted)" />
        <line x1="378" y1="44" x2="378" y2="20" stroke="#10b981" strokeWidth="2.4" />
        <polygon points="378,16 373,25 383,25" fill="#10b981" />
        <text x="354" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">1 mol গ্যাস</text>
        <text x="354" y="102" textAnchor="middle" fontSize="12" fill="var(--muted)">f = 5</text>

        <text x="412" y="40" fontSize="12" fontWeight="700" fill="#10b981">কাজ W′ = 1500 J</text>
        <text x="412" y="64" fontSize="12" fontWeight="700" fill="#ef4444">ΔT = 48.11 K</text>
        <text x="412" y="88" fontSize="12" fill="var(--muted)">ΔU′ = (5/2)nRΔT</text>
        <text x="412" y="106" fontSize="12" fontWeight="700" fill="var(--fg)">= 1000 J</text>
      </svg>
    </div>
  );
}

export function Ex5Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 500 130" className="w-full max-w-[500px] h-auto" role="img" aria-label="পাওয়ার প্ল্যান্টের ৩০ শতাংশ বিদ্যুৎ ও ৭০ শতাংশ বর্জিত তাপ">
        <rect x="14" y="34" width="136" height="62" rx="9" fill="rgba(239,68,68,0.14)" stroke="#ef4444" strokeWidth="2" />
        <text x="82" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444">মোট তাপ Q₁</text>
        <text x="82" y="78" textAnchor="middle" fontSize="12" fill="var(--fg)">1.667×10¹⁷ J</text>

        <line x1="150" y1="65" x2="196" y2="65" stroke="#ef4444" strokeWidth="5" />
        <rect x="196" y="36" width="106" height="58" rx="9" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.2" />
        <text x="249" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">পাওয়ার প্ল্যান্ট</text>
        <text x="249" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--primary)">η = 30%</text>

        {/* Top branch: 30% electricity */}
        <path d="M 302 52 L 348 30" fill="none" stroke="#10b981" strokeWidth="3.5" />
        <rect x="348" y="10" width="140" height="44" rx="7" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
        <text x="418" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">বিদ্যুৎ W (30%)</text>
        <text x="418" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">5.0×10¹⁶ J</text>

        {/* Bottom branch: 70% dumped heat */}
        <path d="M 302 78 L 348 98" fill="none" stroke="#f59e0b" strokeWidth="5" />
        <rect x="348" y="74" width="140" height="46" rx="7" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="1.8" />
        <text x="418" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#f59e0b">বর্জিত তাপ Q₂ (70%)</text>
        <text x="418" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">1.167×10¹⁷ J</text>
      </svg>
    </div>
  );
}

export function Ex6Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 540 158" className="w-full max-w-[540px] h-auto" role="img" aria-label="রেফ্রিজারেটরে ০ ডিগ্রি সেলসিয়াস পানি জমে বরফ হওয়ার চিত্র">
        <rect x="14" y="14" width="166" height="118" rx="10" fill="rgba(59,130,246,0.13)" stroke="#3b82f6" strokeWidth="2" />
        <text x="97" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">শীতল প্রকোষ্ঠ (T₂ = 273 K)</text>
        <rect x="36" y="48" width="122" height="44" rx="6" fill="rgba(147,197,253,0.32)" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="97" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">1 kg পানি (0°C)</text>
        <text x="97" y="84" textAnchor="middle" fontSize="12" fill="var(--muted)">↓ বরফ (0°C)</text>
        <text x="97" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Q₂ = mL_f = 336000 J</text>

        <line x1="180" y1="72" x2="232" y2="72" stroke="#3b82f6" strokeWidth="5" />
        <polygon points="235,72 225,66 225,78" fill="#3b82f6" />
        <text x="206" y="61" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Q₂</text>

        <circle cx="268" cy="72" r="28" fill="var(--card)" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="268" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--fg)">কম্প্রেসার</text>
        <text x="268" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f59e0b">K=10.11</text>

        <line x1="268" y1="136" x2="268" y2="104" stroke="#10b981" strokeWidth="4" />
        <polygon points="268,100 262,110 274,110" fill="#10b981" />
        <text x="268" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">কাজ W = 33230.8 J</text>

        <line x1="296" y1="72" x2="352" y2="72" stroke="#ef4444" strokeWidth="6" />
        <polygon points="356,72 346,66 346,78" fill="#ef4444" />
        <text x="324" y="61" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444">Q₁</text>

        <rect x="358" y="14" width="168" height="118" rx="10" fill="rgba(239,68,68,0.13)" stroke="#ef4444" strokeWidth="2" />
        <text x="442" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444">কক্ষ / পরিবেশ (T₁ = 300 K)</text>
        <text x="442" y="68" textAnchor="middle" fontSize="12" fill="var(--fg)">কক্ষে বর্জিত তাপ</text>
        <text x="442" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ef4444">Q₁ = Q₂ + W</text>
        <text x="442" y="112" textAnchor="middle" fontSize="12" fill="var(--muted)">= 369230.8 J</text>
      </svg>
    </div>
  );
}

export function Ex7Diagram() {
  return (
    <div className="my-3 flex justify-center">
      <svg viewBox="0 0 500 135" className="w-full max-w-[500px] h-auto" role="img" aria-label="২০০ ওয়াট মোটরে ১০ মিনিটে ফ্রিজিং কক্ষ থেকে তাপ নিষ্কাশন">
        <rect x="14" y="20" width="152" height="94" rx="9" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" strokeWidth="2" />
        <text x="90" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">ফ্রিজিং কক্ষ</text>
        <text x="90" y="66" textAnchor="middle" fontSize="12" fill="var(--fg)">T₂ = −3°C = 270 K</text>
        <text x="90" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Q₂ = 1.08×10⁶ J</text>

        <line x1="166" y1="67" x2="216" y2="67" stroke="#3b82f6" strokeWidth="4.5" />
        <polygon points="219,67 210,61 210,73" fill="#3b82f6" />

        <rect x="219" y="24" width="106" height="86" rx="9" fill="var(--card)" stroke="#f59e0b" strokeWidth="2" />
        <text x="272" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--fg)">মোটর 200 W</text>
        <text x="272" y="66" textAnchor="middle" fontSize="11" fill="var(--muted)">t = 600 s</text>
        <text x="272" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">W = 1.2×10⁵ J</text>
        <text x="272" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#f59e0b">K = 9</text>

        <line x1="325" y1="67" x2="368" y2="67" stroke="#ef4444" strokeWidth="5" />
        <polygon points="371,67 362,61 362,73" fill="#ef4444" />

        <rect x="371" y="20" width="115" height="94" rx="9" fill="rgba(239,68,68,0.14)" stroke="#ef4444" strokeWidth="2" />
        <text x="428" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444">বাইরের বায়ু</text>
        <text x="428" y="74" textAnchor="middle" fontSize="12" fill="var(--fg)">T₁ = 27°C</text>
        <text x="428" y="94" textAnchor="middle" fontSize="12" fill="var(--muted)">= 300 K</text>
      </svg>
    </div>
  );
}
