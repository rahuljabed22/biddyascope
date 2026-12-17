"use client";

import React, { useMemo, useState } from 'react';
import { Search, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import { GROUP_1 } from './data/group1.js';
import { GROUP_2 } from './data/group2.js';
import { GROUP_3 } from './data/group3.js';
import { GROUP_4 } from './data/group4.js';
import { GROUP_5 } from './data/group5.js';
import { GROUP_6 } from './data/group6.js';

const ALL_GROUPS = [GROUP_1, GROUP_2, GROUP_3, GROUP_4, GROUP_5, GROUP_6];

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBn(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function bnToEnDigits(str) {
  return str.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

function RichMathText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathInline key={idx} tex={part.slice(1, -1)} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function PvDiagram({ type }) {
  if (type === 'pv59') {
    return (
      <div className="my-3 flex justify-center">
        <svg viewBox="0 0 280 175" className="w-full max-w-[280px] h-auto text-[var(--fg)]" role="img" aria-label="P-N-M এবং P-L-M পথের P-V লেখচিত্র">
          {/* Axes */}
          <line x1="42" y1="145" x2="255" y2="145" stroke="var(--muted)" strokeWidth="1.6" />
          <line x1="42" y1="145" x2="42" y2="18" stroke="var(--muted)" strokeWidth="1.6" />
          <polygon points="255,145 247,141 247,149" fill="var(--muted)" />
          <polygon points="42,18 38,26 46,26" fill="var(--muted)" />
          <text x="250" y="162" fontSize="12" fontWeight="700" fill="var(--fg)">V</text>
          <text x="24" y="25" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>
          <text x="30" y="159" fontSize="11" fill="var(--muted)">O</text>

          {/* Rectangle P-N-M-L */}
          <path d="M 80 46 L 210 46 L 210 118" fill="none" stroke="var(--primary)" strokeWidth="2.4" />
          <path d="M 80 46 L 80 118 L 210 118" fill="none" stroke="var(--warning)" strokeWidth="2.4" strokeDasharray="5 3" />

          {/* Arrows */}
          <polygon points="150,46 141,41 141,51" fill="var(--primary)" />
          <polygon points="210,86 205,77 215,77" fill="var(--primary)" />
          <polygon points="80,86 75,77 85,77" fill="var(--warning)" />
          <polygon points="150,118 141,113 141,123" fill="var(--warning)" />

          {/* Points */}
          {[
            [80, 46, 'P', -14, -6],
            [210, 46, 'N', 8, -6],
            [210, 118, 'M', 8, 12],
            [80, 118, 'L', -14, 12],
          ].map(([x, y, label, dx, dy]) => (
            <g key={label}>
              <circle cx={x} cy={y} r="3.6" fill="var(--fg)" />
              <text x={x + dx} y={y + dy} fontSize="12" fontWeight="700" fill="var(--fg)">{label}</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'pv60') {
    return (
      <div className="my-3 flex justify-center">
        <svg viewBox="0 0 300 185" className="w-full max-w-[300px] h-auto text-[var(--fg)]" role="img" aria-label="A থেকে B সংকোচনের ট্রাপিজিয়াম P-V লেখচিত্র">
          {/* Axes */}
          <line x1="56" y1="145" x2="275" y2="145" stroke="var(--muted)" strokeWidth="1.6" />
          <line x1="56" y1="145" x2="56" y2="16" stroke="var(--muted)" strokeWidth="1.6" />
          <polygon points="275,145 267,141 267,149" fill="var(--muted)" />
          <polygon points="56,16 52,24 60,24" fill="var(--muted)" />
          <text x="234" y="176" fontSize="11" fontWeight="700" fill="var(--fg)">V (m³)</text>
          <text x="10" y="24" fontSize="11" fontWeight="700" fill="var(--fg)">P (kPa)</text>

          {/* Shaded trapezoid */}
          <polygon points="106,44 226,104 226,145 106,145" fill="var(--primary)" fillOpacity="0.16" />

          {/* Dashed projections */}
          <line x1="56" y1="44" x2="106" y2="44" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="56" y1="104" x2="226" y2="104" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="106" y1="44" x2="106" y2="145" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="226" y1="104" x2="226" y2="145" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Line A -> B */}
          <line x1="226" y1="104" x2="106" y2="44" stroke="var(--primary)" strokeWidth="2.6" />
          <polygon points="160,71 171,71 166,80" fill="var(--primary)" />

          {/* Points & labels */}
          <circle cx="106" cy="44" r="3.6" fill="var(--fg)" />
          <text x="104" y="34" fontSize="12" fontWeight="700" fill="var(--fg)">B</text>
          <circle cx="226" cy="104" r="3.6" fill="var(--fg)" />
          <text x="232" y="102" fontSize="12" fontWeight="700" fill="var(--fg)">A</text>

          <text x="24" y="48" fontSize="11" fill="var(--fg)">300</text>
          <text x="24" y="108" fontSize="11" fill="var(--fg)">120</text>
          <text x="90" y="160" fontSize="11" fill="var(--fg)">0.010</text>
          <text x="210" y="160" fontSize="11" fill="var(--fg)">0.030</text>
        </svg>
      </div>
    );
  }

  if (type === 'pv61') {
    return (
      <div className="my-3 flex justify-center">
        <svg viewBox="0 0 290 185" className="w-full max-w-[290px] h-auto text-[var(--fg)]" role="img" aria-label="ABC চক্রের ত্রিভুজ P-V লেখচিত্র">
          {/* Axes */}
          <line x1="44" y1="150" x2="268" y2="150" stroke="var(--muted)" strokeWidth="1.6" />
          <line x1="44" y1="150" x2="44" y2="16" stroke="var(--muted)" strokeWidth="1.6" />
          <polygon points="268,150 260,146 260,154" fill="var(--muted)" />
          <polygon points="44,16 40,24 48,24" fill="var(--muted)" />
          <text x="255" y="168" fontSize="12" fontWeight="700" fill="var(--fg)">V</text>
          <text x="26" y="24" fontSize="12" fontWeight="700" fill="var(--fg)">P</text>

          {/* Shaded Triangle ABC */}
          <polygon points="92,118 212,42 212,118" fill="var(--success)" fillOpacity="0.18" stroke="var(--success)" strokeWidth="2.4" />

          {/* Clockwise arrows */}
          <polygon points="154,79 144,79 150,88" fill="var(--success)" />
          <polygon points="212,86 207,77 217,77" fill="var(--success)" />
          <polygon points="148,118 157,113 157,123" fill="var(--success)" />

          {/* Points & coordinates */}
          <circle cx="92" cy="118" r="3.6" fill="var(--fg)" />
          <text x="52" y="135" fontSize="11" fontWeight="700" fill="var(--fg)">A (P, V)</text>
          <circle cx="212" cy="42" r="3.6" fill="var(--fg)" />
          <text x="196" y="32" fontSize="11" fontWeight="700" fill="var(--fg)">B (3P, 3V)</text>
          <circle cx="212" cy="118" r="3.6" fill="var(--fg)" />
          <text x="218" y="122" fontSize="11" fontWeight="700" fill="var(--fg)">C (P, 3V)</text>
        </svg>
      </div>
    );
  }

  return null;
}

export default function NumericalSheet() {
  const [query, setQuery] = useState('');
  const [practiceMode, setPracticeMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  const normalizedQuery = useMemo(() => bnToEnDigits(query.trim()).toLowerCase(), [query]);

  const filteredGroups = useMemo(() => {
    if (!normalizedQuery) return ALL_GROUPS;
    const isPureNumber = /^\d+$/.test(normalizedQuery);
    return ALL_GROUPS.map((grp) => ({
      ...grp,
      problems: grp.problems.filter((p) => {
        if (isPureNumber) return String(p.num) === normalizedQuery;
        const hay = `${p.num} ${toBn(p.num)} ${p.q} ${p.given} ${p.logic} ${p.ans}`.toLowerCase();
        return hay.includes(normalizedQuery);
      }),
    })).filter((grp) => grp.problems.length > 0);
  }, [normalizedQuery]);

  const totalVisible = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.problems.length, 0),
    [filteredGroups]
  );

  const toggleReveal = (num) => {
    setRevealed((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const togglePracticeMode = () => {
    setPracticeMode((prev) => {
      if (!prev) setRevealed({});
      return !prev;
    });
  };

  return (
    <article className="space-y-5 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">নিউমেরিকাল শিট</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          তাপগতিবিদ্যা — ১৮৩টি গাণিতিক সমস্যা ও সহজ সমাধান
        </h1>
        <p className="text-sm text-[var(--muted)] mt-2">
          প্রতিটি অঙ্ককে জটিল না করে সবচেয়ে সহজ যুক্তি ও ধাপে ধাপে সমাধান করা হয়েছে। চাইলে প্র্যাকটিস মোড চালু করে আগে নিজে চেষ্টা করে তারপর সমাধান মিলিয়ে নিতে পারো।
        </p>
      </header>

      {/* Compact Search & Practice Mode Bar */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="সমস্যা নম্বর (যেমন ৭২) বা বিষয় (যেমন টায়ার, কার্নো, এন্ট্রপি)..."
            className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
        <button
          type="button"
          onClick={togglePracticeMode}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 ${
            practiceMode
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)]'
          }`}
        >
          {practiceMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{practiceMode ? 'সব সমাধান দেখাও' : 'সমাধান লুকাও (প্র্যাকটিস)'}</span>
        </button>
      </div>

      {normalizedQuery && (
        <div className="text-xs text-[var(--muted)]">
          খুঁজে পাওয়া গেছে: <strong>{toBn(totalVisible)}টি</strong> সমস্যা
          {totalVisible === 0 && ' — অন্য কোনো নম্বর বা শব্দ দিয়ে চেষ্টা করো।'}
        </div>
      )}

      {/* Concept Groups */}
      {filteredGroups.map((group) => (
        <section key={group.id} className="space-y-4">
          <h2
            id={group.id}
            className="scroll-mt-20 pt-6 pb-2.5 text-xl sm:text-2xl font-bold text-[var(--fg)] border-b border-[var(--card-border)]"
          >
            {group.title}
          </h2>

          {/* Group Formula Reference Card */}
          {!normalizedQuery && (
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2.5">
              <div className="text-sm font-bold text-[var(--primary)]">একনজরে এই অংশের মূল সূত্রসমূহ</div>
              <div className="space-y-2">
                {group.formulas.map((f, i) => (
                  <div key={i} className="pb-2 last:pb-0 border-b last:border-b-0 border-[var(--card-border)]">
                    <div className="overflow-x-auto py-0.5">
                      <MathInline tex={f.tex} />
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-1">{f.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Problems List */}
          <div className="space-y-4">
            {group.problems.map((p) => {
              const showSolution = !practiceMode || Boolean(revealed[p.num]);
              return (
                <div
                  key={p.num}
                  id={`prob-${p.num}`}
                  className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 sm:p-5 space-y-3"
                >
                  {/* Problem Statement */}
                  <div className="flex items-start gap-2.5">
                    <span className="shrink-0 inline-flex items-center justify-center min-w-[68px] px-2.5 py-1 rounded-lg bg-[var(--primary)]/12 text-[var(--primary)] text-xs font-bold mt-0.5">
                      সমস্যা {toBn(p.num)}
                    </span>
                    <div className="font-semibold text-[var(--fg)] leading-relaxed flex-1 min-w-0">
                      <RichMathText text={p.q} />
                    </div>
                  </div>

                  {/* Co-located P-V Diagram if present */}
                  {p.diagram && <PvDiagram type={p.diagram} />}

                  {/* Practice Mode Toggle per Card */}
                  {practiceMode && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleReveal(p.num)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] text-xs font-semibold text-[var(--primary)] flex items-center gap-1.5 cursor-pointer"
                      >
                        {showSolution ? (
                          <>
                            <ChevronUp className="w-4 h-4" /> সমাধান লুকাও
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" /> সহজ সমাধান ও উত্তর দেখো
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Step-by-Step Logical Solution */}
                  {showSolution && (
                    <div className="pt-3 border-t border-[var(--card-border)] space-y-2.5 text-sm sm:text-[15px]">
                      <div className="text-[var(--muted)]">
                        <strong className="text-[var(--fg)]">দেওয়া আছে: </strong>
                        <RichMathText text={p.given} />
                      </div>

                      <div className="text-[var(--muted)]">
                        <strong className="text-[var(--fg)]">সহজ যুক্তি: </strong>
                        <RichMathText text={p.logic} />
                      </div>

                      <div className="space-y-1.5">
                        {p.steps.map((tex, sIdx) => (
                          <MathBlock key={sIdx} tex={tex} className="my-1.5 py-2.5 text-sm" />
                        ))}
                      </div>

                      <div className="rounded-lg bg-[var(--success)]/10 border border-[var(--success)]/30 px-3.5 py-2 text-sm flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[var(--success)]">উত্তর:</span>
                        <span className="font-semibold text-[var(--fg)] overflow-x-auto">
                          <MathInline tex={p.ans} />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </article>
  );
}
