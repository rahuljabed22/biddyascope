"use client";

import React from 'react';

export function InternalExternalProofFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      {/* Internal Division */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">অন্তর্বিভক্তি: সদৃশ △PRS ~ △RQT</div>
        <svg viewBox="0 0 335 220" className="w-full max-w-[335px] h-auto" role="img" aria-label="অন্তর্বিভক্তি সূত্রের প্রমাণ চিত্র">
          <line x1="18" y1="186" x2="318" y2="186" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="48" y1="208" x2="48" y2="12" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="94" y1="148" x2="94" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />
          <line x1="186" y1="96" x2="186" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />
          <line x1="278" y1="44" x2="278" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />

          <polygon points="94,148 186,148 186,96" fill="var(--primary)" fillOpacity="0.14" />
          <polygon points="186,96 278,96 278,44" fill="var(--success)" fillOpacity="0.14" />

          <line x1="94" y1="148" x2="186" y2="148" stroke="var(--primary)" strokeWidth="2.3" />
          <text x="118" y="164" fontSize="12" fontWeight="700" fill="var(--primary)">x − x₁</text>
          <line x1="186" y1="96" x2="278" y2="96" stroke="var(--success)" strokeWidth="2.3" />
          <text x="212" y="112" fontSize="12" fontWeight="700" fill="var(--success)">x₂ − x</text>

          <line x1="186" y1="148" x2="186" y2="96" stroke="var(--primary)" strokeWidth="2.3" />
          <line x1="278" y1="96" x2="278" y2="44" stroke="var(--success)" strokeWidth="2.3" />

          <line x1="94" y1="148" x2="186" y2="96" stroke="var(--warning)" strokeWidth="3" />
          <text x="122" y="114" fontSize="13" fontWeight="700" fill="var(--warning)">m₁</text>
          <line x1="186" y1="96" x2="278" y2="44" stroke="var(--purple)" strokeWidth="3" />
          <text x="214" y="62" fontSize="13" fontWeight="700" fill="var(--purple)">m₂</text>

          <circle cx="94" cy="148" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="50" y="142" fontSize="12" fontWeight="700" fill="var(--fg)">P(x₁,y₁)</text>
          <circle cx="186" cy="96" r="5" fill="var(--warning)" stroke="#fff" strokeWidth="1.5" />
          <text x="142" y="86" fontSize="12" fontWeight="700" fill="var(--fg)">R(x, y)</text>
          <circle cx="278" cy="44" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="242" y="32" fontSize="12" fontWeight="700" fill="var(--fg)">Q(x₂,y₂)</text>
        </svg>
        <div className="font-mono text-[var(--muted)] mt-1">(x − x₁)/(x₂ − x) = m₁/m₂</div>
      </div>

      {/* External Division */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">বহির্বিভক্তি: সদৃশ △PRS ~ △QRT</div>
        <svg viewBox="0 0 335 220" className="w-full max-w-[335px] h-auto" role="img" aria-label="বহির্বিভক্তি সূত্রের প্রমাণ চিত্র">
          <line x1="18" y1="186" x2="318" y2="186" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="48" y1="208" x2="48" y2="12" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="88" y1="152" x2="88" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />
          <line x1="184" y1="98" x2="184" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />
          <line x1="274" y1="47" x2="274" y2="186" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.1" />

          <polygon points="88,152 274,152 274,47" fill="var(--primary)" fillOpacity="0.09" />
          <polygon points="184,98 274,98 274,47" fill="var(--purple)" fillOpacity="0.18" />

          <line x1="88" y1="152" x2="274" y2="152" stroke="var(--primary)" strokeWidth="2.2" />
          <text x="148" y="168" fontSize="12" fontWeight="700" fill="var(--primary)">PS = x − x₁</text>
          <line x1="184" y1="98" x2="274" y2="98" stroke="var(--purple)" strokeWidth="2.2" />
          <text x="198" y="114" fontSize="12" fontWeight="700" fill="var(--purple)">QT = x − x₂</text>

          <line x1="274" y1="152" x2="274" y2="47" stroke="var(--primary)" strokeWidth="2.2" />
          <line x1="88" y1="152" x2="184" y2="98" stroke="var(--primary)" strokeWidth="3" />
          <line x1="184" y1="98" x2="274" y2="47" stroke="var(--warning)" strokeWidth="3" strokeDasharray="5,3" />
          <text x="118" y="106" fontSize="12" fontWeight="700" fill="var(--primary)">PR = m₁</text>
          <text x="206" y="62" fontSize="12" fontWeight="700" fill="var(--warning)">QR = m₂</text>

          <circle cx="88" cy="152" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="48" y="142" fontSize="12" fontWeight="700" fill="var(--fg)">P(x₁,y₁)</text>
          <circle cx="184" cy="98" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="140" y="86" fontSize="12" fontWeight="700" fill="var(--fg)">Q(x₂,y₂)</text>
          <circle cx="274" cy="47" r="5" fill="var(--warning)" stroke="#fff" strokeWidth="1.5" />
          <text x="246" y="33" fontSize="12" fontWeight="700" fill="var(--fg)">R(x, y)</text>
        </svg>
        <div className="font-mono text-[var(--muted)] mt-1">(x − x₁)/(x − x₂) = m₁/m₂</div>
      </div>
    </div>
  );
}

