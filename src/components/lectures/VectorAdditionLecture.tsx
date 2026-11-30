"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Pause, Play, RotateCcw, Sparkles } from "lucide-react";

interface Props {
  lang: "bn" | "en";
}

export default function VectorAdditionLecture({ lang }: Props) {
  const isBn = lang === "bn";
  const [p, setP] = useState(6);
  const [q, setQ] = useState(5);
  const [alphaDeg, setAlphaDeg] = useState(60);
  const [autoPlay, setAutoPlay] = useState(false);
  const [activeTab, setActiveTab] = useState<"concept" | "special" | "quiz">(
    "concept"
  );
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  useEffect(() => {
    if (!autoPlay) return;
    let rafId = 0;
    let dir = 1;
    let current = alphaDeg;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      current += dir * 34 * dt;
      if (current >= 180) {
        current = 180;
        dir = -1;
      } else if (current <= 0) {
        current = 0;
        dir = 1;
      }
      setAlphaDeg(Math.round(current));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay]);

  const rad = (alphaDeg * Math.PI) / 180;
  const rx = p + q * Math.cos(rad);
  const ry = q * Math.sin(rad);
  const resultant = Math.sqrt(rx * rx + ry * ry);
  const thetaRad = Math.atan2(ry, rx);
  const thetaDeg = ((thetaRad * 180) / Math.PI + 360) % 360;

  // SVG coordinate projection (origin at 180, 230; scale 14px/unit)
  const ox = 180;
  const oy = 230;
  const scale = 14;
  const px = ox + p * scale;
  const py = oy;
  const qx = ox + q * Math.cos(rad) * scale;
  const qy = oy - q * Math.sin(rad) * scale;
  const rxSvg = ox + rx * scale;
  const rySvg = oy - ry * scale;

  // Angle arc for alpha
  const arcR = 36;
  const arcEndX = ox + arcR * Math.cos(rad);
  const arcEndY = oy - arcR * Math.sin(rad);
  const largeArc = alphaDeg > 180 ? 1 : 0;

  const quizOptions = [
    "R = √(P² + Q²)",
    "R = P + Q",
    "R = |P − Q|",
    "R = 2PQ",
  ];

  return (
    <div className="space-y-6 bs-animate-fade-up">
      {/* Interactive Lab Grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Live SVG Parallelogram Canvas */}
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <Sparkles className="w-3.5 h-3.5 text-[#111827]" />
                {isBn ? "লাইভ অ্যানিমেটেড সিমুলেশন" : "Live Animated Simulation"}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#111827]">
                {isBn
                  ? "ভেক্টর যোগের সামান্তরিক সূত্র (Parallelogram Law)"
                  : "Parallelogram Law of Vector Addition"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  autoPlay
                    ? "bg-[#111827] text-white"
                    : "bg-[#FAFAF8] border border-neutral-300 text-[#111827] hover:bg-neutral-100"
                }`}
              >
                {autoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{isBn ? "বিরতি" : "Pause"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{isBn ? "অ্যানিমেট করুন" : "Auto-Animate"}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setP(6);
                  setQ(5);
                  setAlphaDeg(60);
                }}
                className="p-1.5 rounded-lg border border-neutral-300 text-neutral-600 hover:text-[#111827] hover:bg-neutral-50 cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAFAF8] border border-neutral-200 overflow-hidden">
            <svg
              viewBox="0 0 480 290"
              className="w-full h-auto block select-none"
              aria-label="Animated Vector Addition Parallelogram"
            >
              <defs>
                <pattern
                  id="vecGrid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="0.8"
                  />
                </pattern>
                <marker
                  id="arrowP"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
                </marker>
                <marker
                  id="arrowQ"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E" />
                </marker>
                <marker
                  id="arrowR"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
                </marker>
              </defs>

              <rect width="480" height="290" fill="url(#vecGrid)" />

              {/* Axes */}
              <line
                x1="20"
                y1={oy}
                x2="460"
                y2={oy}
                stroke="#9CA3AF"
                strokeWidth="1"
              />
              <line
                x1={ox}
                y1="20"
                x2={ox}
                y2="275"
                stroke="#9CA3AF"
                strokeWidth="1"
              />

              {/* Animated Parallelogram fill */}
              <polygon
                points={`${ox},${oy} ${px},${py} ${rxSvg},${rySvg} ${qx},${qy}`}
                fill="#111827"
                fillOpacity="0.04"
              />

              {/* Flowing dashed parallelogram projection sides */}
              <line
                x1={px}
                y1={py}
                x2={rxSvg}
                y2={rySvg}
                stroke="#0F766E"
                strokeWidth="1.6"
                strokeDasharray="6 6"
                className="bs-dash-flow"
                opacity="0.7"
              />
              <line
                x1={qx}
                y1={qy}
                x2={rxSvg}
                y2={rySvg}
                stroke="#1D4ED8"
                strokeWidth="1.6"
                strokeDasharray="6 6"
                className="bs-dash-flow"
                opacity="0.7"
              />

              {/* Angle alpha arc */}
              {alphaDeg > 4 && (
                <path
                  d={`M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY}`}
                  fill="none"
                  stroke="#6B7280"
                  strokeWidth="1.5"
                />
              )}
              <text
                x={ox + 44 * Math.cos(rad / 2)}
                y={oy - 44 * Math.sin(rad / 2) + 4}
                fontSize="11"
                fontWeight="700"
                fill="#4B5563"
              >
                α={alphaDeg}°
              </text>

              {/* Vector P */}
              <line
                x1={ox}
                y1={oy}
                x2={px}
                y2={py}
                stroke="#1D4ED8"
                strokeWidth="3.2"
                markerEnd="url(#arrowP)"
              />
              <text
                x={(ox + px) / 2}
                y={oy + 18}
                fontSize="12"
                fontWeight="700"
                fill="#1D4ED8"
                textAnchor="middle"
              >
                P = {p}
              </text>

              {/* Vector Q */}
              <line
                x1={ox}
                y1={oy}
                x2={qx}
                y2={qy}
                stroke="#0F766E"
                strokeWidth="3.2"
                markerEnd="url(#arrowQ)"
              />
              <text
                x={(ox + qx) / 2 - 14}
                y={(oy + qy) / 2 - 8}
                fontSize="12"
                fontWeight="700"
                fill="#0F766E"
              >
                Q = {q}
              </text>

              {/* Resultant Vector R */}
              {resultant > 0.15 && (
                <line
                  x1={ox}
                  y1={oy}
                  x2={rxSvg}
                  y2={rySvg}
                  stroke="#DC2626"
                  strokeWidth="3.6"
                  markerEnd="url(#arrowR)"
                />
              )}
              <circle cx={rxSvg} cy={rySvg} r="4" fill="#DC2626" />
              <text
                x={rxSvg + 8}
                y={rySvg - 8}
                fontSize="12"
                fontWeight="800"
                fill="#DC2626"
              >
                R = {resultant.toFixed(2)}
              </text>

              {/* Origin */}
              <circle cx={ox} cy={oy} r="4" fill="#111827" />
              <text
                x={ox - 12}
                y={oy + 15}
                fontSize="11"
                fontWeight="700"
                fill="#111827"
              >
                O
              </text>
            </svg>
          </div>

          {/* Preset Angles */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500">
              {isBn ? "বিশেষ কোণ:" : "Special angles:"}
            </span>
            {[0, 60, 90, 120, 180].map((deg) => (
              <button
                key={deg}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setAlphaDeg(deg);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  alphaDeg === deg
                    ? "bg-[#111827] text-white border-[#111827]"
                    : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                α = {deg}°
              </button>
            ))}
          </div>
        </div>

        {/* Sliders & Live Math Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#111827]">
              {isBn ? "মান পরিবর্তন করে দেখুন" : "Interactive Controls"}
            </h3>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#1D4ED8]">
                  {isBn ? "প্রথম ভেক্টর (P)" : "Vector P"}
                </span>
                <span className="font-mono-code text-[#111827]">{p} units</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={p}
                onChange={(e) => setP(Number(e.target.value))}
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#0F766E]">
                  {isBn ? "দ্বিতীয় ভেক্টর (Q)" : "Vector Q"}
                </span>
                <span className="font-mono-code text-[#111827]">{q} units</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={q}
                onChange={(e) => setQ(Number(e.target.value))}
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-700">
                  {isBn ? "মধ্যবর্তী কোণ (α)" : "Angle between P & Q (α)"}
                </span>
                <span className="font-mono-code text-[#111827]">
                  {alphaDeg}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={1}
                value={alphaDeg}
                onChange={(e) => {
                  setAutoPlay(false);
                  setAlphaDeg(Number(e.target.value));
                }}
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>
          </div>

          {/* Live Calculated Readout */}
          <div className="bg-[#111827] text-white rounded-2xl p-5 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              {isBn ? "লাইভ হিসাব ও সূত্র" : "Live Resultant Formula"}
            </div>
            <div className="font-mono-code text-xs sm:text-sm bg-white/10 rounded-xl p-3 leading-relaxed">
              R = √(P² + Q² + 2PQ·cosα)
              <br />
              R = √({p}² + {q}² + 2·{p}·{q}·cos{alphaDeg}°) ={" "}
              <span className="text-white font-bold">
                {resultant.toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-[11px] text-neutral-300">R</div>
                <div className="font-mono-code text-sm font-bold">
                  {resultant.toFixed(2)}
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-[11px] text-neutral-300">θ (P থেকে)</div>
                <div className="font-mono-code text-sm font-bold">
                  {resultant < 0.01 ? "—" : `${thetaDeg.toFixed(1)}°`}
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="text-[11px] text-neutral-300">(Rx, Ry)</div>
                <div className="font-mono-code text-xs font-bold">
                  {rx.toFixed(1)}, {ry.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Concept / Special Cases / Quiz Tabs */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="flex border-b border-neutral-200 bg-[#FAFAF8]">
          {[
            {
              key: "concept" as const,
              label: isBn ? "মূল ধারণা (ধাপে ধাপে)" : "Step-by-Step Concept",
            },
            {
              key: "special" as const,
              label: isBn ? "পরীক্ষার বিশেষ শর্তসমূহ" : "Exam Special Cases",
            },
            {
              key: "quiz" as const,
              label: isBn ? "নিজেকে যাচাই (MCQ)" : "Quick Self-Check MCQ",
            },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === t.key
                  ? "border-[#111827] text-[#111827] bg-white"
                  : "border-transparent text-neutral-500 hover:text-[#111827]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 bs-animate-slide-in" key={activeTab}>
          {activeTab === "concept" && (
            <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
              <p>
                {isBn
                  ? "কোনো সামান্তরিকের একটি কৌণিক বিন্দু O থেকে অঙ্কিত দুটি সন্নিহিত বাহু যদি দুটি ভেক্টর P ও Q-এর মান ও দিক নির্দেশ করে, তবে ওই বিন্দু থেকে অঙ্কিত সামান্তরিকের কর্ণটি তাদের লব্ধি R-এর মান ও দিক নির্দেশ করবে।"
                  : "If two adjacent sides of a parallelogram drawn from a common point O represent vectors P and Q in magnitude and direction, then the diagonal from O represents their resultant R."}
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
                  <div className="text-xs font-bold text-[#111827] mb-1">
                    {isBn ? "লব্ধির মান (Magnitude)" : "Magnitude of Resultant"}
                  </div>
                  <div className="font-mono-code text-xs text-neutral-800">
                    R = √(P² + Q² + 2PQ cosα)
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
                  <div className="text-xs font-bold text-[#111827] mb-1">
                    {isBn ? "লব্ধির দিক (Direction θ)" : "Direction with P (θ)"}
                  </div>
                  <div className="font-mono-code text-xs text-neutral-800">
                    tanθ = (Q sinα) / (P + Q cosα)
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "special" && (
            <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl border border-neutral-200 p-4 space-y-1">
                <div className="font-bold text-[#111827]">
                  α = 0° ({isBn ? "সর্বোচ্চ লব্ধি" : "Maximum"})
                </div>
                <div className="font-mono-code text-neutral-700">
                  R_max = P + Q
                </div>
                <p className="text-xs text-neutral-600">
                  {isBn
                    ? "একই দিকে ক্রিয়ারত দুটি ভেক্টর সরাসরি যোগ হয়।"
                    : "Vectors act in the same direction."}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 p-4 space-y-1">
                <div className="font-bold text-[#111827]">
                  α = 90° ({isBn ? "লম্ব অবস্থা" : "Perpendicular"})
                </div>
                <div className="font-mono-code text-neutral-700">
                  R = √(P² + Q²)
                </div>
                <p className="text-xs text-neutral-600">
                  {isBn
                    ? "cos90° = 0 হওয়ায় পিথাগোরাসের সূত্র কাজ করে।"
                    : "Since cos90° = 0, Pythagoras theorem applies."}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 p-4 space-y-1">
                <div className="font-bold text-[#111827]">
                  α = 180° ({isBn ? "সর্বনিম্ন লব্ধি" : "Minimum"})
                </div>
                <div className="font-mono-code text-neutral-700">
                  R_min = |P − Q|
                </div>
                <p className="text-xs text-neutral-600">
                  {isBn
                    ? "বিপরীত দিকে ক্রিয়ারত হলে বড়টি থেকে ছোটটি বিয়োগ হয়।"
                    : "Opposite directions cancel each other."}
                </p>
              </div>
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#111827]">
                {isBn
                  ? "প্রশ্ন: দুটি ভেক্টর P ও Q পরস্পর লম্বভাবে (α = 90°) ক্রিয়া করলে তাদের লব্ধি R কত হবে?"
                  : "Question: If vectors P and Q act perpendicularly (α = 90°), what is their resultant R?"}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {quizOptions.map((opt, idx) => {
                  const chosen = selectedOpt === idx;
                  const isCorrect = idx === 0;
                  let style =
                    "border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50";
                  if (selectedOpt !== null) {
                    if (isCorrect) {
                      style =
                        "border-[#111827] bg-[#111827] text-white font-semibold";
                    } else if (chosen) {
                      style =
                        "border-red-300 bg-red-50 text-red-700 line-through";
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOpt(idx)}
                      className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-mono-code transition-all cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selectedOpt !== null && (
                <div className="flex items-start gap-2 rounded-xl bg-[#FAFAF8] border border-neutral-200 p-3 text-xs text-neutral-700 bs-animate-fade-up">
                  <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                  <span>
                    {isBn
                      ? "সঠিক ব্যাখ্যা: α = 90° হলে cos90° = 0। তাই R = √(P² + Q² + 0) = √(P² + Q²)। উপরের স্লাইডারে α = 90° ক্লিক করে নিজেই মিলিয়ে দেখতে পারো!"
                      : "Explanation: At α = 90°, cos90° = 0, so R = √(P² + Q²). Click α = 90° above to verify visually!"}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
