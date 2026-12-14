"use client";

import React from 'react';

export function TrapeziumShoelaceFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      {/* Trapezium proof */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">△ABC = ABML + ALNC − BMNC</div>
        <svg viewBox="0 0 335 212" className="w-full max-w-[335px] h-auto" role="img" aria-label="ট্রাপিজিয়াম পদ্ধতিতে ত্রিভুজের ক্ষেত্রফল প্রমাণ">
          <line x1="16" y1="176" x2="318" y2="176" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="48" y1="200" x2="48" y2="12" stroke="var(--muted)" strokeWidth="1.3" />
          <polygon points="96,86 176,32 176,176 96,176" fill="var(--primary)" fillOpacity="0.13" />
          <polygon points="176,32 280,118 280,176 176,176" fill="var(--success)" fillOpacity="0.13" />
          <polygon points="96,86 280,118 280,176 96,176" fill="var(--warning)" fillOpacity="0.18" />

          <line x1="96" y1="86" x2="96" y2="176" stroke="var(--muted)" strokeDasharray="4,3" strokeWidth="1.2" />
          <line x1="176" y1="32" x2="176" y2="176" stroke="var(--muted)" strokeDasharray="4,3" strokeWidth="1.2" />
          <line x1="280" y1="118" x2="280" y2="176" stroke="var(--muted)" strokeDasharray="4,3" strokeWidth="1.2" />

          <polygon points="176,32 96,86 280,118" fill="var(--primary)" fillOpacity="0.18" stroke="var(--primary)" strokeWidth="2.5" />
          <text x="90" y="193" fontSize="12" fontWeight="700" fill="var(--fg)">M</text>
          <text x="171" y="193" fontSize="12" fontWeight="700" fill="var(--fg)">L</text>
          <text x="275" y="193" fontSize="12" fontWeight="700" fill="var(--fg)">N</text>

          <circle cx="176" cy="32" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="148" y="22" fontSize="12" fontWeight="700" fill="var(--fg)">A(x₁, y₁)</text>
          <circle cx="96" cy="86" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="53" y="76" fontSize="12" fontWeight="700" fill="var(--fg)">B(x₂, y₂)</text>
          <circle cx="280" cy="118" r="4.5" fill="var(--primary)" stroke="#fff" strokeWidth="1.4" />
          <text x="258" y="108" fontSize="12" fontWeight="700" fill="var(--fg)">C(x₃, y₃)</text>
          <text x="150" y="156" fontSize="12" fontWeight="700" fill="var(--warning)">− BMNC</text>
        </svg>
      </div>

      {/* Shoelace & Polar stacked cleanly */}
      <div className="flex flex-col justify-between gap-2.5">
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
          <div className="font-bold text-[var(--fg)] mb-1">Shoelace (জুতার ফিতা) ক্রস-গুণন</div>
          <svg viewBox="0 0 330 105" className="w-full max-w-[320px] h-auto" role="img" aria-label="Shoelace ফর্মুলা">
            <defs>
              <marker id="sl-g2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" /></marker>
              <marker id="sl-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning)" /></marker>
            </defs>
            <text x="12" y="58" fontSize="16" fontWeight="700" fill="var(--fg)">½</text>
            <line x1="44" y1="14" x2="44" y2="92" stroke="var(--fg)" strokeWidth="2" />
            <line x1="312" y1="14" x2="312" y2="92" stroke="var(--fg)" strokeWidth="2" />
            <text x="64" y="32" fontSize="14" fontWeight="700" fill="var(--fg)">x₁</text>
            <text x="136" y="32" fontSize="14" fontWeight="700" fill="var(--fg)">x₂</text>
            <text x="208" y="32" fontSize="14" fontWeight="700" fill="var(--fg)">x₃</text>
            <text x="280" y="32" fontSize="14" fontWeight="700" fill="var(--primary)">x₁</text>
            <text x="64" y="84" fontSize="14" fontWeight="700" fill="var(--fg)">y₁</text>
            <text x="136" y="84" fontSize="14" fontWeight="700" fill="var(--fg)">y₂</text>
            <text x="208" y="84" fontSize="14" fontWeight="700" fill="var(--fg)">y₃</text>
            <text x="280" y="84" fontSize="14" fontWeight="700" fill="var(--primary)">y₁</text>

            <line x1="82" y1="36" x2="130" y2="72" stroke="var(--success)" strokeWidth="2" markerEnd="url(#sl-g2)" />
            <line x1="154" y1="36" x2="202" y2="72" stroke="var(--success)" strokeWidth="2" markerEnd="url(#sl-g2)" />
            <line x1="226" y1="36" x2="274" y2="72" stroke="var(--success)" strokeWidth="2" markerEnd="url(#sl-g2)" />

            <line x1="82" y1="72" x2="130" y2="36" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#sl-a2)" />
            <line x1="154" y1="72" x2="202" y2="36" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#sl-a2)" />
            <line x1="226" y1="72" x2="274" y2="36" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#sl-a2)" />
          </svg>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 text-xs text-[var(--muted)] leading-relaxed">
          <strong className="text-[var(--success)]">↘ নিচে-ডানে (+)</strong> থেকে{' '}
          <strong className="text-[var(--warning)]">↗ ওপরে-ডানে (−)</strong> বিয়োগ করে পরমমানের অর্ধেক নিলেই ক্ষেত্রফল!
        </div>
      </div>
    </div>
  );
}

