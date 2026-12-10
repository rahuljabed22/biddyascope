"use client";

import React from 'react';

export function CartesianDistProofFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4">
      <div className="sm:col-span-7 flex justify-center">
        <svg viewBox="0 0 330 215" className="w-full max-w-[345px] h-auto" role="img" aria-label="কার্তেসীয় দূরত্ব সূত্রের প্রমাণ চিত্র">
          <defs>
            <marker id="cd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
            </marker>
          </defs>

          <line x1="20" y1="176" x2="312" y2="176" stroke="var(--muted)" strokeWidth="1.5" markerEnd="url(#cd-arr)" />
          <line x1="56" y1="202" x2="56" y2="14" stroke="var(--muted)" strokeWidth="1.5" markerEnd="url(#cd-arr)" />
          <text x="315" y="180" fontSize="13" fontWeight="600" fill="var(--muted)">X</text>
          <text x="62" y="20" fontSize="13" fontWeight="600" fill="var(--muted)">Y</text>
          <text x="41" y="191" fontSize="13" fontWeight="700" fill="var(--fg)">O</text>

          <line x1="126" y1="126" x2="126" y2="176" stroke="var(--muted)" strokeDasharray="4,3" strokeWidth="1.3" />
          <line x1="252" y1="42" x2="252" y2="176" stroke="var(--muted)" strokeDasharray="4,3" strokeWidth="1.3" />

          <polygon points="126,126 252,126 252,42" fill="var(--primary)" fillOpacity="0.12" />
          <polyline points="239,126 239,113 252,113" fill="none" stroke="var(--fg)" strokeWidth="1.4" />
          <text x="218" y="121" fontSize="12" fill="var(--muted)">90°</text>

          <line x1="126" y1="126" x2="252" y2="126" stroke="var(--primary)" strokeWidth="2.8" />
          <text x="150" y="143" fontSize="12.5" fontWeight="700" fill="var(--primary)">PR = x₂ − x₁</text>

          <line x1="252" y1="126" x2="252" y2="42" stroke="var(--success)" strokeWidth="2.8" />
          <text x="259" y="88" fontSize="12.5" fontWeight="700" fill="var(--success)">QR =</text>
          <text x="259" y="103" fontSize="12.5" fontWeight="700" fill="var(--success)">y₂ − y₁</text>

          <line x1="126" y1="126" x2="252" y2="42" stroke="var(--warning)" strokeWidth="3" />
          <text x="166" y="75" fontSize="13" fontWeight="700" fill="var(--warning)">PQ</text>

          <circle cx="126" cy="176" r="3.5" fill="var(--muted)" />
          <text x="121" y="193" fontSize="12.5" fontWeight="700" fill="var(--fg)">A</text>
          <circle cx="252" cy="176" r="3.5" fill="var(--muted)" />
          <text x="248" y="193" fontSize="12.5" fontWeight="700" fill="var(--fg)">B</text>
          <text x="176" y="193" fontSize="12" fill="var(--primary)">AB = x₂ − x₁</text>

          <circle cx="126" cy="126" r="5" fill="var(--primary)" stroke="#fff" strokeWidth="1.6" />
          <text x="64" y="121" fontSize="12.5" fontWeight="700" fill="var(--fg)">P(x₁, y₁)</text>
          <circle cx="252" cy="42" r="5" fill="var(--primary)" stroke="#fff" strokeWidth="1.6" />
          <text x="204" y="31" fontSize="12.5" fontWeight="700" fill="var(--fg)">Q(x₂, y₂)</text>
          <circle cx="252" cy="126" r="3.8" fill="var(--fg)" />
          <text x="259" y="131" fontSize="12.5" fontWeight="700" fill="var(--fg)">R</text>
        </svg>
      </div>

      <div className="sm:col-span-5 space-y-2 text-xs sm:text-sm">
        <div className="font-bold text-[var(--fg)]">সমকোণী △PRQ থেকে সরাসরি পাঠ</div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-3 space-y-1.5 text-xs">
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] shrink-0" /><span><strong>ভূমি PR = AB = x₂ − x₁</strong></span></div>
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[var(--success)] shrink-0" /><span><strong>লম্ব QR = QB − PA = y₂ − y₁</strong></span></div>
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[var(--warning)] shrink-0" /><span><strong>অতিভুজ PQ</strong> = নির্ণেয় দূরত্ব</span></div>
        </div>
        <p className="text-xs text-[var(--muted)]">পিথাগোরাস: <span className="font-mono font-semibold text-[var(--fg)]">PQ² = PR² + QR²</span></p>
      </div>
    </div>
  );
}

