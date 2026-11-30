"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Pause, Play, Sparkles } from "lucide-react";

interface Props {
  lang: "bn" | "en";
}

interface MitosisStage {
  key: string;
  name: string;
  nameBn: string;
  summary: string;
  summaryBn: string;
  keyPoints: string[];
  keyPointsBn: string[];
}

const STAGES: MitosisStage[] = [
  {
    key: "interphase",
    name: "Interphase",
    nameBn: "ইন্টারফেজ (প্রস্তুতি পর্ব)",
    summary:
      "Cell grows, DNA replicates in S-phase, and chromatin appears as fine threads inside an intact nuclear envelope.",
    summaryBn:
      "কোষ বিভাজনের প্রস্তুতি নেয়, S-দশায় DNA অনুলিপন হয় এবং নিউক্লিয়ার ঝিল্লি অক্ষত থাকে।",
    keyPoints: [
      "Intact nuclear membrane & nucleolus",
      "DNA doubles (2C → 4C)",
      "Centrosome duplicates",
    ],
    keyPointsBn: [
      "নিউক্লিয়ার এনভেলপ ও নিউক্লিওলাস স্পষ্ট থাকে",
      "DNA প্রতিলিপন সম্পন্ন হয়",
      "সেন্ট্রোসোম দ্বিগুণ হয়",
    ],
  },
  {
    key: "prophase",
    name: "Prophase",
    nameBn: "প্রোফেজ (দীর্ঘতম ধাপ)",
    summary:
      "Chromatin condenses into visible chromosomes (two sister chromatids). Nuclear membrane begins to break down.",
    summaryBn:
      "জলবিয়োজনের ফলে ক্রোমাটিন সংকুচিত হয়ে খাটো ও মোটা ক্রোমোজোম তৈরি করে। এটি মাইটোসিসের দীর্ঘতম পর্যায়।",
    keyPoints: [
      "Longest stage of mitosis",
      "Chromosomes condense via dehydration",
      "Spindle fibers begin forming",
    ],
    keyPointsBn: [
      "মাইটোসিসের সবচেয়ে দীর্ঘস্থায়ী ধাপ",
      "পানি বিয়োজনে ক্রোমোজোম খাটো ও মোটা হয়",
      "স্পিন্ডল তন্তু গঠিত হতে শুরু করে",
    ],
  },
  {
    key: "metaphase",
    name: "Metaphase",
    nameBn: "মেটাফেজ (বিষুবীয় অঞ্চল)",
    summary:
      "All chromosomes align cleanly along the equatorial plate (metakinesis). Best stage to count chromosomes!",
    summaryBn:
      "সব ক্রোমোজোম স্পিন্ডল যন্ত্রের বিষুবীয় অঞ্চলে (Equator) সজ্জিত হয়। ক্রোমোজোম গণনার জন্য এটিই সেরা ধাপ!",
    keyPoints: [
      "Chromosomes align at equator (Metakinesis)",
      "Shortest & thickest chromosomes",
      "Best stage for karyotyping / counting",
    ],
    keyPointsBn: [
      "ক্রোমোজোম বিষুবীয় অঞ্চলে সজ্জিত হয় (মেটাকাইনেসিস)",
      "ক্রোমোজোম সবচেয়ে খাটো ও মোটা দেখায়",
      "ক্রোমোজোম সংখ্যা গণনার শ্রেষ্ঠ পর্যায়",
    ],
  },
  {
    key: "anaphase",
    name: "Anaphase",
    nameBn: "অ্যানাফেজ (মেরুমুখী চলন)",
    summary:
      "Centromeres split! Sister chromatids separate and move toward opposite poles (V, L, J, I shapes).",
    summaryBn:
      "সেন্ট্রোমিয়ার বিভক্ত হয়ে অপত্য ক্রোমোজোমগুলো বিপরীত মেরুর দিকে ছুটতে থাকে (V, L, J, I আকৃতি দেখা যায়)।",
    keyPoints: [
      "Shortest stage of mitosis",
      "Centromere divides into two",
      "V, L, J, I chromosome shapes visible",
    ],
    keyPointsBn: [
      "মাইটোসিসের সবচেয়ে স্বল্পস্থায়ী ধাপ",
      "সেন্ট্রোমিয়ার বিভক্ত হয়",
      "মেরুমুখী চলনে V, L, J, I আকৃতি ধারণ করে",
    ],
  },
  {
    key: "telophase",
    name: "Telophase",
    nameBn: "টেলোফেজ (শেষ ধাপ ও সাইটোকাইনেসিস)",
    summary:
      "Nuclear membranes reform around two daughter nuclei, chromosomes decondense, and cytoplasm pinches into two cells.",
    summaryBn:
      "দুই মেরুতে নতুন নিউক্লিয়ার ঝিল্লি তৈরি হয়, ক্রোমোজোমে জলযোজন ঘটে এবং সাইটোকাইনেসিসে দুটি অপত্য কোষ সৃষ্টি হয়।",
    keyPoints: [
      "Reverse of Prophase (hydration occurs)",
      "Two identical daughter nuclei form",
      "Cytokinesis completes division",
    ],
    keyPointsBn: [
      "প্রোফেজের বিপরীত ঘটনা (জলযোজন ঘটে)",
      "দুটি অভিন্ন অপত্য নিউক্লিয়াস গঠিত হয়",
      "সাইটোকাইনেসিসের মাধ্যমে দুটি কোষ আলাদা হয়",
    ],
  },
];

