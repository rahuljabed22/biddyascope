"use client";

import React from 'react';

function Pill({ x, y, text, color = 'var(--fg)', border = 'var(--card-border)', w, anchor = 'middle' }) {
  const bw = w || Math.max(24, text.length * 6.8 + 12);
  const bx = anchor === 'start' ? x : anchor === 'end' ? x - bw : x - bw / 2;
  return (
    <g>
      <rect x={bx} y={y - 11.5} width={bw} height={17} rx="4" fill="var(--card)" stroke={border} strokeWidth="1" />
      <text x={bx + bw / 2} y={y + 0.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={color}>
        {text}
      </text>
    </g>
  );
}

export function SidesProofFig() {
  return (
    <figure className="my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <svg viewBox="0 0 260 165" className="w-full h-auto block select-none" role="img" aria-label="বিপরীত পার্শ্বে অন্তর্বিভক্তি">
          <line x1="18" y1="86" x2="242" y2="86" stroke="var(--primary)" strokeWidth="2.4" />
          <line x1="145" y1="24" x2="96" y2="144" stroke="var(--warning)" strokeWidth="1.9" strokeDasharray="5,3" />
          <circle cx="145" cy="24" r="4.5" fill="var(--success)" />
          <circle cx="96" cy="144" r="4.5" fill="var(--danger)" />
          <circle cx="120" cy="86" r="4.2" fill="var(--primary)" />
          <Pill x={196} y={24} text="P(x₁, y₁)" color="var(--success)" border="var(--success)" w={68} />
          <Pill x={152} y={144} text="Q(x₂, y₂)" color="var(--danger)" border="var(--danger)" w={68} />
          <Pill x={152} y={71} text="R (অন্তর্বিভক্ত)" color="var(--primary)" border="var(--primary)" w={86} />
          <Pill x={48} y={66} text="ax+by+c=0" color="var(--primary)" border="var(--primary)" w={76} />
          <Pill x={108} y={48} text="m₁" color="var(--warning)" border="var(--warning)" w={26} />
          <Pill x={84} y={114} text="m₂" color="var(--warning)" border="var(--warning)" w={26} />
        </svg>

        <svg viewBox="0 0 260 165" className="w-full h-auto block select-none" role="img" aria-label="একই পার্শ্বে বহির্বিভক্তি">
          <line x1="18" y1="132" x2="242" y2="132" stroke="var(--primary)" strokeWidth="2.4" />
          <line x1="168" y1="22" x2="108" y2="132" stroke="var(--warning)" strokeWidth="1.9" strokeDasharray="5,3" />
          <circle cx="168" cy="22" r="4.5" fill="var(--success)" />
          <circle cx="138" cy="77" r="4.5" fill="var(--success)" />
          <circle cx="108" cy="132" r="4.2" fill="var(--primary)" />
          <Pill x={212} y={22} text="P(x₁, y₁)" color="var(--success)" border="var(--success)" w={68} />
          <Pill x={190} y={77} text="Q(x₂, y₂)" color="var(--success)" border="var(--success)" w={68} />
          <Pill x={176} y={116} text="R (বহির্বিভক্ত)" color="var(--primary)" border="var(--primary)" w={86} />
          <Pill x={52} y={114} text="ax+by+c=0" color="var(--primary)" border="var(--primary)" w={76} />
        </svg>
      </div>
      <figcaption className="text-xs text-center text-[var(--muted)] mt-2">
        বামে: P ও Q বিপরীত পার্শ্বে থাকলে R বিন্দু PQ-কে অন্তর্বিভক্ত করে (−m₁/m₂); ডানে: একই পার্শ্বে থাকলে বহির্বিভক্ত করে (+m₁/m₂)
      </figcaption>
    </figure>
  );
}

export function IncenterProofFig() {
  return (
    <figure className="my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-3">
      <div className="flex justify-center">
        <svg viewBox="0 0 420 220" className="w-full max-w-[440px] h-auto block select-none" role="img" aria-label="ত্রিভুজের অন্তঃকেন্দ্র প্রমাণ চিত্র">
          <polygon points="195,28 58,186 356,186" fill="var(--primary)" fillOpacity="0.09" stroke="var(--fg)" strokeWidth="2" />
          {/* Angle bisector AD */}
          <line x1="195" y1="28" x2="188" y2="186" stroke="var(--primary)" strokeWidth="2" />
          {/* Angle bisector BE */}
          <line x1="58" y1="186" x2="264" y2="96" stroke="var(--success)" strokeWidth="2" />
          {/* Vertices & points */}
          <circle cx="195" cy="28" r="4.5" fill="var(--fg)" />
          <circle cx="58" cy="186" r="4.5" fill="var(--fg)" />
          <circle cx="356" cy="186" r="4.5" fill="var(--fg)" />
          <circle cx="188" cy="186" r="4.2" fill="var(--primary)" />
          <circle cx="264" cy="96" r="4" fill="var(--success)" />
          <circle cx="190" cy="129" r="5" fill="var(--danger)" />

          <Pill x={195} y={15} text="A(x₁, y₁)" color="var(--fg)" border="var(--fg)" w={70} />
          <Pill x={46} y={206} text="B(x₂, y₂)" color="var(--fg)" border="var(--fg)" w={70} />
          <Pill x={368} y={206} text="C(x₃, y₃)" color="var(--fg)" border="var(--fg)" w={70} />
          <Pill x={188} y={206} text="D" color="var(--primary)" border="var(--primary)" w={24} />
          <Pill x={294} y={92} text="E" color="var(--success)" border="var(--success)" w={24} />
          <Pill x={242} y={136} text="I (অন্তঃকেন্দ্র)" color="var(--danger)" border="var(--danger)" w={84} />
          <Pill x={94} y={102} text="AB = c" color="var(--warning)" border="var(--warning)" w={52} />
          <Pill x={312} y={132} text="AC = b" color="var(--warning)" border="var(--warning)" w={52} />
          <Pill x={122} y={172} text="BD" color="var(--primary)" border="var(--primary)" w={30} />
          <Pill x={274} y={172} text="DC" color="var(--primary)" border="var(--primary)" w={30} />
        </svg>
      </div>
      <figcaption className="text-xs text-center text-[var(--muted)] mt-2">
        ∠A-এর সমদ্বিখণ্ডক AD ⇒ BD : DC = c : b এবং △ABD-এ BI সমদ্বিখণ্ডক ⇒ AI : ID = (b + c) : a
      </figcaption>
    </figure>
  );
}