export function VectorPolarProofFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      {/* Vector Triangle */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">ভেক্টরের ত্রিভুজ সূত্র: OP⃗ + PQ⃗ = OQ⃗</div>
        <svg viewBox="0 0 320 190" className="w-full max-w-[320px] h-auto" role="img" aria-label="ভেক্টর পদ্ধতিতে দূরত্ব প্রমাণ">
          <defs>
            <marker id="vp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" /></marker>
            <marker id="vp-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" /></marker>
            <marker id="vp-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning)" /></marker>
          </defs>
          <line x1="28" y1="160" x2="300" y2="160" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="60" y1="180" x2="60" y2="14" stroke="var(--muted)" strokeWidth="1.3" />
          <text x="44" y="175" fontSize="13" fontWeight="700" fill="var(--fg)">O</text>
          <text x="95" y="176" fontSize="13" fontWeight="700" fill="var(--fg)">î</text>
          <text x="43" y="124" fontSize="13" fontWeight="700" fill="var(--fg)">ĵ</text>

          <polygon points="60,160 134,56 258,50" fill="var(--primary)" fillOpacity="0.09" />
          <line x1="60" y1="160" x2="130" y2="62" stroke="var(--primary)" strokeWidth="2.6" markerEnd="url(#vp-b)" />
          <text x="68" y="102" fontSize="13" fontWeight="700" fill="var(--primary)">OP⃗</text>

          <line x1="60" y1="160" x2="252" y2="53" stroke="var(--success)" strokeWidth="2.6" markerEnd="url(#vp-g)" />
          <text x="165" y="124" fontSize="13" fontWeight="700" fill="var(--success)">OQ⃗</text>

          <line x1="134" y1="56" x2="251" y2="50" stroke="var(--warning)" strokeWidth="2.8" markerEnd="url(#vp-w)" />
          <text x="168" y="40" fontSize="12.5" fontWeight="700" fill="var(--warning)">PQ⃗ = OQ⃗ − OP⃗</text>

          <circle cx="134" cy="56" r="4.5" fill="var(--primary)" />
          <text x="104" y="45" fontSize="12" fontWeight="700" fill="var(--fg)">P(x₁, y₁)</text>
          <circle cx="258" cy="50" r="4.5" fill="var(--success)" />
          <text x="252" y="38" fontSize="12" fontWeight="700" fill="var(--fg)">Q(x₂, y₂)</text>
        </svg>
      </div>

      {/* Polar Cosine Rule */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">পোলার △OPQ-এ কোসাইন সূত্র</div>
        <svg viewBox="0 0 325 190" className="w-full max-w-[325px] h-auto" role="img" aria-label="পোলার স্থানাঙ্কে দূরত্ব সূত্রের প্রমাণ">
          <line x1="46" y1="162" x2="306" y2="162" stroke="var(--muted)" strokeWidth="1.4" />
          <text x="309" y="166" fontSize="13" fontWeight="600" fill="var(--muted)">X</text>
          <text x="32" y="169" fontSize="13" fontWeight="700" fill="var(--fg)">O</text>

          <polygon points="46,162 258,118 172,26" fill="var(--primary)" fillOpacity="0.1" />
          <path d="M 102 162 A 56 56 0 0 0 100.7 150" fill="none" stroke="var(--primary)" strokeWidth="2.2" />
          <text x="108" y="158" fontSize="12" fontWeight="700" fill="var(--primary)">θ₁</text>
          <path d="M 112 147.6 A 68 68 0 0 0 91.8 111.7" fill="none" stroke="var(--purple)" strokeWidth="2.5" />
          <text x="115" y="126" fontSize="12.5" fontWeight="700" fill="var(--purple)">θ₂ − θ₁</text>

          <line x1="46" y1="162" x2="258" y2="118" stroke="var(--primary)" strokeWidth="2.6" />
          <text x="168" y="150" fontSize="13" fontWeight="700" fill="var(--primary)">r₁</text>
          <line x1="46" y1="162" x2="172" y2="26" stroke="var(--success)" strokeWidth="2.6" />
          <text x="90" y="86" fontSize="13" fontWeight="700" fill="var(--success)">r₂</text>
          <line x1="258" y1="118" x2="172" y2="26" stroke="var(--warning)" strokeWidth="2.8" />
          <text x="224" y="70" fontSize="13" fontWeight="700" fill="var(--warning)">PQ</text>

          <circle cx="258" cy="118" r="4.8" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="252" y="136" fontSize="12" fontWeight="700" fill="var(--fg)">P(r₁, θ₁)</text>
          <circle cx="172" cy="26" r="4.8" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="178" y="25" fontSize="12" fontWeight="700" fill="var(--fg)">Q(r₂, θ₂)</text>
        </svg>
      </div>
    </div>
  );
}

export function EquidistantAndTwoSolFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">y-অক্ষ ও (7, 2) থেকে সমদূরবর্তী (a, 5)</div>
        <svg viewBox="0 0 230 148" className="w-full max-w-[240px] h-auto">
          <line x1="12" y1="128" x2="218" y2="128" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="34" y1="140" x2="34" y2="10" stroke="var(--muted)" strokeWidth="1.6" />
          <line x1="34" y1="38" x2="116" y2="38" stroke="var(--primary)" strokeWidth="2.6" />
          <text x="58" y="31" fontSize="12" fontWeight="700" fill="var(--primary)">দূরত্ব = |a|</text>
          <polyline points="34,48 44,48 44,38" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="116" y1="38" x2="182" y2="92" stroke="var(--success)" strokeWidth="2.6" />
          <text x="148" y="59" fontSize="12" fontWeight="700" fill="var(--success)">সমান দূরত্ব</text>
          <circle cx="116" cy="38" r="4.8" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="108" y="24" fontSize="12" fontWeight="700" fill="var(--fg)">P(a, 5)</text>
          <circle cx="182" cy="92" r="4.8" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="166" y="111" fontSize="12" fontWeight="700" fill="var(--fg)">A(7, 2)</text>
        </svg>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">কেন ২টি উত্তর আসে? (বৃত্ত ∩ রেখা y = 2x)</div>
        <svg viewBox="0 0 230 148" className="w-full max-w-[240px] h-auto">
          <line x1="12" y1="130" x2="218" y2="130" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="42" y1="142" x2="42" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
          <circle cx="114" cy="76" r="56.9" fill="var(--primary)" fillOpacity="0.09" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="36" y1="142" x2="102" y2="10" stroke="var(--success)" strokeWidth="2" />
          <line x1="114" y1="76" x2="60" y2="94" stroke="var(--warning)" strokeWidth="2" />
          <line x1="114" y1="76" x2="96" y2="22" stroke="var(--warning)" strokeWidth="2" />
          <circle cx="114" cy="76" r="4.2" fill="var(--fg)" />
          <text x="121" y="81" fontSize="12" fontWeight="700" fill="var(--fg)">(4, 3)</text>
          <text x="74" y="66" fontSize="12" fontWeight="700" fill="var(--warning)">√10</text>
          <circle cx="60" cy="94" r="4.8" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="14" y="96" fontSize="12" fontWeight="700" fill="var(--success)">(1, 2)</text>
          <circle cx="96" cy="22" r="4.8" fill="var(--success)" stroke="#fff" strokeWidth="1.4" />
          <text x="104" y="23" fontSize="12" fontWeight="700" fill="var(--success)">(3, 6)</text>
        </svg>
      </div>
    </div>
  );
}

