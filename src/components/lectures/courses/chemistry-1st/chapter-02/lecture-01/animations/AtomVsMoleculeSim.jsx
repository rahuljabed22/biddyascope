"use client";

import React, { useState } from 'react';

const CASES = {
  H: {
    title: 'H',
    kind: 'পরমাণু (একা)',
    kindColor: 'var(--danger)',
    mol: '০টি (অণু নয়)',
    atom: '১টি H পরমাণু',
    explain: 'কোনো সংখ্যা নেই — মানে মাত্র ১টি একা হাইড্রোজেন পরমাণু। কারও সাথে জোড়া লাগানো নয়।',
  },
  '2H': {
    title: '2H',
    kind: '২টি আলাদা পরমাণু',
    kindColor: 'var(--danger)',
    mol: '০টি (বন্ধন নেই)',
    atom: '২টি আলাদা H',
    explain: 'সামনে বড় ২ লেখা — মানে ২টি হাইড্রোজেন পরমাণু আলাদা আলাদা বসে আছে, হাত ধরাধরি (বন্ধন) করেনি!',
  },
  H2: {
    title: 'H₂',
    kind: 'মৌলিক অণু',
    kindColor: 'var(--primary)',
    mol: '১টি H₂ অণু',
    atom: '২টি H (জোড়া লাগানো)',
    explain: 'ডান পাশে নিচে ছোট ২ লেখা — মানে ২টি H পরমাণু রাসায়নিক বন্ধনে জোড়া লেগে ১টি পূর্ণাঙ্গ অণু বানিয়েছে!',
  },
  '2H2': {
    title: '2H₂',
    kind: '২টি মৌলিক অণু',
    kindColor: 'var(--primary)',
    mol: '২টি H₂ অণু',
    atom: '২ × ২ = ৪টি H',
    explain: 'সামনের ২ বলছে এমন জোড়া (অণু) আছে ২টি, আর নিচের ২ বলছে প্রতি জোড়ায় ২টি করে H আছে। মোট পরমাণু ৪টি!',
  },
  H2O: {
    title: 'H₂O',
    kind: 'যৌগিক অণু',
    kindColor: 'var(--warning)',
    mol: '১টি পানির অণু',
    atom: '৩টি (২টি H + ১টি O)',
    explain: 'ভিন্ন মৌলের পরমাণু জোড়া লেগেছে: ১টি O-এর সাথে ২টি H হাত ধরে তৈরি করেছে ১টি পানির অণু।',
  },
  '2H2O': {
    title: '2H₂O',
    kind: '২টি যৌগিক অণু',
    kindColor: 'var(--warning)',
    mol: '২টি পানির অণু',
    atom: '৬টি (৪টি H + ২টি O)',
    explain: 'সামনের ২ বলছে ২টি আলাদা পানির অণু আছে। প্রতিটি অণুতে ২টি H ও ১টি O—তাই মোট ৪টি H ও ২টি O পরমাণু।',
  },
};

function AtomCircle({ cx, cy, r, label, fill }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <text x={cx} y={cy + 5} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

function BondLine({ x1, y1, x2, y2 }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="var(--fg)"
      strokeWidth="4"
      strokeLinecap="round"
      opacity="0.6"
    />
  );
}

