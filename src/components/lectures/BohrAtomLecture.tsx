"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Sparkles, Zap } from "lucide-react";

interface Props {
  lang: "bn" | "en";
}

const SHELL_RADII: Record<number, number> = {
  1: 38,
  2: 68,
  3: 100,
  4: 132,
};

const RYDBERG = 1.09678e7; // m^-1

export default function BohrAtomLecture({ lang }: Props) {
  const isBn = lang === "bn";
  const [currentShell, setCurrentShell] = useState<number>(3);
  const [fromShell, setFromShell] = useState<number>(3);
  const [toShell, setToShell] = useState<number>(2);
  const [angle, setAngle] = useState(0);
  const [photonPulse, setPhotonPulse] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // Inner shells orbit faster (like real Bohr velocity v ∝ 1/n)
      const speed = 2.6 / currentShell;
      setAngle((a) => (a + speed * dt) % (Math.PI * 2));
      setPhotonPulse((p) => (p > 0 ? Math.max(0, p - dt * 0.75) : 0));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [currentShell]);

  const triggerJump = (ni: number, nf: number) => {
    setFromShell(ni);
    setToShell(nf);
    setCurrentShell(nf);
    setPhotonPulse(1);
  };

  // Calculate transition physics
  const isEmission = fromShell > toShell;
  const nLow = Math.min(fromShell, toShell);
  const nHigh = Math.max(fromShell, toShell);
  const invLambda =
    nLow === nHigh ? 0 : RYDBERG * (1 / (nLow * nLow) - 1 / (nHigh * nHigh));
  const lambdaNm = invLambda > 0 ? 1e9 / invLambda : 0;
  const deltaEv =
    nLow === nHigh
      ? 0
      : Math.abs(-13.6 / (toShell * toShell) - -13.6 / (fromShell * fromShell));

  const seriesInfo =
    nLow === 1
      ? {
          name: isBn ? "লাইম্যান সিরিজ (UV - অতিবেগুনি)" : "Lyman Series (UV)",
          color: "#7C3AED",
        }
      : nLow === 2
      ? {
          name: isBn
            ? "বামার সিরিজ (দৃশ্যমান আলো)"
            : "Balmer Series (Visible Light)",
          color: lambdaNm > 620 ? "#DC2626" : lambdaNm > 470 ? "#0D9488" : "#2563EB",
        }
      : {
          name: isBn ? "প্যাশ্চেন সিরিজ (IR - অবলোহিত)" : "Paschen Series (IR)",
          color: "#B45309",
        };

  const cx = 175;
  const cy = 155;
  const r = SHELL_RADII[currentShell] || 68;
  const ex = cx + r * Math.cos(angle);
  const ey = cy + r * Math.sin(angle);

  const presets = [
    { ni: 3, nf: 2, label: "n=3 → n=2 (H-α লাল)" },
    { ni: 4, nf: 2, label: "n=4 → n=2 (H-β নীল-সবুজ)" },
    { ni: 2, nf: 1, label: "n=2 → n=1 (Lyman UV)" },
    { ni: 4, nf: 3, label: "n=4 → n=3 (Paschen IR)" },
    { ni: 1, nf: 3, label: "n=1 → n=3 (শোষণ / Absorption)" },
  ];

  return (
    <div className="space-y-6 bs-animate-fade-up">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Animated Bohr Atom SVG */}
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <Sparkles className="w-3.5 h-3.5 text-[#111827]" />
                {isBn ? "বোর কোয়ান্টাম অ্যানিমেশন" : "Bohr Quantum Animation"}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#111827]">
                {isBn
                  ? "ইলেকট্রনের কক্ষপথ পরিবর্তন ও ফোটন নিঃসরণ"
                  : "Electron Shell Transitions & Photon Emission"}
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FAFAF8] border border-neutral-200 text-xs font-mono-code font-bold text-[#111827]">
              n = {currentShell}
            </span>
          </div>

          <div className="rounded-xl bg-[#FAFAF8] border border-neutral-200 overflow-hidden">
            <svg viewBox="0 0 430 310" className="w-full h-auto block select-none">
              {/* Concentric Bohr Shells */}
              {[4, 3, 2, 1].map((n) => {
                const rad = SHELL_RADII[n];
                const isActive = currentShell === n;
                return (
                  <g key={n}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={rad}
                      fill="none"
                      stroke={isActive ? "#111827" : "#D1D5DB"}
                      strokeWidth={isActive ? 2 : 1.2}
                      strokeDasharray={isActive ? undefined : "4 4"}
                    />
                    <text
                      x={cx + rad + 4}
                      y={cy - 4}
                      fontSize="10"
                      fontWeight="700"
                      fill={isActive ? "#111827" : "#9CA3AF"}
                    >
                      n={n}
                    </text>
                  </g>
                );
              })}

              {/* Nucleus */}
              <circle
                cx={cx}
                cy={cy}
                r="14"
                fill="#111827"
                className="bs-animate-pulse-soft"
              />
              <text
                x={cx}
                y={cy + 4}
                fontSize="10"
                fontWeight="800"
                fill="#FFFFFF"
                textAnchor="middle"
              >
                +H
              </text>

              {/* Animated Photon Wave on jump */}
              {photonPulse > 0.02 && fromShell !== toShell && (
                <g opacity={photonPulse}>
                  <path
                    d={`M ${cx + 100 + (1 - photonPulse) * 45} ${cy - 40} q 10 -12 20 0 t 20 0 t 20 0 t 20 0`}
                    fill="none"
                    stroke={seriesInfo.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text
                    x={cx + 118 + (1 - photonPulse) * 45}
                    y={cy - 54}
                    fontSize="11"
                    fontWeight="800"
                    fill={seriesInfo.color}
                  >
                    {isEmission ? "hν (Photon Out)" : "hν (Absorbed)"}
                  </text>
                </g>
              )}

              {/* Orbiting Electron */}
              <circle cx={ex} cy={ey} r="9" fill="#2563EB" fillOpacity="0.2" />
              <circle cx={ex} cy={ey} r="5.5" fill="#2563EB" />
              <text
                x={ex + 9}
                y={ey + 3}
                fontSize="10"
                fontWeight="800"
                fill="#1D4ED8"
              >
                e⁻
              </text>

              {/* Energy Level Ladder on right */}
              <g transform="translate(340, 35)">
                <text x="0" y="0" fontSize="10" fontWeight="700" fill="#6B7280">
                  Energy (eV)
                </text>
                {[
                  { n: 4, y: 35, ev: "-0.85" },
                  { n: 3, y: 75, ev: "-1.51" },
                  { n: 2, y: 130, ev: "-3.40" },
                  { n: 1, y: 235, ev: "-13.6" },
                ].map((lvl) => (
                  <g key={lvl.n}>
                    <line
                      x1="0"
                      y1={lvl.y}
                      x2="68"
                      y2={lvl.y}
                      stroke={currentShell === lvl.n ? "#111827" : "#CBD5E1"}
                      strokeWidth={currentShell === lvl.n ? 2.5 : 1.5}
                    />
                    <text
                      x="0"
                      y={lvl.y - 5}
                      fontSize="9"
                      fontWeight="700"
                      fill={currentShell === lvl.n ? "#111827" : "#64748B"}
                    >
                      n={lvl.n} ({lvl.ev})
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* Transition Controls & Rydberg Calculator */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#111827]" />
              <span>
                {isBn ? "ইলেকট্রন জাম্প ট্রিগার করুন" : "Trigger Quantum Jump"}
              </span>
            </h3>
            <p className="text-xs text-neutral-600">
              {isBn
                ? "নিচের যেকোনো ধাপে ক্লিক করলে ইলেকট্রন কক্ষপথ পরিবর্তন করবে এবং ফোটন তরঙ্গ দেখাবে:"
                : "Click any transition below to animate the quantum jump and photon wave:"}
            </p>
            <div className="space-y-2">
              {presets.map((pr) => {
                const active = fromShell === pr.ni && toShell === pr.nf;
                return (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => triggerJump(pr.ni, pr.nf)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#111827] text-white border-[#111827]"
                        : "bg-[#FAFAF8] text-neutral-800 border-neutral-200 hover:bg-neutral-100"
                    }`}
                  >
                    {pr.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#111827] text-white rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                {isBn ? "রিডবার্গ সমীকরণ হিসাব" : "Rydberg Calculation"}
              </span>
              <span
                className="px-2 py-0.5 rounded text-[11px] font-bold"
                style={{ backgroundColor: seriesInfo.color }}
              >
                {isEmission
                  ? isBn
                    ? "নিঃসরণ (Emission)"
                    : "Emission"
                  : isBn
                  ? "শোষণ (Absorption)"
                  : "Absorption"}
              </span>
            </div>
            <div className="font-mono-code text-xs bg-white/10 rounded-xl p-3">
              1/λ = R_H · (1/{nLow}² − 1/{nHigh}²)
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-[11px] text-neutral-300">
                  {isBn ? "তরঙ্গদৈর্ঘ্য (λ)" : "Wavelength (λ)"}
                </div>
                <div className="font-mono-code text-base font-bold">
                  {lambdaNm.toFixed(1)} nm
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-[11px] text-neutral-300">
                  {isBn ? "শক্তির পার্থক্য (ΔE)" : "Energy (ΔE)"}
                </div>
                <div className="font-mono-code text-base font-bold">
                  {deltaEv.toFixed(2)} eV
                </div>
              </div>
            </div>
            <div className="text-xs text-neutral-300 pt-1">
              {seriesInfo.name}
            </div>
          </div>
        </div>
      </div>

      {/* Quick MCQ */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3">
        <div className="text-sm font-bold text-[#111827]">
          {isBn
            ? "দ্রুত যাচাই: হাইড্রোজেন বর্ণালীর কোন সিরিজটি আমাদের খালি চোখে দৃশ্যমান (Visible)?"
            : "Quick Check: Which Hydrogen spectral series lies in the visible region?"}
        </div>
        <div className="grid sm:grid-cols-4 gap-2">
          {["Lyman (n₁=1)", "Balmer (n₁=2)", "Paschen (n₁=3)", "Brackett (n₁=4)"].map(
            (opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOpt(idx)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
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
            )
          )}
        </div>
        {selectedOpt !== null && (
          <div className="flex items-start gap-2 rounded-xl bg-[#FAFAF8] border border-neutral-200 p-3 text-xs text-neutral-700 bs-animate-fade-up">
            <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
            <span>
              {isBn
                ? "বামার (Balmer) সিরিজে ইলেকট্রন উচ্চ শক্তিস্তর থেকে n = 2 কক্ষপথে নামলে দৃশ্যমান আলো (380–750 nm) নিঃসৃত হয়।"
                : "In the Balmer series (transitions ending at n = 2), emitted photons fall in the visible spectrum (380–750 nm)."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