export default function MitosisLabLecture({ lang }: Props) {
  const isBn = lang === "bn";
  const [stageIdx, setStageIdx] = useState(2); // Start at Metaphase for instant visual clarity
  const [autoPlay, setAutoPlay] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setStageIdx((s) => (s + 1) % STAGES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const stage = STAGES[stageIdx];
  const isTelophase = stage.key === "telophase";
  const isAnaphase = stage.key === "anaphase";
  const isMetaphase = stage.key === "metaphase";
  const isProphase = stage.key === "prophase";
  const isInterphase = stage.key === "interphase";

  // Smooth horizontal offset for left/right sister chromatids
  const sep = isAnaphase ? 62 : isTelophase ? 86 : 0;

  return (
    <div className="space-y-6 bs-animate-fade-up">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Animated SVG Cell Visualizer */}
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <Sparkles className="w-3.5 h-3.5 text-[#111827]" />
                {isBn ? "ধাপে ধাপে কোষ বিভাজন অ্যানিমেশন" : "Stage-by-Stage Cell Animation"}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#111827]">
                {isBn ? stage.nameBn : stage.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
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
                  <span>{isBn ? "অটো-প্লে" : "Auto-Play"}</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl bg-[#FAFAF8] border border-neutral-200 overflow-hidden">
            <svg viewBox="0 0 460 270" className="w-full h-auto block select-none">
              {/* Cell membrane (pinches smoothly in Telophase) */}
              {isTelophase ? (
                <path
                  d="M 135 55 C 205 55, 222 105, 230 112 C 238 105, 255 55, 325 55 C 385 55, 415 95, 415 135 C 415 175, 385 215, 325 215 C 255 215, 238 165, 230 158 C 222 165, 205 215, 135 215 C 75 215, 45 175, 45 135 C 45 95, 75 55, 135 55 Z"
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="2.5"
                  style={{ transition: "all 0.6s ease" }}
                />
              ) : (
                <ellipse
                  cx="230"
                  cy="135"
                  rx={isAnaphase ? 175 : 155}
                  ry={isAnaphase ? 96 : 102}
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="2.5"
                  style={{ transition: "all 0.6s ease" }}
                />
              )}

              {/* Nuclear membrane(s) */}
              {(isInterphase || isProphase) && (
                <circle
                  cx="230"
                  cy="135"
                  r="64"
                  fill="#F3F4F6"
                  fillOpacity={isInterphase ? 0.65 : 0.25}
                  stroke="#6B7280"
                  strokeWidth="1.8"
                  strokeDasharray={isProphase ? "6 6" : undefined}
                  style={{ transition: "all 0.6s ease" }}
                />
              )}

              {isTelophase && (
                <>
                  <circle
                    cx="138"
                    cy="135"
                    r="46"
                    fill="#F3F4F6"
                    fillOpacity="0.6"
                    stroke="#6B7280"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="322"
                    cy="135"
                    r="46"
                    fill="#F3F4F6"
                    fillOpacity="0.6"
                    stroke="#6B7280"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                </>
              )}

              {/* Centrosomes / Poles */}
              {!isInterphase && (
                <>
                  <circle cx="92" cy="135" r="5" fill="#111827" />
                  <circle cx="368" cy="135" r="5" fill="#111827" />
                </>
              )}

              {/* Spindle Fibers */}
              {(isMetaphase || isAnaphase) &&
                [95, 135, 175].map((yPos) => (
                  <g key={yPos} opacity="0.55">
                    <line
                      x1="92"
                      y1="135"
                      x2={230 - sep}
                      y2={yPos}
                      stroke="#9CA3AF"
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                      className="bs-dash-flow"
                    />
                    <line
                      x1="368"
                      y1="135"
                      x2={230 + sep}
                      y2={yPos}
                      stroke="#9CA3AF"
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                      className="bs-dash-flow"
                    />
                  </g>
                ))}

              {/* Equatorial Plate Guide in Metaphase */}
              {isMetaphase && (
                <line
                  x1="230"
                  y1="42"
                  x2="230"
                  y2="228"
                  stroke="#D1D5DB"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              )}

              {/* Chromatin / Chromosomes */}
              {isInterphase ? (
                <path
                  d="M 195 120 Q 215 95 235 125 T 265 130 Q 240 165 210 150 T 195 120"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="2"
                  opacity="0.7"
                />
              ) : (
                [
                  { y: 95, color: "#1D4ED8", proX: 208, proY: 108 },
                  { y: 135, color: "#0F766E", proX: 248, proY: 132 },
                  { y: 175, color: "#B91C1C", proX: 222, proY: 162 },
                ].map((ch, i) => {
                  const leftX = isProphase ? ch.proX : 230 - sep;
                  const rightX = isProphase ? ch.proX + 4 : 230 + sep;
                  const yPos = isProphase ? ch.proY : ch.y;
                  return (
                    <g key={i} style={{ transition: "all 0.6s ease" }}>
                      {/* Left Chromatid */}
                      <path
                        d={`M ${leftX - 4} ${yPos - 11} Q ${leftX + 2} ${yPos} ${leftX - 4} ${yPos + 11}`}
                        fill="none"
                        stroke={ch.color}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      {/* Right Chromatid */}
                      <path
                        d={`M ${rightX + 4} ${yPos - 11} Q ${rightX - 2} ${yPos} ${rightX + 4} ${yPos + 11}`}
                        fill="none"
                        stroke={ch.color}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      {!isAnaphase && !isTelophase && (
                        <circle cx={(leftX + rightX) / 2} cy={yPos} r="3" fill="#111827" />
                      )}
                    </g>
                  );
                })
              )}

              <text
                x="230"
                y="256"
                fontSize="11"
                fontWeight="700"
                fill="#4B5563"
                textAnchor="middle"
              >
                {stageIdx + 1} / {STAGES.length} — {isBn ? stage.nameBn : stage.name}
              </text>
            </svg>
          </div>

          {/* Stage Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {STAGES.map((st, idx) => (
              <button
                key={st.key}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIdx(idx);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  stageIdx === idx
                    ? "bg-[#111827] text-white border-[#111827]"
                    : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                {idx + 1}. {isBn ? st.nameBn.split(" ")[0] : st.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stage Explanation & Exam Highlights */}
        <div className="lg:col-span-5 space-y-4">
          <div
            className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3 bs-animate-slide-in"
            key={stage.key}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              {isBn ? "এই ধাপে যা ঘটে" : "What Happens Here"}
            </div>
            <h3 className="text-base font-bold text-[#111827]">
              {isBn ? stage.nameBn : stage.name}
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {isBn ? stage.summaryBn : stage.summary}
            </p>
            <div className="pt-2 border-t border-neutral-100 space-y-2">
              <div className="text-xs font-bold text-[#111827]">
                {isBn ? "HSC পরীক্ষার গুরুত্বপূর্ণ পয়েন্ট:" : "Key HSC Exam Points:"}
              </div>
              <ul className="space-y-1.5">
                {(isBn ? stage.keyPointsBn : stage.keyPoints).map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick MCQ */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3">
        <div className="text-sm font-bold text-[#111827]">
          {isBn
            ? "দ্রুত যাচাই: মাইটোসিসের কোন ধাপে ক্রোমোজোম সংখ্যা গণনা করা সবচেয়ে সহজ?"
            : "Quick Check: Which stage of mitosis is best for counting chromosomes?"}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["Prophase", "Metaphase", "Anaphase", "Telophase"].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSelectedOpt(idx)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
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
                ? "মেটাফেজ (Metaphase) ধাপে ক্রোমোজোমগুলো সবচেয়ে খাটো, মোটা ও স্পষ্ট হয় এবং বিষুবীয় অঞ্চলে সুন্দরভাবে সাজানো থাকে।"
                : "During Metaphase, chromosomes are maximally condensed and aligned neatly on the equatorial plate."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
