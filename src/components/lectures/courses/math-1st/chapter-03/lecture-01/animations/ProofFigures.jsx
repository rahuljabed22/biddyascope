"use client";

import React from 'react';

export function RightTriangleProofFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4">
      <div className="sm:col-span-7 flex justify-center">
        <svg viewBox="0 0 320 205" className="w-full max-w-[330px] h-auto" role="img" aria-label="সমকোণী ত্রিভুজ OAP প্রমাণ চিত্র">
          <defs>
            <marker id="proof-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
            </marker>
          </defs>

          <line x1="25" y1="162" x2="298" y2="162" stroke="var(--muted)" strokeWidth="1.5" markerEnd="url(#proof-arr)" />
          <line x1="78" y1="192" x2="78" y2="16" stroke="var(--muted)" strokeWidth="1.5" markerEnd="url(#proof-arr)" />
          <text x="302" y="166" fontSize="13" fontWeight="600" fill="var(--muted)">X</text>
          <text x="12" y="166" fontSize="13" fill="var(--muted)">X&apos;</text>
          <text x="84" y="22" fontSize="13" fontWeight="600" fill="var(--muted)">Y</text>
          <text x="84" y="195" fontSize="13" fill="var(--muted)">Y&apos;</text>

          <polygon points="78,162 232,162 232,52" fill="var(--primary)" fillOpacity="0.11" />

          <path d="M 118 162 A 40 40 0 0 0 110.5 138.8" fill="none" stroke="var(--warning)" strokeWidth="2.4" />
          <text x="124" y="152" fontSize="14" fontWeight="700" fill="var(--warning)">θ</text>

          <polyline points="218,162 218,148 232,148" fill="none" stroke="var(--fg)" strokeWidth="1.5" />
          <text x="196" y="156" fontSize="12" fill="var(--muted)">90°</text>

          <line x1="78" y1="162" x2="232" y2="162" stroke="var(--primary)" strokeWidth="3" />
          <text x="135" y="182" fontSize="13" fontWeight="700" fill="var(--primary)">OA = x (ভূমি)</text>

          <line x1="232" y1="162" x2="232" y2="52" stroke="var(--success)" strokeWidth="3" />
          <text x="239" y="112" fontSize="13" fontWeight="700" fill="var(--success)">PA = y</text>
          <text x="239" y="128" fontSize="12" fill="var(--success)">(লম্ব)</text>

          <line x1="78" y1="162" x2="232" y2="52" stroke="var(--warning)" strokeWidth="3" />
          <text x="110" y="96" fontSize="13" fontWeight="700" fill="var(--warning)">OP = r (অতিভুজ)</text>

          <circle cx="78" cy="162" r="4" fill="var(--fg)" />
          <text x="61" y="178" fontSize="13" fontWeight="700" fill="var(--fg)">O</text>

          <circle cx="232" cy="162" r="4" fill="var(--primary)" />
          <text x="230" y="180" fontSize="13" fontWeight="700" fill="var(--fg)">A</text>

          <circle cx="232" cy="52" r="5.5" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.8" />
          <text x="176" y="38" fontSize="13" fontWeight="700" fill="var(--fg)">P(x, y) ≡ P(r, θ)</text>
        </svg>
      </div>

      <div className="sm:col-span-5 space-y-2 text-xs sm:text-sm">
        <div className="font-bold text-[var(--fg)]">সমকোণী △OAP থেকে সরাসরি পাঠ</div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-3 space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0 bg-[var(--warning)]" />
            <span><strong>অতিভুজ OP = r</strong> (মূলবিন্দু থেকে দূরত্ব)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0 bg-[var(--primary)]" />
            <span><strong>ভূমি OA = x</strong> (ভুজ = r cos θ)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0 bg-[var(--success)]" />
            <span><strong>লম্ব PA = y</strong> (কোটি = r sin θ)</span>
          </div>
        </div>
        <p className="text-xs text-[var(--muted)]">
          পিথাগোরাস থেকে: <span className="font-mono font-semibold text-[var(--fg)]">OA² + PA² = OP²</span> ⇒{' '}
          <span className="font-mono font-semibold text-[var(--fg)]">x² + y² = r²</span>
        </p>
      </div>
    </div>
  );
}

