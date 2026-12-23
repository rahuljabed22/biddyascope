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

      {/* Concept Groups — Demo 3 Open Zero-Box + Desktop 2-Column Split */}
      {filteredGroups.map((group) => (
        <section key={group.id} className="pt-2">
          <h2
            id={group.id}
            className="scroll-mt-16 pt-5 pb-2 text-lg sm:text-xl font-bold text-[var(--fg)] border-b-2 border-[var(--fg)]/20"
          >
            {group.title}
          </h2>

          {/* Open Group Formula Strip */}
          {!normalizedQuery && (
            <div className="my-3 pl-3.5 border-l-2 border-[var(--primary)] space-y-1 text-xs sm:text-sm">
              <div className="font-bold text-[var(--primary)]">একনজরে এই অংশের মূল সূত্রসমূহ</div>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {group.formulas.map((f, i) => (
                  <div key={i} className="text-xs text-[var(--muted)] overflow-x-auto">
                    <span className="text-[var(--fg)]"><MathInline tex={f.tex} /></span>
                    {f.note && <span className="ml-1.5">— {f.note}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Problems List — Zero Outer Cards */}
          <div className="divide-y divide-[var(--card-border)]">
            {group.problems.map((p) => {
              const showSolution = !practiceMode || Boolean(revealed[p.num]);
              return (
                <div key={p.num} id={`prob-${p.num}`} className="py-4 sm:py-5 space-y-2.5">
                  <div className="font-semibold text-[var(--fg)] leading-relaxed">
                    <span className="font-bold text-[var(--primary)] mr-1.5">সমস্যা {toBn(p.num)}।</span>
                    <RichMathText text={p.q} />
                  </div>

                  {practiceMode && (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleReveal(p.num)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-semibold text-[var(--primary)] inline-flex items-center gap-1.5 cursor-pointer"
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

                  {/* Demo 3: Desktop 2-Col Split (Left = Given + Logic + Diagram, Right = Open Math Steps + Answer) */}
                  {showSolution && (
                    <div className="pt-2 border-t border-[var(--card-border)]/70 md:grid md:grid-cols-[minmax(220px,36%)_1fr] md:gap-5 md:items-start space-y-2.5 md:space-y-0 text-sm sm:text-[15px]">
                      <div className="text-xs sm:text-[13.5px] text-[var(--muted)] space-y-1.5 md:pr-4 md:border-r md:border-[var(--card-border)]">
                        <div>
                          <strong className="text-[var(--fg)]">দেওয়া আছে: </strong>
                          <RichMathText text={p.given} />
                        </div>
                        <div>
                          <strong className="text-[var(--fg)]">সহজ যুক্তি: </strong>
                          <RichMathText text={p.logic} />
                        </div>
                        {p.diagram && <PvDiagram type={p.diagram} />}
                      </div>

                      <div className="space-y-1 min-w-0">
                        {p.steps.map((tex, sIdx) => (
                          <MathBlock key={sIdx} tex={tex} className="!my-1 !py-0.5 text-sm sm:text-[15px]" />
                        ))}

                        <div className="pt-2 flex items-center justify-between gap-2 text-sm sm:text-[15px]">
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="font-bold text-[var(--success)]">উত্তর:</span>
                            <span className="font-semibold text-[var(--fg)] overflow-x-auto">
                              <MathInline tex={p.ans} />
                            </span>
                          </div>
                          <span className="text-[var(--muted)] select-none shrink-0" aria-hidden="true">∎</span>
                        </div>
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