export default function AtomVsMoleculeSim() {
  const [selected, setSelected] = useState('2H');
  const c = CASES[selected];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-xs font-semibold text-[var(--muted)] mr-1">ক্লিক করে দেখো:</span>
        {Object.keys(CASES).map((k) => {
          const active = selected === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`min-h-[38px] px-3 rounded-lg font-mono text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)] hover:border-[var(--primary)]'
              }`}
            >
              {CASES[k].title}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 260 140"
            className="w-full max-w-[280px] h-[140px] rounded-xl border border-[var(--card-border)] bg-[var(--card)]"
          >
            {selected === 'H' && <AtomCircle cx={130} cy={70} r={22} label="H" fill="var(--danger)" />}
            {selected === '2H' && (
              <>
                <AtomCircle cx={76} cy={70} r={22} label="H" fill="var(--danger)" />
                <AtomCircle cx={184} cy={70} r={22} label="H" fill="var(--danger)" />
                <text x={130} y={75} textAnchor="middle" fill="var(--muted)" fontSize="12">
                  আলাদা
                </text>
              </>
            )}
            {selected === 'H2' && (
              <>
                <BondLine x1={100} y1={70} x2={160} y2={70} />
                <AtomCircle cx={100} cy={70} r={22} label="H" fill="var(--primary)" />
                <AtomCircle cx={160} cy={70} r={22} label="H" fill="var(--primary)" />
                <text x={130} y={118} textAnchor="middle" fill="var(--muted)" fontSize="12">
                  ১টি অণু (বন্ধনে যুক্ত)
                </text>
              </>
            )}
            {selected === '2H2' && (
              <>
                <BondLine x1={44} y1={68} x2={88} y2={68} />
                <AtomCircle cx={44} cy={68} r={18} label="H" fill="var(--primary)" />
                <AtomCircle cx={88} cy={68} r={18} label="H" fill="var(--primary)" />
                <BondLine x1={172} y1={68} x2={216} y2={68} />
                <AtomCircle cx={172} cy={68} r={18} label="H" fill="var(--primary)" />
                <AtomCircle cx={216} cy={68} r={18} label="H" fill="var(--primary)" />
                <text x={66} y={114} textAnchor="middle" fill="var(--muted)" fontSize="12">
                  অণু ১
                </text>
                <text x={194} y={114} textAnchor="middle" fill="var(--muted)" fontSize="12">
                  অণু ২
                </text>
              </>
            )}
            {selected === 'H2O' && (
              <>
                <BondLine x1={130} y1={54} x2={92} y2={92} />
                <BondLine x1={130} y1={54} x2={168} y2={92} />
                <AtomCircle cx={130} cy={54} r={22} label="O" fill="var(--warning)" />
                <AtomCircle cx={92} cy={92} r={16} label="H" fill="var(--primary)" />
                <AtomCircle cx={168} cy={92} r={16} label="H" fill="var(--primary)" />
              </>
            )}
            {selected === '2H2O' && (
              <>
                <BondLine x1={70} y1={52} x2={42} y2={86} />
                <BondLine x1={70} y1={52} x2={98} y2={86} />
                <AtomCircle cx={70} cy={52} r={18} label="O" fill="var(--warning)" />
                <AtomCircle cx={42} cy={86} r={13} label="H" fill="var(--primary)" />
                <AtomCircle cx={98} cy={86} r={13} label="H" fill="var(--primary)" />
                <BondLine x1={190} y1={52} x2={162} y2={86} />
                <BondLine x1={190} y1={52} x2={218} y2={86} />
                <AtomCircle cx={190} cy={52} r={18} label="O" fill="var(--warning)" />
                <AtomCircle cx={162} cy={86} r={13} label="H" fill="var(--primary)" />
                <AtomCircle cx={218} cy={86} r={13} label="H" fill="var(--primary)" />
              </>
            )}
          </svg>
        </div>

        <div className="sm:col-span-6 space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-lg font-extrabold font-mono text-[var(--fg)]">{c.title}</span>
            <span
              className="px-2.5 py-0.5 rounded-md font-semibold text-xs"
              style={{
                color: c.kindColor,
                backgroundColor: `color-mix(in srgb, ${c.kindColor} 15%, transparent)`,
              }}
            >
              {c.kind}
            </span>
          </div>
          <p className="text-[var(--muted)] leading-relaxed">{c.explain}</p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">অণুর সংখ্যা</div>
              <div className="font-mono font-bold text-xs sm:text-sm text-[var(--fg)]">{c.mol}</div>
            </div>
            <div className="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">মোট পরমাণু</div>
              <div className="font-mono font-bold text-xs sm:text-sm text-[var(--fg)]">{c.atom}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