export function FourQuadrantsFig() {
  return (
    <div className="my-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span className="font-semibold text-[var(--fg)]">চারটি চতুর্ভাগে সূক্ষ্মকোণ α থেকে আসল কোণ θ</span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[var(--warning)]" />α (সূক্ষ্মকোণ)</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[var(--success)]" />θ ∈ [0, 2π]</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[var(--purple)]" />θ ∈ (−π, π]</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        {/* Q1 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
          <div className="font-bold mb-1 text-[var(--fg)]">১ম চতুর্ভাগ (+, +)</div>
          <svg viewBox="0 0 140 120" className="w-full max-w-[140px] h-auto">
            <line x1="12" y1="68" x2="128" y2="68" stroke="var(--muted)" strokeWidth="1.2" />
            <line x1="65" y1="112" x2="65" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
            <polygon points="65,68 112,68 112,26" fill="var(--primary)" fillOpacity="0.12" />
            <line x1="112" y1="68" x2="112" y2="26" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.2" />
            <line x1="65" y1="68" x2="112" y2="26" stroke="var(--primary)" strokeWidth="2.4" />
            <path d="M 93 68 A 28 28 0 0 0 86 49" fill="none" stroke="var(--success)" strokeWidth="2.4" />
            <text x="94" y="57" fontSize="12" fontWeight="700" fill="var(--success)">θ=α</text>
            <circle cx="112" cy="26" r="4" fill="var(--primary)" />
            <text x="106" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          </svg>
          <div className="font-mono font-semibold text-center mt-1 text-[var(--success)]">θ = α</div>
        </div>

        {/* Q2 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
          <div className="font-bold mb-1 text-[var(--fg)]">২য় চতুর্ভাগ (−, +)</div>
          <svg viewBox="0 0 140 120" className="w-full max-w-[140px] h-auto">
            <line x1="12" y1="68" x2="128" y2="68" stroke="var(--muted)" strokeWidth="1.2" />
            <line x1="75" y1="112" x2="75" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
            <polygon points="75,68 28,68 28,26" fill="var(--primary)" fillOpacity="0.12" />
            <line x1="28" y1="68" x2="28" y2="26" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.2" />
            <line x1="75" y1="68" x2="28" y2="26" stroke="var(--primary)" strokeWidth="2.4" />
            <path d="M 51 68 A 24 24 0 0 1 57 52" fill="none" stroke="var(--warning)" strokeWidth="2.2" />
            <text x="38" y="61" fontSize="12" fontWeight="700" fill="var(--warning)">α</text>
            <path d="M 103 68 A 28 28 0 0 0 54 49" fill="none" stroke="var(--success)" strokeWidth="2.4" />
            <text x="86" y="39" fontSize="12" fontWeight="700" fill="var(--success)">θ</text>
            <circle cx="28" cy="26" r="4" fill="var(--primary)" />
            <text x="20" y="20" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          </svg>
          <div className="font-mono font-semibold text-center mt-1 text-[var(--success)]">θ = π − α</div>
        </div>

        {/* Q3 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
          <div className="font-bold mb-1 text-[var(--fg)]">৩য় চতুর্ভাগ (−, −)</div>
          <svg viewBox="0 0 140 120" className="w-full max-w-[140px] h-auto">
            <line x1="12" y1="54" x2="128" y2="54" stroke="var(--muted)" strokeWidth="1.2" />
            <line x1="75" y1="112" x2="75" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
            <polygon points="75,54 30,54 30,96" fill="var(--primary)" fillOpacity="0.12" />
            <line x1="30" y1="54" x2="30" y2="96" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.2" />
            <line x1="75" y1="54" x2="30" y2="96" stroke="var(--primary)" strokeWidth="2.4" />
            <path d="M 52 54 A 23 23 0 0 0 58 70" fill="none" stroke="var(--warning)" strokeWidth="2.2" />
            <text x="39" y="71" fontSize="12" fontWeight="700" fill="var(--warning)">α</text>
            <path d="M 101 54 A 26 26 0 1 0 56 72" fill="none" stroke="var(--success)" strokeWidth="2.3" />
            <text x="86" y="29" fontSize="12" fontWeight="700" fill="var(--success)">π+α</text>
            <path d="M 108 54 A 33 33 0 0 1 51 77" fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="3,2" />
            <text x="83" y="96" fontSize="12" fontWeight="700" fill="var(--purple)">−π+α</text>
            <circle cx="30" cy="96" r="4" fill="var(--primary)" />
            <text x="16" y="106" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          </svg>
          <div className="font-mono font-semibold text-center mt-1 leading-tight">
            <span className="text-[var(--success)]">π + α</span> / <span className="text-[var(--purple)]">−π + α</span>
          </div>
        </div>

        {/* Q4 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 flex flex-col items-center">
          <div className="font-bold mb-1 text-[var(--fg)]">৪র্থ চতুর্ভাগ (+, −)</div>
          <svg viewBox="0 0 140 120" className="w-full max-w-[140px] h-auto">
            <line x1="12" y1="54" x2="128" y2="54" stroke="var(--muted)" strokeWidth="1.2" />
            <line x1="65" y1="112" x2="65" y2="10" stroke="var(--muted)" strokeWidth="1.2" />
            <polygon points="65,54 112,54 112,96" fill="var(--primary)" fillOpacity="0.12" />
            <line x1="112" y1="54" x2="112" y2="96" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.2" />
            <line x1="65" y1="54" x2="112" y2="96" stroke="var(--primary)" strokeWidth="2.4" />
            <path d="M 88 54 A 23 23 0 1 0 82 69" fill="none" stroke="var(--success)" strokeWidth="2.3" />
            <text x="18" y="34" fontSize="12" fontWeight="700" fill="var(--success)">2π−α</text>
            <path d="M 97 54 A 32 32 0 0 1 89 75" fill="none" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="3,2" />
            <text x="95" y="79" fontSize="12" fontWeight="700" fill="var(--purple)">−α</text>
            <circle cx="112" cy="96" r="4" fill="var(--primary)" />
            <text x="116" y="106" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          </svg>
          <div className="font-mono font-semibold text-center mt-1 leading-tight">
            <span className="text-[var(--success)]">2π − α</span> / <span className="text-[var(--purple)]">−α</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AxesCompassFig() {
  return (
    <div className="my-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex justify-center">
      <svg viewBox="0 0 340 165" className="w-full max-w-[340px] h-auto" role="img" aria-label="অক্ষের ওপরের বিন্দুর বিশেষ কোণ">
        <circle cx="170" cy="84" r="54" fill="none" stroke="var(--card-border)" strokeWidth="1.5" strokeDasharray="4,3" />
        <line x1="78" y1="84" x2="262" y2="84" stroke="var(--muted)" strokeWidth="1.6" />
        <line x1="170" y1="154" x2="170" y2="14" stroke="var(--muted)" strokeWidth="1.6" />
        <text x="157" y="99" fontSize="12" fill="var(--muted)">O</text>

        <circle cx="224" cy="84" r="5" fill="var(--primary)" />
        <text x="234" y="79" fontSize="12" fontWeight="700" fill="var(--fg)">(a, 0)</text>
        <text x="234" y="95" fontSize="12" fontWeight="700" fill="var(--primary)">θ = 0° (0)</text>

        <circle cx="170" cy="30" r="5" fill="var(--success)" />
        <text x="180" y="25" fontSize="12" fontWeight="700" fill="var(--fg)">(0, a)</text>
        <text x="180" y="40" fontSize="12" fontWeight="700" fill="var(--success)">θ = 90° (π/2)</text>

        <circle cx="116" cy="84" r="5" fill="var(--warning)" />
        <text x="34" y="79" fontSize="12" fontWeight="700" fill="var(--fg)">(−a, 0)</text>
        <text x="22" y="95" fontSize="12" fontWeight="700" fill="var(--warning)">θ = 180° (π)</text>

        <circle cx="170" cy="138" r="5" fill="var(--purple)" />
        <text x="180" y="138" fontSize="12" fontWeight="700" fill="var(--fg)">(0, −a)</text>
        <text x="180" y="153" fontSize="12" fontWeight="700" fill="var(--purple)">270° (3π/2) বা −90°</text>
      </svg>
    </div>
  );
}

export function PolarEquationShapesFig() {
  return (
    <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">সরলরেখা: r cos(θ−α) = k</div>
        <svg viewBox="0 0 168 134" className="w-full max-w-[168px] h-auto">
          <line x1="12" y1="108" x2="156" y2="108" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="34" y1="126" x2="34" y2="10" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="20" y1="6" x2="150" y2="118" stroke="var(--primary)" strokeWidth="2.4" />
          <line x1="34" y1="108" x2="86" y2="63" stroke="var(--success)" strokeWidth="2.2" />
          <line x1="34" y1="108" x2="54" y2="35" stroke="var(--warning)" strokeWidth="2" />
          <circle cx="86" cy="63" r="3.5" fill="var(--success)" />
          <circle cx="54" cy="35" r="4" fill="var(--warning)" />
          <text x="64" y="92" fontSize="12" fontWeight="700" fill="var(--success)">k</text>
          <text x="38" y="65" fontSize="12" fontWeight="700" fill="var(--warning)">r</text>
          <text x="92" y="61" fontSize="12" fontWeight="700" fill="var(--fg)">N (90°)</text>
          <text x="58" y="33" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          <text x="20" y="122" fontSize="12" fill="var(--muted)">O</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">x cosα + y sinα = k</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">বৃত্ত: r = 2a cosθ</div>
        <svg viewBox="0 0 168 134" className="w-full max-w-[168px] h-auto">
          <line x1="12" y1="70" x2="156" y2="70" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="36" y1="124" x2="36" y2="12" stroke="var(--muted)" strokeWidth="1.1" />
          <circle cx="86" cy="70" r="50" fill="var(--success)" fillOpacity="0.1" stroke="var(--success)" strokeWidth="2.3" />
          <line x1="36" y1="70" x2="112" y2="27" stroke="var(--warning)" strokeWidth="2.2" />
          <line x1="136" y1="70" x2="112" y2="27" stroke="var(--muted)" strokeDasharray="3,2" strokeWidth="1.3" />
          <circle cx="136" cy="70" r="3.5" fill="var(--fg)" />
          <circle cx="112" cy="27" r="4" fill="var(--warning)" />
          <text x="116" y="25" fontSize="12" fontWeight="700" fill="var(--fg)">P(90°)</text>
          <text x="128" y="86" fontSize="12" fontWeight="700" fill="var(--fg)">2a</text>
          <text x="64" y="48" fontSize="12" fontWeight="700" fill="var(--warning)">r</text>
          <text x="23" y="84" fontSize="12" fill="var(--muted)">O</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">x² + y² − 2ax = 0</div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 flex flex-col items-center">
        <div className="font-bold mb-1 text-[var(--fg)]">পরাবৃত্ত: r(1+cosθ) = 2</div>
        <svg viewBox="0 0 168 134" className="w-full max-w-[168px] h-auto">
          <line x1="12" y1="68" x2="156" y2="68" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="92" y1="126" x2="92" y2="10" stroke="var(--muted)" strokeWidth="1.1" />
          <path d="M 20 20 Q 116 44 116 68 Q 116 92 20 116" fill="none" stroke="var(--purple)" strokeWidth="2.4" />
          <circle cx="116" cy="68" r="4" fill="var(--purple)" />
          <circle cx="92" cy="68" r="3.5" fill="var(--fg)" />
          <line x1="92" y1="68" x2="62" y2="34" stroke="var(--warning)" strokeWidth="2" />
          <circle cx="62" cy="34" r="4" fill="var(--warning)" />
          <text x="120" y="64" fontSize="12" fontWeight="700" fill="var(--purple)">(1,0)</text>
          <text x="80" y="83" fontSize="12" fill="var(--muted)">O</text>
          <text x="68" y="54" fontSize="12" fontWeight="700" fill="var(--warning)">r</text>
        </svg>
        <div className="font-mono text-center text-[var(--muted)] mt-1">y² = −4(x − 1)</div>
      </div>
    </div>
  );
}