export function AxesAndStairsProofFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      {/* Axes division */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">x-অক্ষের দুই পাশে ⇒ অন্তর্বিভক্তি (−y₁/y₂ &gt; 0)</div>
        <svg viewBox="0 0 240 150" className="w-full max-w-[250px] h-auto" role="img" aria-label="অক্ষ দ্বারা বিভক্তি চিত্র">
          <line x1="12" y1="78" x2="228" y2="78" stroke="var(--fg)" strokeWidth="1.5" />
          <text x="215" y="71" fontSize="12" fontWeight="700" fill="var(--muted)">X</text>
          <line x1="56" y1="26" x2="56" y2="78" stroke="var(--primary)" strokeDasharray="3,2" strokeWidth="1.6" />
          <line x1="186" y1="126" x2="186" y2="78" stroke="var(--success)" strokeDasharray="3,2" strokeWidth="1.6" />
          <line x1="56" y1="26" x2="186" y2="126" stroke="var(--primary)" strokeWidth="2.6" />
          <circle cx="56" cy="26" r="4.5" fill="var(--primary)" />
          <text x="18" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">P(x₁, y₁)</text>
          <text x="28" y="56" fontSize="12" fontWeight="700" fill="var(--primary)">|y₁|</text>
          <circle cx="186" cy="126" r="4.5" fill="var(--success)" />
          <text x="150" y="143" fontSize="12" fontWeight="700" fill="var(--fg)">Q(x₂, y₂)</text>
          <text x="192" y="108" fontSize="12" fontWeight="700" fill="var(--success)">|y₂|</text>
          <circle cx="123.6" cy="78" r="5" fill="var(--warning)" stroke="#fff" strokeWidth="1.5" />
          <text x="131" y="70" fontSize="12" fontWeight="700" fill="var(--warning)">R(x, 0)</text>
        </svg>
        <div className="font-mono text-[var(--muted)] mt-1">একই পাশে থাকলে (−y₁/y₂ &lt; 0) বহির্বিভক্তি</div>
      </div>

      {/* Congruent staircase triangles */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">সমান n ভাগে সিঁড়ি-ধাপ (h, k)</div>
        <svg viewBox="0 0 320 190" className="w-full max-w-[320px] h-auto" role="img" aria-label="সমান n ভাগে বিভক্তকরণের প্রমাণ">
          <polygon points="56,158 134,158 134,116" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1.5" />
          <polygon points="134,116 212,116 212,74" fill="var(--success)" fillOpacity="0.14" stroke="var(--success)" strokeWidth="1.5" />
          <polygon points="212,74 290,74 290,32" fill="var(--purple)" fillOpacity="0.14" stroke="var(--purple)" strokeWidth="1.5" />
          <line x1="56" y1="158" x2="290" y2="32" stroke="var(--primary)" strokeWidth="2.8" />

          <text x="90" y="174" fontSize="12" fontWeight="700" fill="var(--primary)">h</text>
          <text x="140" y="142" fontSize="12" fontWeight="700" fill="var(--primary)">k</text>
          <text x="168" y="132" fontSize="12" fontWeight="700" fill="var(--success)">h</text>
          <text x="218" y="100" fontSize="12" fontWeight="700" fill="var(--success)">k</text>
          <text x="246" y="90" fontSize="12" fontWeight="700" fill="var(--purple)">h</text>
          <text x="296" y="58" fontSize="12" fontWeight="700" fill="var(--purple)">k</text>

          <circle cx="56" cy="158" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="18" y="146" fontSize="12" fontWeight="700" fill="var(--fg)">A(x₁,y₁)</text>
          <circle cx="134" cy="116" r="4.6" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="114" y="104" fontSize="12" fontWeight="700" fill="var(--warning)">C₁</text>
          <circle cx="212" cy="74" r="4.6" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="192" y="62" fontSize="12" fontWeight="700" fill="var(--warning)">C₂</text>
          <circle cx="290" cy="32" r="4.6" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="246" y="22" fontSize="12" fontWeight="700" fill="var(--fg)">B(x₂,y₂)</text>
        </svg>
        <div className="font-mono text-[var(--muted)] mt-1">h = (x₂ − x₁)/n, k = (y₂ − y₁)/n</div>
      </div>
    </div>
  );
}