export function CircleChordProofFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4">
      <div className="sm:col-span-6 flex justify-center">
        <svg viewBox="0 0 250 186" className="w-full max-w-[260px] h-auto" role="img" aria-label="বৃত্তের জ্যা-এর দৈর্ঘ্য প্রমাণ চিত্র">
          <circle cx="125" cy="92" r="74" fill="var(--primary)" fillOpacity="0.06" stroke="var(--primary)" strokeWidth="2.2" />
          <polygon points="125,92 125,132 62.7,132" fill="var(--success)" fillOpacity="0.18" />
          <line x1="62.7" y1="132" x2="187.3" y2="132" stroke="var(--success)" strokeWidth="3" />
          <line x1="125" y1="92" x2="62.7" y2="132" stroke="var(--warning)" strokeWidth="2.6" />
          <line x1="125" y1="92" x2="125" y2="132" stroke="var(--primary)" strokeWidth="2.6" />
          <polyline points="114,132 114,121 125,121" fill="none" stroke="var(--fg)" strokeWidth="1.4" />
          <circle cx="125" cy="92" r="4.5" fill="var(--fg)" />
          <text x="131" y="90" fontSize="12.5" fontWeight="700" fill="var(--fg)">C (কেন্দ্র)</text>
          <circle cx="125" cy="132" r="4" fill="var(--primary)" />
          <text x="115" y="149" fontSize="12.5" fontWeight="700" fill="var(--fg)">D (মধ্যবিন্দু)</text>
          <circle cx="62.7" cy="132" r="4.5" fill="var(--success)" />
          <text x="46" y="138" fontSize="12.5" fontWeight="700" fill="var(--fg)">A</text>
          <circle cx="187.3" cy="132" r="4.5" fill="var(--success)" />
          <text x="193" y="138" fontSize="12.5" fontWeight="700" fill="var(--fg)">B</text>
          <text x="80" y="106" fontSize="12.5" fontWeight="700" fill="var(--warning)">R</text>
          <text x="131" y="116" fontSize="12.5" fontWeight="700" fill="var(--primary)">d</text>
          <text x="84" y="148" fontSize="12" fontWeight="700" fill="var(--success)">AD</text>
        </svg>
      </div>

      <div className="sm:col-span-6 space-y-2 text-xs sm:text-sm">
        <div className="font-bold text-[var(--fg)]">বৃত্তের জ্যা-এর দৈর্ঘ্য সূত্রের প্রমাণ</div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-3 space-y-1.5 text-xs leading-relaxed">
          <div>১. কেন্দ্র <strong>C</strong> ও জ্যা-এর মধ্যবিন্দু <strong>D</strong> যোগ করলে <strong>CD ⊥ AB</strong> হয়।</div>
          <div>২. সমকোণী △CAD-এ পিথাগোরাস: <span className="font-mono font-semibold text-[var(--fg)]">AD = √(R² − CD²)</span></div>
          <div>৩. যেহেতু D মধ্যবিন্দু, তাই সম্পূর্ণ জ্যা: <span className="font-mono font-semibold text-[var(--primary)]">AB = 2√(R² − CD²)</span></div>
        </div>
      </div>
    </div>
  );
}

export function CollinearTriangleFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">সমরেখ বিন্দু: AB + BC = AC</div>
        <svg viewBox="0 0 230 142" className="w-full max-w-[240px] h-auto">
          <line x1="18" y1="112" x2="212" y2="30" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4,3" />
          <line x1="36" y1="104" x2="90" y2="81" stroke="var(--primary)" strokeWidth="3.2" />
          <line x1="90" y1="81" x2="198" y2="36" stroke="var(--success)" strokeWidth="3.2" />
          <path d="M 36 112 Q 124 128 198 46" fill="none" stroke="var(--warning)" strokeWidth="1.8" strokeDasharray="3,2" />
          <circle cx="36" cy="104" r="4.8" fill="var(--primary)" />
          <text x="14" y="128" fontSize="12" fontWeight="700" fill="var(--fg)">A(1,−2)</text>
          <circle cx="90" cy="81" r="4.8" fill="var(--primary)" />
          <text x="68" y="69" fontSize="12" fontWeight="700" fill="var(--fg)">B(2, 0)</text>
          <circle cx="198" cy="36" r="4.8" fill="var(--success)" />
          <text x="164" y="24" fontSize="12" fontWeight="700" fill="var(--fg)">C(4, 4)</text>
          <text x="52" y="88" fontSize="12" fontWeight="700" fill="var(--primary)">√5</text>
          <text x="130" y="54" fontSize="12" fontWeight="700" fill="var(--success)">2√5</text>
          <text x="116" y="114" fontSize="12" fontWeight="700" fill="var(--warning)">AC = 3√5</text>
        </svg>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">সমকোণী সমদ্বিবাহু ত্রিভুজ (∠B = 90°)</div>
        <svg viewBox="0 0 230 142" className="w-full max-w-[240px] h-auto">
          <polygon points="55,112 155,112 55,22" fill="var(--primary)" fillOpacity="0.12" />
          <line x1="55" y1="112" x2="155" y2="112" stroke="var(--primary)" strokeWidth="2.8" />
          <line x1="55" y1="112" x2="55" y2="22" stroke="var(--success)" strokeWidth="2.8" />
          <line x1="155" y1="112" x2="55" y2="22" stroke="var(--warning)" strokeWidth="2.8" />
          <polyline points="67,112 67,100 55,100" fill="none" stroke="var(--fg)" strokeWidth="1.5" />
          <text x="72" y="106" fontSize="12" fill="var(--muted)">90°</text>
          <circle cx="55" cy="112" r="4.5" fill="var(--fg)" />
          <text x="12" y="128" fontSize="12" fontWeight="700" fill="var(--fg)">B(−4, 2)</text>
          <circle cx="155" cy="112" r="4.5" fill="var(--primary)" />
          <text x="150" y="128" fontSize="12" fontWeight="700" fill="var(--fg)">A(1, 2)</text>
          <circle cx="55" cy="22" r="4.5" fill="var(--success)" />
          <text x="64" y="25" fontSize="12" fontWeight="700" fill="var(--fg)">C(−4, 7)</text>
          <text x="98" y="128" fontSize="12" fontWeight="700" fill="var(--primary)">5</text>
          <text x="36" y="72" fontSize="12" fontWeight="700" fill="var(--success)">5</text>
          <text x="115" y="64" fontSize="12.5" fontWeight="700" fill="var(--warning)">5√2</text>
        </svg>
      </div>
    </div>
  );
}

