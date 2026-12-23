"use client";

import React, { useMemo, useState } from 'react';
import { Search, Eye, EyeOff, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import { PATTERN_1, PATTERN_2 } from './data/part1.js';
import { PATTERN_3, PATTERN_4, PATTERN_5 } from './data/part2.js';
import { PATTERN_6, PATTERN_7 } from './data/part3.js';

const ALL_PATTERNS = [PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4, PATTERN_5, PATTERN_6, PATTERN_7];
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBn(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function bnToEnDigits(str) {
  return str.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

function RichMathText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathInline key={idx} tex={part.slice(1, -1)} />;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="text-[var(--fg)] font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export default function SolutionSheet02() {
  const [query, setQuery] = useState('');
  const [practiceMode, setPracticeMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  const normalizedQuery = useMemo(() => bnToEnDigits(query.trim()).toLowerCase(), [query]);

  const filteredPatterns = useMemo(() => {
    if (!normalizedQuery) return ALL_PATTERNS;
    const isPureNumber = /^\d+$/.test(normalizedQuery);
    return ALL_PATTERNS.map((grp) => ({
      ...grp,
      problems: grp.problems.filter((p) => {
        if (isPureNumber) return String(p.num) === normalizedQuery;
        const hay = `${p.num} ${toBn(p.num)} ${p.q} ${p.given || ''} ${p.logic} ${p.ans} ${grp.title}`.toLowerCase();
        return hay.includes(normalizedQuery);
      }),
    })).filter((grp) => grp.problems.length > 0);
  }, [normalizedQuery]);

  const totalVisible = useMemo(
    () => filteredPatterns.reduce((acc, g) => acc + g.problems.length, 0),
    [filteredPatterns]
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
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">সমাধান শিট ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          যৌগিক কোণের ত্রিকোণমিতিক অনুপাত — ৫৪টি সম্পূর্ণ বিস্তারিত সমাধান
        </h1>
        <p className="text-sm text-[var(--muted)] mt-2">
          ৭টি প্যাটার্নে সাজিয়ে প্রতিটি অঙ্কের চেনার সিগন্যাল, কমন ভুল (Trap) এবং একটিও ধাপ বাদ না দিয়ে সম্পূর্ণ
          লাইন-বাই-লাইন সমাধান দেওয়া হয়েছে।
        </p>
      </header>

      {/* Search & Practice Mode Bar */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="সমস্যা নম্বর (যেমন ৫৩) বা বিষয় (যেমন tan 70, বিয়োজন, ৪৫°, 15°)..."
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

      {/* Pattern Groups — Demo 3 Open Zero-Box + Desktop 2-Column Split Steps */}
      {filteredPatterns.map((group) => (
        <section key={group.id} className="pt-2">
          <h2
            id={group.id}
            className="scroll-mt-16 pt-5 pb-2 text-lg sm:text-xl font-bold text-[var(--fg)] border-b-2 border-[var(--fg)]/20 flex flex-wrap items-baseline justify-between gap-2"
          >
            <span>{group.title}</span>
          </h2>

          {!normalizedQuery && (
            <div className="my-3 pl-3.5 border-l-2 border-[var(--primary)] space-y-1.5 text-xs sm:text-sm">
              <div>
                <strong className="text-[var(--primary)]">প্রশ্ন চেনার সিগন্যাল: </strong>
                <span className="text-[var(--muted)]">{group.signal}</span>
              </div>
              <div>
                <strong className="text-[var(--success)]">কোনটার পরে কী করবে: </strong>
                <span className="text-[var(--muted)]">{group.action}</span>
              </div>
              <div className="flex items-start gap-1.5 text-[var(--warning)]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  <strong>কমন ভুল (Trap): </strong>
                  <span className="text-[var(--muted)]">{group.trap}</span>
                </span>
              </div>
              <div className="pt-1 flex flex-wrap gap-x-6 gap-y-1">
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
                  <div className="font-semibold text-[var(--fg)] leading-relaxed overflow-x-auto">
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
                            <ChevronDown className="w-4 h-4" /> সম্পূর্ণ ধাপে ধাপে সমাধান দেখো
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {showSolution && (
                    <div className="space-y-2 text-sm sm:text-[15px]">
                      <div className="text-xs sm:text-sm text-[var(--muted)] space-y-1">
                        {p.given && (
                          <div>
                            <strong className="text-[var(--fg)]">দেওয়া আছে: </strong>
                            <RichMathText text={p.given} />
                          </div>
                        )}
                        <div>
                          <strong className="text-[var(--fg)]">কৌশল ও যুক্তি: </strong>
                          <RichMathText text={p.logic} />
                        </div>
                      </div>

                      {/* Demo 3: Desktop 2-Col Split (Left = Logic Note, Right = Open Math) | Mobile = Open 1-Col */}
                      <div className="border-t border-[var(--card-border)]/70 divide-y divide-dashed divide-[var(--card-border)]/80">
                        {p.steps.map((st, sIdx) => (
                          <div
                            key={sIdx}
                            className="py-1.5 sm:py-2 md:grid md:grid-cols-[minmax(200px,35%)_1fr] md:gap-4 md:items-center"
                          >
                            {st.note ? (
                              <div className="text-xs sm:text-[13.5px] text-[var(--muted)] leading-relaxed md:pr-4 md:border-r md:border-[var(--card-border)]">
                                <RichMathText text={st.note} />
                              </div>
                            ) : (
                              <div className="hidden md:block md:pr-4 md:border-r md:border-[var(--card-border)]" />
                            )}
                            <MathBlock tex={st.tex} className="!my-0 !py-0.5 text-sm sm:text-[15px]" />
                          </div>
                        ))}
                      </div>

                      <div className="pt-1.5 flex items-center justify-between gap-2 text-sm sm:text-[15px]">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="font-bold text-[var(--success)]">উত্তর:</span>
                          <span className="font-semibold text-[var(--fg)] overflow-x-auto">
                            <MathInline tex={p.ans} />
                          </span>
                        </div>
                        <span className="text-[var(--muted)] select-none shrink-0" aria-hidden="true">∎</span>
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