export function CentroidMidpointsParaFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
      {/* Centroid 2:1 */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">ভরকেন্দ্র G (AG : GD = 2 : 1)</div>
        <svg viewBox="0 0 240 162" className="w-full max-w-[235px] h-auto">
          <polygon points="128,22 36,138 212,138" fill="var(--primary)" fillOpacity="0.08" stroke="var(--primary)" strokeWidth="2.2" />
          <line x1="36" y1="138" x2="170" y2="80" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.3" />
          <line x1="212" y1="138" x2="82" y2="80" stroke="var(--muted)" strokeDasharray="3,3" strokeWidth="1.3" />
          <line x1="128" y1="22" x2="125.3" y2="99.3" stroke="var(--warning)" strokeWidth="2.8" />
          <line x1="125.3" y1="99.3" x2="124" y2="138" stroke="var(--success)" strokeWidth="2.8" />
          <text x="133" y="64" fontSize="12.5" fontWeight="700" fill="var(--warning)">2</text>
          <text x="133" y="124" fontSize="12.5" fontWeight="700" fill="var(--success)">1</text>
          <circle cx="128" cy="22" r="4" fill="var(--primary)" />
          <text x="108" y="15" fontSize="12" fontWeight="700" fill="var(--fg)">A(x₁,y₁)</text>
          <circle cx="36" cy="138" r="4" fill="var(--primary)" />
          <text x="10" y="155" fontSize="12" fontWeight="700" fill="var(--fg)">B(x₂,y₂)</text>
          <circle cx="212" cy="138" r="4" fill="var(--primary)" />
          <text x="176" y="155" fontSize="12" fontWeight="700" fill="var(--fg)">C(x₃,y₃)</text>
          <circle cx="124" cy="138" r="4" fill="var(--success)" />
          <text x="118" y="155" fontSize="12" fontWeight="700" fill="var(--success)">D</text>
          <circle cx="125.3" cy="99.3" r="5" fill="var(--warning)" stroke="#fff" strokeWidth="1.4" />
          <text x="108" y="96" fontSize="12.5" fontWeight="700" fill="var(--fg)">G</text>
        </svg>
      </div>

      {/* Midpoints to vertices */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">মধ্যবিন্দু ⇒ শীর্ষ A = P + R − Q</div>
        <svg viewBox="0 0 240 162" className="w-full max-w-[235px] h-auto">
          <polygon points="120,22 36,138 204,138" fill="var(--primary)" fillOpacity="0.06" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="78,80 120,138 162,80" fill="var(--purple)" fillOpacity="0.16" stroke="var(--purple)" strokeWidth="2" />
          <circle cx="120" cy="22" r="4" fill="var(--primary)" />
          <text x="113" y="14" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <circle cx="36" cy="138" r="4" fill="var(--primary)" />
          <text x="20" y="152" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <circle cx="204" cy="138" r="4" fill="var(--primary)" />
          <text x="208" y="152" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <circle cx="78" cy="80" r="4.5" fill="var(--purple)" />
          <text x="48" y="82" fontSize="12" fontWeight="700" fill="var(--purple)">P</text>
          <circle cx="120" cy="138" r="4.5" fill="var(--purple)" />
          <text x="114" y="155" fontSize="12" fontWeight="700" fill="var(--purple)">Q</text>
          <circle cx="162" cy="80" r="4.5" fill="var(--purple)" />
          <text x="170" y="82" fontSize="12" fontWeight="700" fill="var(--purple)">R</text>
        </svg>
      </div>

      {/* Parallelogram 4th vertex */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">সামান্তরিক: D = A + C − B</div>
        <svg viewBox="0 0 245 162" className="w-full max-w-[235px] h-auto">
          <polygon points="34,132 164,132 206,34 76,34" fill="var(--primary)" fillOpacity="0.09" stroke="var(--primary)" strokeWidth="2.2" />
          <line x1="34" y1="132" x2="206" y2="34" stroke="var(--success)" strokeWidth="1.9" strokeDasharray="4,3" />
          <line x1="164" y1="132" x2="76" y2="34" stroke="var(--warning)" strokeWidth="1.9" strokeDasharray="4,3" />
          <circle cx="120" cy="83" r="4.5" fill="var(--warning)" stroke="#fff" strokeWidth="1.3" />
          <text x="115" y="71" fontSize="12" fontWeight="700" fill="var(--fg)">O</text>
          <circle cx="34" cy="132" r="4" fill="var(--primary)" />
          <text x="14" y="150" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <circle cx="164" cy="132" r="4" fill="var(--primary)" />
          <text x="168" y="150" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <circle cx="206" cy="34" r="4" fill="var(--primary)" />
          <text x="210" y="30" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <circle cx="76" cy="34" r="4.8" fill="var(--purple)" stroke="#fff" strokeWidth="1.3" />
          <text x="58" y="25" fontSize="12" fontWeight="700" fill="var(--purple)">D</text>
        </svg>
      </div>
    </div>
  );
}
