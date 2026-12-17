"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Code2,
  Languages,
  Layers,
  Lock,
  LogOut,
  Sparkles,
  User,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import type {
  CornerChapter,
  CornerSubjectKey,
  LectureMaterial,
  MaterialCategory,
  PaperNumber,
  StudentAccount,
} from "@/lib/student-corner-types";
import { CORNER_SUBJECTS } from "@/lib/hsc-curriculum";

interface PortalData {
  student: StudentAccount;
  chapters: CornerChapter[];
  materials: LectureMaterial[];
}

interface Props {
  settings: SiteSettings;
  initialPortal: PortalData | null;
}

export default function StudentCornerClient({
  settings,
  initialPortal,
}: Props) {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";

  const [portal, setPortal] = useState<PortalData | null>(initialPortal);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeSection, setActiveSection] = useState<MaterialCategory>(() => {
    if (initialPortal && initialPortal.materials.length > 0) {
      const hasLecture = initialPortal.materials.some(
        (m) => (m.category || "lecture") === "lecture"
      );
      if (!hasLecture) return "math_problem";
    }
    return "lecture";
  });

  const [activeSubject, setActiveSubject] = useState<CornerSubjectKey>(() => {
    if (initialPortal && initialPortal.chapters.length > 0) {
      return initialPortal.chapters[0].subjectKey;
    }
    return "physics";
  });
  const [activePaper, setActivePaper] = useState<PaperNumber>(() => {
    if (initialPortal && initialPortal.chapters.length > 0) {
      return initialPortal.chapters[0].paper;
    }
    return 1;
  });

  const focusFirstAvailableForSection = (
    pData: PortalData,
    section: MaterialCategory
  ) => {
    const chMap = new Map(pData.chapters.map((c) => [c.id, c]));
    const firstMat = pData.materials.find(
      (m) => (m.category || "lecture") === section && chMap.has(m.chapterId)
    );
    if (firstMat) {
      const ch = chMap.get(firstMat.chapterId);
      if (ch) {
        setActiveSubject(ch.subjectKey);
        setActivePaper(ch.paper);
      }
    }
  };

  const handleSwitchSection = (section: MaterialCategory) => {
    setActiveSection(section);
    if (portal) {
      focusFirstAvailableForSection(portal, section);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(
          json.error ||
            (isBn
              ? "ইউজার আইডি বা পাসওয়ার্ড সঠিক নয়।"
              : "Invalid User ID or password.")
        );
        return;
      }
      const pRes = await fetch("/api/student/portal", { cache: "no-store" });
      if (!pRes.ok) {
        setLoginError(
          isBn ? "পোর্টাল লোড করা যায়নি।" : "Could not load student portal."
        );
        return;
      }
      const pData = (await pRes.json()) as PortalData;
      setPortal(pData);
      setPassword("");
      const hasLecture = pData.materials.some(
        (m) => (m.category || "lecture") === "lecture"
      );
      const nextSection: MaterialCategory =
        !hasLecture && pData.materials.length > 0 ? "math_problem" : "lecture";
      setActiveSection(nextSection);
      focusFirstAvailableForSection(pData, nextSection);
    } catch {
      setLoginError(
        isBn
          ? "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।"
          : "Network error. Please try again."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/student/logout", { method: "POST" });
    setPortal(null);
    setUsername("");
    setPassword("");
  };

  const sectionCounts = useMemo(() => {
    let lecture = 0;
    let math_problem = 0;
    if (!portal) return { lecture, math_problem };
    for (const m of portal.materials) {
      if ((m.category || "lecture") === "math_problem") math_problem += 1;
      else lecture += 1;
    }
    return { lecture, math_problem };
  }, [portal]);

  const sectionMaterials = useMemo(() => {
    if (!portal) return [];
    return portal.materials.filter(
      (m) => (m.category || "lecture") === activeSection
    );
  }, [portal, activeSection]);

  const subjectCounts = useMemo(() => {
    const counts: Record<CornerSubjectKey, number> = {
      physics: 0,
      chemistry: 0,
      math: 0,
      biology: 0,
    };
    if (!portal) return counts;
    const chMap = new Map(portal.chapters.map((c) => [c.id, c]));
    for (const m of sectionMaterials) {
      const ch = chMap.get(m.chapterId);
      if (ch) counts[ch.subjectKey] += 1;
    }
    return counts;
  }, [portal, sectionMaterials]);

  const paperCounts = useMemo(() => {
    const counts: Record<PaperNumber, number> = { 1: 0, 2: 0 };
    if (!portal) return counts;
    const chMap = new Map(portal.chapters.map((c) => [c.id, c]));
    for (const m of sectionMaterials) {
      const ch = chMap.get(m.chapterId);
      if (ch && ch.subjectKey === activeSubject) {
        counts[ch.paper] += 1;
      }
    }
    return counts;
  }, [portal, sectionMaterials, activeSubject]);

  const visibleChapters = useMemo(() => {
    if (!portal) return [];
    const activeChapterIds = new Set(sectionMaterials.map((m) => m.chapterId));
    return portal.chapters.filter(
      (c) =>
        c.subjectKey === activeSubject &&
        c.paper === activePaper &&
        activeChapterIds.has(c.id)
    );
  }, [portal, sectionMaterials, activeSubject, activePaper]);

  const isMathSection = activeSection === "math_problem";

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] flex flex-col">
      {/* Classic Monochrome Editorial Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/logo.png"
                alt="বিদ্যাস্কোপ"
                width={636}
                height={488}
                priority
                className="h-11 sm:h-13 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-neutral-200" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600">
              <Sparkles className="w-3.5 h-3.5 text-[#111827]" />
              {isBn ? "স্টুডেন্ট কর্নার" : "Student Corner"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isBn ? "en" : "bn")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-neutral-600" />
              <span>{isBn ? "EN" : "বাংলা"}</span>
            </button>

            {portal ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-[#111827] hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isBn ? "লগআউট" : "Logout"}</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isBn ? "হোমপেজ" : "Home"}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {!portal ? (
          /* ==================== PRIVATE LOGIN VIEW ==================== */
          <div className="max-w-md mx-auto bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6 bs-animate-fade-up">
            <div className="space-y-2 text-center">
              <div className="w-11 h-11 rounded-xl bg-[#111827] text-white flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#111827]">
                {isBn ? "স্টুডেন্ট কর্নার লগইন" : "Student Corner Login"}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {isBn
                  ? "আপনার ইন্টারঅ্যাক্টিভ লেকচার শিট ও ম্যাথমেটিক্যাল প্রবলেম দেখতে বিদ্যাস্কোপ থেকে দেওয়া User ID এবং Password দিয়ে লগইন করুন।"
                  : "Sign in with the User ID and Password provided by BiddyaScope to open your assigned lecture sheets and coded mathematical problems."}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-neutral-700">
                  {isBn ? "ইউজার আইডি (User ID)" : "User ID"}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={isBn ? "যেমন: rahim01" : "e.g., rahim01"}
                  autoComplete="username"
                  required
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#111827]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-neutral-700">
                  {isBn ? "পাসওয়ার্ড (Password)" : "Password"}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#111827]"
                />
              </div>

              {loginError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full py-3 rounded-xl bg-[#111827] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {loggingIn
                  ? isBn
                    ? "লগইন হচ্ছে..."
                    : "Signing in..."
                  : isBn
                  ? "লগইন করুন"
                  : "Sign In"}
              </button>
            </form>

            <div className="pt-4 border-t border-neutral-200 text-center text-xs text-neutral-500">
              {isBn
                ? `ইউজার আইডি বা পাসওয়ার্ড না থাকলে যোগাযোগ করুন: ${settings.contactPhone}`
                : `Need login credentials? Contact: ${settings.contactPhone}`}
            </div>
          </div>
        ) : (
          /* ==================== AUTHENTICATED DYNAMIC PORTAL ==================== */
          <div className="space-y-6 bs-animate-fade-up">
            {/* Student Welcome Bar */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#111827] text-white flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-[#111827]">
                    {portal.student.fullName}
                  </h1>
                  <p className="text-xs text-neutral-600">
                    ID:{" "}
                    <span className="font-mono-code font-semibold text-[#111827]">
                      {portal.student.username}
                    </span>{" "}
                    • {portal.student.hscBatch || "HSC Science"}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAFAF8] border border-neutral-200 text-xs font-semibold text-[#111827]">
                <Sparkles className="w-4 h-4" />
                <span>
                  {isBn
                    ? `লেকচার: ${sectionCounts.lecture}টি • ম্যাথ প্রবলেম: ${sectionCounts.math_problem}টি`
                    : `Lectures: ${sectionCounts.lecture} • Math Problems: ${sectionCounts.math_problem}`}
                </span>
              </div>
            </div>

            {/* Primary 2-Section Switcher: Lecture Sheets vs Mathematical Problems */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSwitchSection("lecture")}
                className={`rounded-2xl border p-4 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  activeSection === "lecture"
                    ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                    : "bg-white text-[#111827] border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      activeSection === "lecture"
                        ? "bg-white/15 text-white"
                        : "bg-[#FAFAF8] border border-neutral-200 text-[#111827]"
                    }`}
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-bold truncate">
                      {isBn ? "লেকচার শিট" : "Lecture Sheets"}
                    </div>
                    <div
                      className={`text-xs mt-0.5 truncate ${
                        activeSection === "lecture"
                          ? "text-neutral-300"
                          : "text-neutral-500"
                      }`}
                    >
                      {isBn
                        ? "অধ্যায়ভিত্তিক অ্যানিমেটেড লেকচার ও কুইজ"
                        : "Chapter-wise interactive animated lectures"}
                    </div>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                    activeSection === "lecture"
                      ? "bg-white text-[#111827]"
                      : "bg-[#FAFAF8] border border-neutral-200 text-[#111827]"
                  }`}
                >
                  {sectionCounts.lecture}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSwitchSection("math_problem")}
                className={`rounded-2xl border p-4 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  activeSection === "math_problem"
                    ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                    : "bg-white text-[#111827] border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      activeSection === "math_problem"
                        ? "bg-white/15 text-white"
                        : "bg-[#FAFAF8] border border-neutral-200 text-[#111827]"
                    }`}
                  >
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-bold truncate">
                      {isBn ? "ম্যাথমেটিক্যাল প্রবলেম" : "Mathematical Problems"}
                    </div>
                    <div
                      className={`text-xs mt-0.5 truncate ${
                        activeSection === "math_problem"
                          ? "text-neutral-300"
                          : "text-neutral-500"
                      }`}
                    >
                      {isBn
                        ? "কোডেড গাণিতিক সমস্যা ও ধাপে ধাপে সমাধান"
                        : "Coded mathematical problem sets & step-by-step solutions"}
                    </div>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                    activeSection === "math_problem"
                      ? "bg-white text-[#111827]"
                      : "bg-[#FAFAF8] border border-neutral-200 text-[#111827]"
                  }`}
                >
                  {sectionCounts.math_problem}
                </span>
              </button>
            </div>

            {sectionMaterials.length === 0 ? (
              <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center space-y-2">
                {isMathSection ? (
                  <Calculator className="w-8 h-8 text-neutral-400 mx-auto" />
                ) : (
                  <BookOpen className="w-8 h-8 text-neutral-400 mx-auto" />
                )}
                <h2 className="text-base font-bold text-[#111827]">
                  {isMathSection
                    ? isBn
                      ? "এখনো কোনো ম্যাথমেটিক্যাল প্রবলেম অ্যাক্সেস দেওয়া হয়নি"
                      : "No Mathematical Problem Sets Assigned Yet"
                    : isBn
                    ? "এখনো কোনো লেকচার অ্যাক্সেস দেওয়া হয়নি"
                    : "No Lectures Assigned Yet"}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto">
                  {isMathSection
                    ? isBn
                      ? "অ্যাডমিন আপনার জন্য নির্দিষ্ট অধ্যায়ের কোডেড ম্যাথমেটিক্যাল প্রবলেম অ্যাক্সেস চালু করলেই এখানে স্বয়ংক্রিয়ভাবে দেখতে পাবেন।"
                      : "Once your coordinator grants access to coded mathematical problem sets, they will appear here automatically."
                    : isBn
                    ? "অ্যাডমিন আপনার জন্য নির্দিষ্ট অধ্যায়ের ইন্টারঅ্যাক্টিভ লেকচার অ্যাক্সেস চালু করলেই এখানে স্বয়ংক্রিয়ভাবে দেখতে পাবেন।"
                    : "Once your coordinator grants access to specific chapters and interactive lectures, they will appear here automatically."}
                </p>
              </div>
            ) : (
              <>
                {/* 4 HSC Science Subject Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CORNER_SUBJECTS.map((sub) => {
                    const active = activeSubject === sub.key;
                    const cnt = subjectCounts[sub.key];
                    return (
                      <button
                        key={sub.key}
                        type="button"
                        onClick={() => setActiveSubject(sub.key)}
                        className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                          active
                            ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                            : "bg-white text-[#111827] border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <div className="text-sm font-bold">
                          {isBn ? sub.nameBn : sub.name}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 ${
                            active ? "text-neutral-300" : "text-neutral-500"
                          }`}
                        >
                          {isMathSection
                            ? isBn
                              ? `${cnt}টি প্রবলেম সেট`
                              : `${cnt} problem set(s)`
                            : isBn
                            ? `${cnt}টি লেকচার`
                            : `${cnt} lecture(s)`}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 1st Paper / 2nd Paper Tabs */}
                <div className="flex items-center gap-2">
                  {([1, 2] as PaperNumber[]).map((p) => {
                    const active = activePaper === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setActivePaper(p)}
                        className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#111827] text-white border-[#111827]"
                            : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50"
                        }`}
                      >
                        {p === 1
                          ? isBn
                            ? `১ম পত্র (${paperCounts[1]})`
                            : `1st Paper (${paperCounts[1]})`
                          : isBn
                          ? `২য় পত্র (${paperCounts[2]})`
                          : `2nd Paper (${paperCounts[2]})`}
                      </button>
                    );
                  })}
                </div>

                {/* Chapters & Dynamic Animated Cards */}
                {visibleChapters.length === 0 ? (
                  <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center text-xs sm:text-sm text-neutral-500">
                    {isMathSection
                      ? isBn
                        ? "এই পত্রে আপনার কোনো অনুমোদিত ম্যাথমেটিক্যাল প্রবলেম সেট নেই।"
                        : "You do not have any assigned mathematical problem sets in this paper."
                      : isBn
                      ? "এই পত্রে আপনার কোনো অনুমোদিত লেকচার নেই।"
                      : "You do not have any assigned lectures in this paper."}
                  </div>
                ) : (
                  <div
                    className="space-y-4 bs-animate-slide-in"
                    key={`${activeSection}-${activeSubject}-${activePaper}`}
                  >
                    {visibleChapters.map((ch) => {
                      const mats = sectionMaterials.filter(
                        (m) => m.chapterId === ch.id
                      );
                      return (
                        <section
                          key={ch.id}
                          className="bg-white border border-neutral-200 rounded-2xl overflow-hidden"
                        >
                          <div className="px-5 py-4 border-b border-neutral-200 bg-[#FAFAF8] flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                                {isBn
                                  ? `অধ্যায় ${ch.chapterNo}`
                                  : `Chapter ${ch.chapterNo}`}
                              </span>
                              <h2 className="text-base font-bold text-[#111827]">
                                {isBn ? ch.titleBn || ch.title : ch.title}
                              </h2>
                            </div>
                            <span className="text-xs font-semibold text-neutral-600 px-2.5 py-1 rounded-md bg-white border border-neutral-200">
                              {isMathSection
                                ? isBn
                                  ? `${mats.length}টি ম্যাথ প্রবলেম সেট`
                                  : `${mats.length} problem set(s)`
                                : isBn
                                ? `${mats.length}টি অ্যানিমেটেড লেকচার`
                                : `${mats.length} interactive lecture(s)`}
                            </span>
                          </div>

                          <div className="divide-y divide-neutral-200">
                            {mats.map((m) => (
                              <Link
                                key={m.id}
                                href={`/student-corner/lecture/${m.id}`}
                                className="group px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFAF8] transition-colors"
                              >
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-2 py-0.5 rounded bg-[#111827] text-white text-[11px] font-bold">
                                      {isMathSection
                                        ? isBn
                                          ? `প্রবলেম সেট ${m.lectureNo}`
                                          : `Problem Set ${m.lectureNo}`
                                        : isBn
                                        ? `লেকচার ${m.lectureNo}`
                                        : `Lecture ${m.lectureNo}`}
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-neutral-200 bg-white text-[11px] font-semibold text-neutral-700">
                                      {isMathSection ? (
                                        m.materialType === "slides" ? (
                                          <>
                                            <Layers className="w-3 h-3 text-[#111827]" />
                                            <span>
                                              {isBn
                                                ? `ধাপে ধাপে সমাধান (${m.slides.length})`
                                                : `Step Solutions (${m.slides.length})`}
                                            </span>
                                          </>
                                        ) : (
                                          <>
                                            <Calculator className="w-3 h-3 text-[#111827]" />
                                            <span>
                                              {isBn
                                                ? "কোডেড ম্যাথ প্রবলেম"
                                                : "Coded Math Set"}
                                            </span>
                                          </>
                                        )
                                      ) : m.materialType === "nextjs" ? (
                                        <>
                                          <Sparkles className="w-3 h-3 text-[#111827]" />
                                          <span>
                                            {isBn
                                              ? "অ্যানিমেটেড ল্যাব"
                                              : "Interactive Lab"}
                                          </span>
                                        </>
                                      ) : m.materialType === "slides" ? (
                                        <>
                                          <Layers className="w-3 h-3 text-[#111827]" />
                                          <span>
                                            {isBn
                                              ? `অ্যানিমেটেড স্লাইড (${m.slides.length})`
                                              : `Animated Slides (${m.slides.length})`}
                                          </span>
                                        </>
                                      ) : (
                                        <>
                                          <Code2 className="w-3 h-3 text-[#111827]" />
                                          <span>
                                            {isBn
                                              ? "সিমুলেশন"
                                              : "Simulation"}
                                          </span>
                                        </>
                                      )}
                                    </span>
                                  </div>
                                  <div className="text-sm sm:text-base font-bold text-[#111827] group-hover:underline">
                                    {m.title}
                                  </div>
                                  {m.description && (
                                    <p className="text-xs text-neutral-600 line-clamp-2">
                                      {m.description}
                                    </p>
                                  )}
                                </div>

                                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111827] text-white text-xs font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                                  <span>
                                    {isMathSection
                                      ? isBn
                                        ? "সমাধান খুলুন"
                                        : "Open Problems"
                                      : isBn
                                      ? "লেকচার খুলুন"
                                      : "Open Lecture"}
                                  </span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </Link>
                            ))}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
