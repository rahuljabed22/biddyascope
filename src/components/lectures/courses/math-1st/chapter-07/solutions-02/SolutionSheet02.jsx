"use client";

import React, { useMemo, useState } from 'react';
import { Search, Eye, EyeOff, FileText, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import { PATTERN_DEEP_GUIDES } from '../lecture-02/patternGuideData.js';
import { PATTERN_1, PATTERN_2, PATTERN_3, PATTERN_4 } from './data/part1.js';
import { PATTERN_5, PATTERN_6, PATTERN_7, PATTERN_8 } from './data/part2.js';
import { PATTERN_9, PATTERN_10, PATTERN_11 } from './data/part3.js';

const ALL_PATTERNS = [
  PATTERN_1,
  PATTERN_2,
  PATTERN_3,
  PATTERN_4,
  PATTERN_5,
  PATTERN_6,
  PATTERN_7,
  PATTERN_8,
  PATTERN_9,
  PATTERN_10,
  PATTERN_11,
];
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBn(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function bnToEnDigits(str) {
  return str.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

function MathSpanText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('$') && part.endsWith('$') && part.length > 2 ? (
          <MathInline key={idx} tex={part.slice(1, -1)} />
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function RichMathText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="text-[var(--fg)] font-semibold">
              <MathSpanText text={part.slice(2, -2)} />
            </strong>
          );
        }
        return <MathSpanText key={idx} text={part} />;
      })}
    </>
  );
}