export function AltitudeRatioMidpointFigs() {
  return (
    <div className="my-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
      {/* Altitude h */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">লম্বদৈর্ঘ্য h = 2△/AB</div>
        <svg viewBox="0 0 235 148" className="w-full max-w-[235px] h-auto">
          <polygon points="42,122 114,26 198,122" fill="var(--primary)" fillOpacity="0.1" stroke="var(--primary)" strokeWidth="2.2" />
          <line x1="198" y1="122" x2="98.2" y2="47.1" stroke="var(--warning)" strokeWidth="2.5" strokeDasharray="4,2" />
          <circle cx="98.2" cy="47.1" r="3.5" fill="var(--warning)" />
          <text x="150" y="76" fontSize="12" fontWeight="700" fill="var(--warning)">h (90°)</text>
          <text x="90" y="18" fontSize="12" fontWeight="700" fill="var(--fg)">A(−1,5)</text>
          <text x="12" y="139" fontSize="12" fontWeight="700" fill="var(--fg)">B(−4,1)</text>
          <text x="174" y="139" fontSize="12" fontWeight="700" fill="var(--fg)">C(2,1)</text>
        </svg>
      </div>

      {/* Ratio via areas */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">CP : PD = −△ABC / △ABD</div>
        <svg viewBox="0 0 235 148" className="w-full max-w-[235px] h-auto">
          <polygon points="28,78 206,78 84,26" fill="var(--success)" fillOpacity="0.16" />
          <polygon points="28,78 206,78 148,136" fill="var(--purple)" fillOpacity="0.16" />
          <line x1="28" y1="78" x2="206" y2="78" stroke="var(--primary)" strokeWidth="2.5" />
          <line x1="84" y1="26" x2="148" y2="136" stroke="var(--warning)" strokeWidth="2.5" />
          <line x1="84" y1="26" x2="84" y2="78" stroke="var(--success)" strokeDasharray="3,2" strokeWidth="1.5" />
          <line x1="148" y1="136" x2="148" y2="78" stroke="var(--purple)" strokeDasharray="3,2" strokeWidth="1.5" />
          <text x="12" y="83" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="212" y="83" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="78" y="18" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="155" y="142" fontSize="12" fontWeight="700" fill="var(--fg)">D</text>
          <circle cx="114.2" cy="78" r="4.5" fill="var(--warning)" />
          <text x="118" y="72" fontSize="12" fontWeight="700" fill="var(--warning)">P</text>
        </svg>
      </div>

      {/* 4 equal midpoint triangles */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold text-[var(--fg)] mb-1">△ABC = 4 · △DEF</div>
        <svg viewBox="0 0 235 148" className="w-full max-w-[235px] h-auto">
          <polygon points="118,18 32,130 204,130" fill="var(--primary)" fillOpacity="0.08" stroke="var(--primary)" strokeWidth="2.2" />
          <polygon points="75,74 161,74 118,130" fill="var(--success)" fillOpacity="0.22" stroke="var(--success)" strokeWidth="2" />
          <text x="113" y="58" fontSize="12" fontWeight="700" fill="var(--primary)">১</text>
          <text x="68" y="114" fontSize="12" fontWeight="700" fill="var(--primary)">২</text>
          <text x="155" y="114" fontSize="12" fontWeight="700" fill="var(--primary)">৩</text>
          <text x="113" y="102" fontSize="12" fontWeight="700" fill="var(--success)">৪</text>
          <text x="112" y="13" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>
          <text x="18" y="138" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <text x="208" y="138" fontSize="12" fontWeight="700" fill="var(--fg)">C</text>
          <text x="114" y="145" fontSize="12" fontWeight="700" fill="var(--success)">D</text>
        </svg>
      </div>
    </div>
  );
}