export function QuadDecisionFig() {
  return (
    <div className="my-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">বর্গ (Square)</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <polygon points="32,18 98,18 98,84 32,84" fill="var(--primary)" fillOpacity="0.1" stroke="var(--primary)" strokeWidth="2.4" />
          <line x1="32" y1="18" x2="98" y2="84" stroke="var(--success)" strokeWidth="1.8" strokeDasharray="4,2" />
          <line x1="98" y1="18" x2="32" y2="84" stroke="var(--success)" strokeWidth="1.8" strokeDasharray="4,2" />
          <text x="18" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="102" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="102" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="18" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">D</text>
        </svg>
        <div className="text-center leading-tight mt-1">
          <div className="text-[var(--muted)]">৪ বাহু সমান</div>
          <div className="font-mono font-bold text-[var(--success)]">কর্ণ AC = BD</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">রম্বস (Rhombus)</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <polygon points="44,18 110,18 86,84 20,84" fill="var(--warning)" fillOpacity="0.11" stroke="var(--warning)" strokeWidth="2.4" />
          <line x1="20" y1="84" x2="110" y2="18" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4,2" />
          <line x1="86" y1="84" x2="44" y2="18" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4,2" />
          <text x="8" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="90" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="113" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="31" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">D</text>
        </svg>
        <div className="text-center leading-tight mt-1">
          <div className="text-[var(--muted)]">৪ বাহু সমান</div>
          <div className="font-mono font-bold text-[var(--purple)]">কর্ণ AC ≠ BD</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">আয়ত (Rectangle)</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <polygon points="18,24 112,24 112,80 18,80" fill="var(--primary)" fillOpacity="0.1" stroke="var(--primary)" strokeWidth="2.4" />
          <line x1="18" y1="80" x2="112" y2="24" stroke="var(--success)" strokeWidth="1.8" strokeDasharray="4,2" />
          <line x1="112" y1="80" x2="18" y2="24" stroke="var(--success)" strokeWidth="1.8" strokeDasharray="4,2" />
          <text x="6" y="88" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="115" y="88" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="115" y="24" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="6" y="24" fontSize="12" fontWeight="700" fill="var(--fg)">D</text>
        </svg>
        <div className="text-center leading-tight mt-1">
          <div className="text-[var(--muted)]">বিপরীত বাহু সমান</div>
          <div className="font-mono font-bold text-[var(--success)]">কর্ণ AC = BD</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
        <div className="font-bold mb-1">সামান্তরিক</div>
        <svg viewBox="0 0 130 105" className="w-full max-w-[130px] h-auto">
          <polygon points="34,24 118,24 96,80 12,80" fill="var(--purple)" fillOpacity="0.1" stroke="var(--purple)" strokeWidth="2.4" />
          <line x1="12" y1="80" x2="118" y2="24" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4,2" />
          <line x1="96" y1="80" x2="34" y2="24" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4,2" />
          <text x="3" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="99" y="92" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="118" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="23" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">D</text>
        </svg>
        <div className="text-center leading-tight mt-1">
          <div className="text-[var(--muted)]">বিপরীত বাহু সমান</div>
          <div className="font-mono font-bold text-[var(--purple)]">কর্ণ AC ≠ BD</div>
        </div>
      </div>
    </div>
  );
}
