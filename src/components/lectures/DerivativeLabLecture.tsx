"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Play, RotateCcw, Sparkles } from "lucide-react";

interface Props {
  lang: "bn" | "en";
}

type FnKey = "quad" | "cubic" | "sine";

const FUNCTIONS: Record<
  FnKey,
  {
    label: string;
    f: (x: number) => number;
    df: (x: number) => number;
    derivFormula: string;
  }
> = {
  quad: {
    label: "f(x) = 0.5x²",
    f: (x) => 0.5 * x * x,
    df: (x) => x,
    derivFormula: "f'(x) = x",
  },
  cubic: {
    label: "f(x) = 0.2x³",
    f: (x) => 0.2 * x * x * x,
    df: (x) => 0.6 * x * x,
    derivFormula: "f'(x) = 0.6x²",
  },
  sine: {
    label: "f(x) = 2 sin(x)",
    f: (x) => 2 * Math.sin(x),
    df: (x) => 2 * Math.cos(x),
    derivFormula: "f'(x) = 2 cos(x)",
  },
};

export default function DerivativeLabLecture({ lang }: Props) {
  const isBn = lang === "bn";
  const [fnKey, setFnKey] = useState<FnKey>("quad");
  const [x0, setX0] = useState(1.2);
  const [dx, setDx] = useState(1.6);
  const [shrinking, setShrinking] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  useEffect(() => {
    if (!shrinking) return;
    let rafId = 0;
    let current = dx;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      current = Math.max(0.02, current - dt * 0.85);
      setDx(Number(current.toFixed(2)));
      if (current <= 0.02) {
        setShrinking(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shrinking]);

  const fn = FUNCTIONS[fnKey];
  const y0 = fn.f(x0);
  const x1 = x0 + dx;
  const y1 = fn.f(x1);
  const secantSlope = (y1 - y0) / dx;
  const exactSlope = fn.df(x0);

  // Coordinate mapping: x in [-4, 4], y in [-3, 5]
  const toSvgX = (x: number) => 240 + x * 52;
  const toSvgY = (y: number) => 195 - y * 34;

  // Build curve polyline
  const curvePoints: string[] = [];
  for (let x = -4; x <= 4; x += 0.1) {
    const y = fn.f(x);
    if (y >= -4 && y <= 6) {
      curvePoints.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
    }
  }

  // Tangent line segment around x0
  const tanX1 = x0 - 2;
  const tanY1 = y0 + exactSlope * (tanX1 - x0);
  const tanX2 = x0 + 2;
  const tanY2 = y0 + exactSlope * (tanX2 - x0);

  // Secant line segment
  const secX1 = x0 - 1.5;
  const secY1 = y0 + secantSlope * (secX1 - x0);
  const secX2 = x1 + 1.2;
  const secY2 = y0 + secantSlope * (secX2 - x0);

  return (
    <div className="space-y-6 bs-animate-fade-up">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <Sparkles className="w-3.5 h-3.5 text-[#111827]" />
                {isBn ? "ক্যালকুলাস লিমিট অ্যানিমেশন" : "Calculus Limit Animation"}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#111827]">
                {isBn
                  ? "ছেদক রেখা থেকে স্পর্শক (Δx → 0)"
                  : "Secant Line Morphing into Tangent (Δx → 0)"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (dx <= 0.1) setDx(1.8);
                  setShrinking(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] text-white text-xs font-semibold hover:bg-neutral-800 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isBn ? "Δx → 0 অ্যানিমেট" : "Animate Δx → 0"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShrinking(false);
                  setX0(1.2);
                  setDx(1.6);
                }}
                className="p-1.5 rounded-lg border border-neutral-300 text-neutral-600 hover:text-[#111827] cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Function Switcher */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(FUNCTIONS) as FnKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFnKey(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold border transition-colors cursor-pointer ${
                  fnKey === key
                    ? "bg-[#111827] text-white border-[#111827]"
                    : "bg-[#FAFAF8] text-neutral-700 border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {FUNCTIONS[key].label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#FAFAF8] border border-neutral-200 overflow-hidden">
            <svg viewBox="0 0 480 280" className="w-full h-auto block select-none">
              <defs>
                <pattern
                  id="calcGrid"
                  width="26"
                  height="26"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 26 0 L 0 0 0 26"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="0.8"
                  />
                </pattern>
              </defs>
              <rect width="480" height="280" fill="url(#calcGrid)" />

              {/* Axes */}
              <line x1="15" y1="195" x2="465" y2="195" stroke="#9CA3AF" strokeWidth="1.2" />
              <line x1="240" y1="15" x2="240" y2="265" stroke="#9CA3AF" strokeWidth="1.2" />

              {/* Main Curve */}
              <polyline
                points={curvePoints.join(" ")}
                fill="none"
                stroke="#111827"
                strokeWidth="2.8"
              />

              {/* Exact Tangent Line (Teal) */}
              <line
                x1={toSvgX(tanX1)}
                y1={toSvgY(tanY1)}
                x2={toSvgX(tanX2)}
                y2={toSvgY(tanY2)}
                stroke="#0F766E"
                strokeWidth="2"
                strokeDasharray="6 4"
              />

              {/* Secant Line (Blue) */}
              <line
                x1={toSvgX(secX1)}
                y1={toSvgY(secY1)}
                x2={toSvgX(secX2)}
                y2={toSvgY(secY2)}
                stroke="#2563EB"
                strokeWidth="2.6"
              />

              {/* Δx and Δy triangle */}
              <line
                x1={toSvgX(x0)}
                y1={toSvgY(y0)}
                x2={toSvgX(x1)}
                y2={toSvgY(y0)}
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <line
                x1={toSvgX(x1)}
                y1={toSvgY(y0)}
                x2={toSvgX(x1)}
                y2={toSvgY(y1)}
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Points P and Q */}
              <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="5.5" fill="#111827" />
              <circle cx={toSvgX(x1)} cy={toSvgY(y1)} r="5" fill="#2563EB" />
              <text
                x={toSvgX(x0) - 18}
                y={toSvgY(y0) - 10}
                fontSize="11"
                fontWeight="700"
                fill="#111827"
              >
                P(x₀)
              </text>
              <text
                x={toSvgX(x1) + 8}
                y={toSvgY(y1) - 8}
                fontSize="11"
                fontWeight="700"
                fill="#2563EB"
              >
                Q(x₀+Δx)
              </text>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#111827]">
              {isBn ? "বিন্দু ও Δx নিয়ন্ত্রণ করুন" : "Adjust x₀ and Δx"}
            </h3>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span>{isBn ? "বিন্দু x₀" : "Point x₀"}</span>
                <span className="font-mono-code">{x0.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={0.1}
                value={x0}
                onChange={(e) => setX0(Number(e.target.value))}
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#2563EB]">
                  {isBn ? "ব্যবধান Δx (ছোট করে দেখুন)" : "Step Δx (shrink toward 0)"}
                </span>
                <span className="font-mono-code">{dx.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.02}
                max={2}
                step={0.02}
                value={dx}
                onChange={(e) => {
                  setShrinking(false);
                  setDx(Number(e.target.value));
                }}
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-[#111827] text-white rounded-2xl p-5 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              {isBn ? "ঢাল তুলনা (Secant vs Tangent)" : "Slope Comparison"}
            </div>
            <div className="font-mono-code text-xs bg-white/10 rounded-xl p-3 leading-relaxed">
              {fn.label} → {fn.derivFormula}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-[11px] text-neutral-300">
                  {isBn ? "ছেদকের ঢাল (Δy/Δx)" : "Secant Slope"}
                </div>
                <div className="font-mono-code text-base font-bold">
                  {secantSlope.toFixed(3)}
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-[11px] text-neutral-300">
                  {isBn ? "সঠিক অন্তরজ f'(x₀)" : "Exact f'(x₀)"}
                </div>
                <div className="font-mono-code text-base font-bold">
                  {exactSlope.toFixed(3)}
                </div>
              </div>
            </div>
            <p className="text-xs text-neutral-300">
              {Math.abs(secantSlope - exactSlope) < 0.05
                ? isBn
                  ? "দেখো! Δx শূন্যের খুব কাছাকাছি আসায় ছেদক রেখা ও স্পর্শক মিলে গেছে!"
                  : "Notice how the secant line and exact tangent now coincide!"
                : isBn
                ? "‘Δx → 0 অ্যানিমেট’ বাটনে ক্লিক করে দেখো দুটি ঢাল কীভাবে সমান হয়।"
                : "Click 'Animate Δx → 0' to watch the secant slope converge to f'(x₀)."}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3">
        <div className="text-sm font-bold text-[#111827]">
          {isBn
            ? "দ্রুত যাচাই: f(x) = 0.5x² বক্ররেখার x = 2 বিন্দুতে স্পর্শকের ঢাল কত?"
            : "Quick Check: What is the tangent slope of f(x) = 0.5x² at x = 2?"}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["1", "2", "4", "0.5"].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSelectedOpt(idx)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-mono-code font-semibold cursor-pointer ${
                selectedOpt === null
                  ? "bg-white border-neutral-200 hover:bg-neutral-50"
                  : idx === 1
                  ? "bg-[#111827] text-white border-[#111827]"
                  : selectedOpt === idx
                  ? "bg-red-50 border-red-300 text-red-700"
                  : "bg-white border-neutral-200 text-neutral-400"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {selectedOpt !== null && (
          <div className="flex items-start gap-2 rounded-xl bg-[#FAFAF8] border border-neutral-200 p-3 text-xs text-neutral-700 bs-animate-fade-up">
            <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
            <span>
              {isBn
                ? "f'(x) = d/dx (0.5x²) = x। সুতরাং x = 2 বিন্দুতে স্পর্শকের ঢাল f'(2) = 2।"
                : "f'(x) = d/dx (0.5x²) = x, so at x = 2 the tangent slope is 2."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
