"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { InteractiveSlide } from "@/lib/student-corner-types";

interface Props {
  slides: InteractiveSlide[];
  lang: "bn" | "en";
}

export default function AnimatedSlidePlayer({ slides, lang }: Props) {
  const isBn = lang === "bn";
  const [idx, setIdx] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const safeIdx = Math.min(idx, Math.max(0, slides.length - 1));
  const current = slides[safeIdx];

  useEffect(() => {
    setRevealedCount(1);
    setQuizAnswer(null);
  }, [safeIdx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setIdx((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  if (!current) {
    return (
      <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center text-sm text-neutral-500">
        {isBn
          ? "এই লেকচারে এখনো কোনো স্লাইড যোগ করা হয়নি।"
          : "No interactive slides have been added to this lecture yet."}
      </div>
    );
  }

  const progressPct = ((safeIdx + 1) / slides.length) * 100;
  const totalBullets = current.bulletPoints.length;

  return (
    <div className="space-y-5 bs-animate-fade-up">
      {/* Progress Bar */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-semibold text-neutral-600">
          <span className="inline-flex items-center gap-1.5 text-[#111827]">
            <Sparkles className="w-3.5 h-3.5" />
            {isBn
              ? `ধাপ ${safeIdx + 1} / ${slides.length}`
              : `Slide ${safeIdx + 1} of ${slides.length}`}
          </span>
          <span className="font-mono-code">{Math.round(progressPct)}%</span>
        </div>
        <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#111827] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Animated Slide Card */}
      <div
        key={current.id || safeIdx}
        className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-5 bs-animate-slide-in"
      >
        <div className="space-y-1">
          {current.subtitle && (
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {current.subtitle}
            </div>
          )}
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-snug">
            {current.title}
          </h2>
        </div>

        {current.concept && (
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-wrap">
            {current.concept}
          </p>
        )}

        {current.formula && (
          <div className="rounded-xl bg-[#111827] text-white p-4 sm:p-5 font-mono-code text-sm sm:text-base leading-relaxed overflow-x-auto">
            {current.formula}
          </div>
        )}

        {totalBullets > 0 && (
          <div className="space-y-2.5 pt-1">
            {current.bulletPoints.slice(0, revealedCount).map((pt, i) => (
              <div
                key={`${safeIdx}-b-${i}`}
                className="flex items-start gap-2.5 rounded-xl bg-[#FAFAF8] border border-neutral-200 p-3.5 text-sm text-neutral-800 bs-animate-fade-up"
              >
                <span className="w-5 h-5 rounded-full bg-[#111827] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{pt}</span>
              </div>
            ))}

            {revealedCount < totalBullets && (
              <button
                type="button"
                onClick={() => setRevealedCount((c) => c + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-[#111827] hover:bg-neutral-50 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isBn
                    ? `পরবর্তী পয়েন্ট দেখুন (${revealedCount}/${totalBullets})`
                    : `Reveal Next Point (${revealedCount}/${totalBullets})`}
                </span>
              </button>
            )}
          </div>
        )}

        {current.callout && (
          <div className="flex items-start gap-2.5 rounded-xl border border-neutral-300 bg-[#FAFAF8] p-4 text-xs sm:text-sm text-neutral-800">
            <Lightbulb className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
            <span>{current.callout}</span>
          </div>
        )}

        {current.quiz && (
          <div className="pt-4 border-t border-neutral-200 space-y-3">
            <div className="text-sm font-bold text-[#111827]">
              {current.quiz.question}
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {current.quiz.options.map((opt, optIdx) => {
                const isCorrect = optIdx === current.quiz!.correctIndex;
                const chosen = quizAnswer === optIdx;
                let cls =
                  "bg-white border-neutral-200 text-neutral-800 hover:bg-neutral-50";
                if (quizAnswer !== null) {
                  if (isCorrect) {
                    cls = "bg-[#111827] text-white border-[#111827] font-semibold";
                  } else if (chosen) {
                    cls = "bg-red-50 text-red-700 border-red-300";
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => setQuizAnswer(optIdx)}
                    className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizAnswer !== null && current.quiz.explanation && (
              <div className="flex items-start gap-2 rounded-xl bg-[#FAFAF8] border border-neutral-200 p-3 text-xs text-neutral-700 bs-animate-fade-up">
                <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                <span>{current.quiz.explanation}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={safeIdx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm font-semibold text-[#111827] hover:bg-neutral-50 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{isBn ? "আগের ধাপ" : "Previous"}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id || i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === safeIdx ? "w-6 bg-[#111827]" : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={safeIdx >= slides.length - 1}
          onClick={() => setIdx((i) => Math.min(slides.length - 1, i + 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 disabled:opacity-40 cursor-pointer"
        >
          <span>{isBn ? "পরবর্তী ধাপ" : "Next"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