export default function SolutionSheet02() {
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState('full'); // 'full' | 'practice' | 'questions'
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

  return (
    <article className="space-y-5 text-[16px] leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">সমাধান শিট ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          যৌগিক কোণ — ১১টি সহজ প্যাটার্ন ও ৫৪টি সম্পূর্ণ সমাধান
        </h1>
        <p className="text-sm sm:text-[15px] text-[var(--muted)] mt-2">
          প্রতিটি প্যাটার্নের সহজ বাংলায় বিস্তারিত ব্যাখ্যার ঠিক নিচেই ওই প্যাটার্নের সবগুলো অঙ্ক দেওয়া আছে। চাইলে ওপরে
          <strong> “শুধু প্রশ্নপত্র (উত্তর ছাড়া)”</strong> বাটনে ক্লিক করে শুধু প্রশ্নগুলো দেখে নিজে সমাধান করতে পারো!
        </p>
      </header>

      {/* Search & 3-Mode Bar */}
      <div className="flex flex-col lg:flex-row gap-2.5 items-stretch lg:items-center justify-between">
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
        <div className="flex flex-wrap gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('full')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'full'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>সব সমাধান</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRevealed({});
              setViewMode('practice');
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'practice'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            <EyeOff className="w-4 h-4" />
            <span>লুকিয়ে প্র্যাকটিস</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('questions')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'questions'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>শুধু প্রশ্নপত্র (উত্তর ছাড়া)</span>
          </button>
        </div>
      </div>

      {normalizedQuery && (
        <div className="text-sm text-[var(--muted)]">
          খুঁজে পাওয়া গেছে: <strong>{toBn(totalVisible)}টি</strong> সমস্যা
          {totalVisible === 0 && ' — অন্য কোনো নম্বর বা শব্দ দিয়ে চেষ্টা করো।'}
        </div>
      )}

      {/* QUESTION-ONLY PRACTICE MODE (No answers, grouped by pattern!) */}
      {viewMode === 'questions' ? (
        <div className="space-y-6">
          <div className="pl-3.5 border-l-2 border-[var(--primary)] text-sm text-[var(--muted)]">
            <strong className="text-[var(--fg)]">প্রশ্নপত্র মোড (কোনো উত্তর নেই):</strong> প্রতিটি প্যাটার্নে কোন কোন অঙ্কগুলো আছে তা নিচে একসাথে দেওয়া হলো। নিজে খাতায় সমাধান করে পরে <strong>“সব সমাধান”</strong> বাটনে ক্লিক করে মিলিয়ে নাও।
          </div>
          {filteredPatterns.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-16 pt-2">
              <h2 className="pb-2 mb-3 text-lg sm:text-xl font-bold text-[var(--fg)] border-b-2 border-[var(--fg)]/20 flex flex-wrap items-baseline justify-between gap-2">
                <span>{group.title}</span>
                {group.gate && <span className="text-xs font-semibold text-[var(--muted)]">{group.gate}</span>}
              </h2>
              <ol className="divide-y divide-[var(--card-border)]/70">
                {group.problems.map((p) => (
                  <li key={p.num} className="py-2.5 text-[15px] sm:text-base leading-relaxed">
                    <span className="font-bold text-[var(--primary)] mr-2">{toBn(p.num)}।</span>
                    <RichMathText text={p.q} />
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : (
        /* PATTERN DEEP GUIDE + ALL PROBLEMS OF THAT PATTERN IMMEDIATELY BELOW */
        filteredPatterns.map((group, gIdx) => {
          const guide = PATTERN_DEEP_GUIDES.find((d) => d.id === `pat-${group.id.replace('pattern-', '')}`);
          return (
            <section key={group.id} className="pt-3">
              <h2
                id={group.id}
                className="scroll-mt-16 pt-5 pb-2 text-xl sm:text-2xl font-bold text-[var(--fg)] border-b-2 border-[var(--fg)]/20 flex flex-wrap items-baseline justify-between gap-2"
              >
                <span>{group.title}</span>
                {group.gate && (
                  <span className="text-xs sm:text-sm font-semibold text-[var(--muted)]">{group.gate}</span>
                )}
              </h2>

              {/* Full Simple Pattern Explanation right before its problems */}
              {!normalizedQuery && guide && (
                <div className="my-4 space-y-3 text-[15px] sm:text-base">
                  <div className="space-y-2">
                    <div className="font-bold text-[var(--primary)]">সহজ ভাষায় বুঝে নাও (কেন এটা কাজ করে):</div>
                    {guide.why.map((para, i) => (
                      <p key={i} className="text-[var(--fg)]/95 leading-relaxed">
                        <RichMathText text={para} />
                      </p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="pl-3.5 border-l-2 border-[var(--primary)] space-y-1.5 text-sm sm:text-[15px]">
                      <div className="font-bold text-[var(--primary)] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>কী দেখে চিনবে (৫ সেকেন্ড টেস্ট):</span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-[var(--muted)]">
                        {guide.litmus.map((it, i) => (
                          <li key={i}><RichMathText text={it} /></li>
                        ))}
                      </ul>
                    </div>

                    <div className="pl-3.5 border-l-2 border-[var(--success)] space-y-1.5 text-sm sm:text-[15px]">
                      <div className="font-bold text-[var(--success)]">ধাপে ধাপে কী করবে:</div>
                      <ul className="list-disc pl-4 space-y-1 text-[var(--muted)]">
                        {guide.roadmap.map((it, i) => (
                          <li key={i}><RichMathText text={it} /></li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pl-3.5 border-l-2 border-[var(--warning)] text-sm sm:text-[15px] text-[var(--muted)] flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-1 text-[var(--warning)]" />
                    <span><RichMathText text={guide.trap} /></span>
                  </div>
                </div>
              )}

              {/* Label introducing ALL problems of this pattern */}
              <div className="pt-2 pb-1 text-sm font-bold text-[var(--primary)] border-b border-dashed border-[var(--card-border)]">
                এই প্যাটার্নের সবগুলো অঙ্ক (মোট {toBn(group.problems.length)}টি — একটিও বাদ নেই)
              </div>

              {/* Problems List — Zero Outer Cards, Demo 3 Split on Desktop */}
              <div className="divide-y divide-[var(--card-border)]">
                {group.problems.map((p) => {
                  const showSolution = viewMode === 'full' || Boolean(revealed[p.num]);
                  return (
                    <div key={p.num} id={`prob-${p.num}`} className="py-4 sm:py-5 space-y-2.5">
                      <div className="font-semibold text-[15.5px] sm:text-[16.5px] text-[var(--fg)] leading-relaxed overflow-x-auto">
                        <span className="font-bold text-[var(--primary)] mr-1.5">সমস্যা {toBn(p.num)}।</span>
                        <RichMathText text={p.q} />
                      </div>

                      {viewMode === 'practice' && (
                        <div>
                          <button
                            type="button"
                            onClick={() => toggleReveal(p.num)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs sm:text-sm font-semibold text-[var(--primary)] inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {showSolution ? (
                              <>
                                <ChevronUp className="w-4 h-4" /> সমাধান লুকাও
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-4 h-4" /> সমাধান দেখো
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {showSolution && (
                        <div className="space-y-2 text-[15px]">
                          <div className="text-sm sm:text-[15px] text-[var(--muted)] space-y-1">
                            {p.given && (
                              <div>
                                <strong className="text-[var(--fg)]">দেওয়া আছে: </strong>
                                <RichMathText text={p.given} />
                              </div>
                            )}
                            <div>
                              <strong className="text-[var(--fg)]">সহজ যুক্তি: </strong>
                              <RichMathText text={p.logic} />
                            </div>
                          </div>

                          <div className="border-t border-[var(--card-border)]/70 divide-y divide-dashed divide-[var(--card-border)]/80">
                            {p.steps.map((st, sIdx) => (
                              <div
                                key={sIdx}
                                className="py-1.5 sm:py-2 md:grid md:grid-cols-[minmax(200px,35%)_1fr] md:gap-4 md:items-center"
                              >
                                {st.note ? (
                                  <div className="text-sm text-[var(--muted)] leading-relaxed md:pr-4 md:border-r md:border-[var(--card-border)]">
                                    <RichMathText text={st.note} />
                                  </div>
                                ) : (
                                  <div className="hidden md:block md:pr-4 md:border-r md:border-[var(--card-border)]" />
                                )}
                                <MathBlock tex={st.tex} className="!my-0 !py-0.5 text-[15px] sm:text-base" />
                              </div>
                            ))}
                          </div>

                          <div className="pt-1.5 flex items-center justify-between gap-2 text-[15px] sm:text-base">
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
          );
        })
      )}
    </article>
  );
}
