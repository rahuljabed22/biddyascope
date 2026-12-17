"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  Code2,
  Languages,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import type {
  CornerChapter,
  LectureMaterial,
} from "@/lib/student-corner-types";
import { CORNER_SUBJECTS } from "@/lib/hsc-curriculum";
import {
  getLectureComponent,
  SELF_HEADED_LECTURE_KEYS,
} from "./lectures/registry";
import AnimatedSlidePlayer from "./lectures/AnimatedSlidePlayer";
import DynamicCodeSandbox from "./lectures/DynamicCodeSandbox";

interface Props {
  material: LectureMaterial;
  chapter: CornerChapter | null;
  studentName?: string;
  isAdminPreview?: boolean;
}

export default function DynamicLectureShell({
  material,
  chapter,
  studentName,
  isAdminPreview = false,
}: Props) {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";

  const subjectMeta = chapter
    ? CORNER_SUBJECTS.find((s) => s.key === chapter.subjectKey)
    : null;

  const BuiltinComponent =
    material.materialType === "nextjs"
      ? getLectureComponent(material.componentKey)
      : null;

  const isSelfHeaded =
    material.materialType === "nextjs" &&
    SELF_HEADED_LECTURE_KEYS.has(material.componentKey);

  const isMathProblem = material.category === "math_problem";

  const containerWidth =
    material.materialType === "nextjs" ? "max-w-7xl" : "max-w-5xl";

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] flex flex-col">
      {/* Admin Preview Banner */}
      {isAdminPreview && (
        <div className="bg-[#111827] text-white text-xs py-2 px-4">
          <div className={`${containerWidth} mx-auto flex flex-wrap items-center justify-between gap-2`}>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Shield className="w-3.5 h-3.5" />
              Admin Preview Mode — Only students with explicit access can open this lecture URL.
            </span>
            <Link
              href="/admin"
              className="underline text-neutral-200 hover:text-white font-semibold"
            >
              Back to Admin Panel
            </Link>
          </div>
        </div>
      )}

      {/* Clean Editorial Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className={`${containerWidth} mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3`}>
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href={isAdminPreview ? "/admin" : "/student-corner"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-[#111827] hover:bg-neutral-50 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {isAdminPreview
                  ? isBn
                    ? "অ্যাডমিনে ফিরুন"
                    : "Admin"
                  : isBn
                  ? "স্টুডেন্ট কর্নার"
                  : "Student Corner"}
              </span>
            </Link>
            <Link href="/" className="hidden sm:flex items-center shrink-0">
              <Image
                src="/logo.png"
                alt="বিদ্যাস্কোপ"
                width={636}
                height={488}
                className="h-9 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {studentName && !isAdminPreview && (
              <span className="hidden sm:inline-block text-xs font-semibold text-neutral-600 px-2.5 py-1 rounded-md bg-[#FAFAF8] border border-neutral-200">
                {studentName}
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(isBn ? "en" : "bn")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-neutral-600" />
              <span>{isBn ? "EN" : "বাংলা"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dynamic Lecture Content */}
      <main
        className={`flex-1 w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 ${
          material.materialType === "nextjs" ? "max-w-7xl" : "max-w-5xl"
        }`}
      >
        {/* Lecture Breadcrumb & Heading (hidden for self-headed mobile-first course lectures) */}
        {!isSelfHeaded && (
          <section className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 space-y-2.5 bs-animate-fade-up">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-500">
              {subjectMeta && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#FAFAF8] border border-neutral-200 text-[#111827]">
                  {isBn ? subjectMeta.nameBn : subjectMeta.name}
                </span>
              )}
              {chapter && (
                <>
                  <span>•</span>
                  <span>
                    {chapter.paper === 1
                      ? isBn
                        ? "১ম পত্র"
                        : "1st Paper"
                      : isBn
                      ? "২য় পত্র"
                      : "2nd Paper"}
                  </span>
                  <span>•</span>
                  <span>
                    {isBn
                      ? `অধ্যায় ${chapter.chapterNo}: ${chapter.titleBn || chapter.title}`
                      : `Ch ${chapter.chapterNo}: ${chapter.title}`}
                  </span>
                </>
              )}
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[#111827]">
                {isMathProblem ? (
                  <>
                    <Calculator className="w-3.5 h-3.5" />
                    <span>
                      {isBn
                        ? "কোডেড ম্যাথমেটিক্যাল প্রবলেম"
                        : "Coded Mathematical Problems"}
                    </span>
                  </>
                ) : material.materialType === "nextjs" ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isBn ? "অ্যানিমেটেড Next.js ল্যাব" : "Interactive Next.js Lab"}</span>
                  </>
                ) : material.materialType === "slides" ? (
                  <>
                    <Layers className="w-3.5 h-3.5" />
                    <span>{isBn ? "অ্যানিমেটেড স্লাইড লেকচার" : "Animated Slide Lecture"}</span>
                  </>
                ) : (
                  <>
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{isBn ? "ইন্টারঅ্যাক্টিভ সিমুলেশন" : "Interactive Simulation"}</span>
                  </>
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-[#111827] text-white text-xs font-bold shrink-0">
                {isMathProblem
                  ? isBn
                    ? `প্রবলেম সেট ${material.lectureNo}`
                    : `Problem Set ${material.lectureNo}`
                  : isBn
                  ? `লেকচার ${material.lectureNo}`
                  : `Lecture ${material.lectureNo}`}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
                {material.title}
              </h1>
            </div>

            {material.description && (
              <p className="text-sm text-neutral-600 leading-relaxed">
                {material.description}
              </p>
            )}
          </section>
        )}

        {/* Render Active Dynamic Lecture Engine */}
        {material.materialType === "nextjs" ? (
          BuiltinComponent ? (
            <BuiltinComponent lang={lang} />
          ) : (
            <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center space-y-2">
              <div className="text-sm font-bold text-[#111827]">
                {isBn
                  ? "এই Next.js মডিউল কী-টি এখনো রেজিস্টার করা হয়নি"
                  : "Next.js Lecture Module Not Registered Yet"}
              </div>
              <p className="text-xs text-neutral-600 font-mono-code">
                componentKey: &quot;{material.componentKey || "(empty)"}&quot;
              </p>
              <p className="text-xs text-neutral-500 max-w-md mx-auto">
                Register this component inside{" "}
                <code className="font-mono-code">
                  src/components/lectures/registry.ts
                </code>{" "}
                or pick an existing animated module in Admin.
              </p>
            </div>
          )
        ) : material.materialType === "slides" ? (
          <AnimatedSlidePlayer slides={material.slides} lang={lang} />
        ) : (
          <DynamicCodeSandbox
            code={material.customCode}
            title={material.title}
            lang={lang}
          />
        )}
      </main>
    </div>
  );
}
