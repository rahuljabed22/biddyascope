"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Languages,
  Lock,
  LogOut,
  X,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import type {
  CornerChapter,
  CornerSubjectKey,
  CornerSubjectMeta,
  LectureMaterial,
  PaperNumber,
  StudentAccount,
} from "@/lib/student-corner-types";
import PhoneLinks from "./PhoneLinks";

interface PortalData {
  student: StudentAccount;
  chapters: CornerChapter[];
  materials: LectureMaterial[];
}

interface Props {
  settings: SiteSettings;
  subjects: CornerSubjectMeta[];
  initialPortal: PortalData | null;
}

function toEmbedPreviewUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes("drive.google.com")) {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match?.[1]) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
      const idParam = parsed.searchParams.get("id");
      if (idParam) {
        return `https://drive.google.com/file/d/${idParam}/preview`;
      }
    }
    if (parsed.pathname.toLowerCase().endsWith(".pdf")) {
      return rawUrl;
    }
    return null;
  } catch {
    return null;
  }
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function StudentCornerClient({
  settings,
  subjects,
  initialPortal,
}: Props) {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const isBn = lang === "bn";

  const [portal, setPortal] = useState<PortalData | null>(initialPortal);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [selectedSubject, setSelectedSubject] =
    useState<CornerSubjectKey>("physics");
  const [selectedPaper, setSelectedPaper] = useState<PaperNumber>(1);
  const [viewingMaterial, setViewingMaterial] =
    useState<LectureMaterial | null>(null);

  async function refreshPortal() {
    const res = await fetch("/api/student/portal", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      setPortal({
        student: json.student,
        chapters: json.chapters || [],
        materials: json.materials || [],
      });
      // Auto-select the first subject/paper that actually has unlocked materials
      const firstChapter: CornerChapter | undefined = (json.chapters || [])[0];
      if (firstChapter) {
        setSelectedSubject(firstChapter.subjectKey);
        setSelectedPaper(firstChapter.paper);
      }
    } else if (res.status === 401) {
      setPortal(null);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoginError(
          json.error ||
            (isBn
              ? "ইউজার আইডি বা পাসওয়ার্ড সঠিক নয়।"
              : "Invalid User ID or password.")
        );
        return;
      }
      setPassword("");
      await refreshPortal();
    } catch {
      setLoginError(
        isBn
          ? "সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"
          : "Network error. Please try again."
      );
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/student/logout", { method: "POST" });
    setPortal(null);
    setViewingMaterial(null);
    setUsername("");
    setPassword("");
  }

  // Counts per subject and per paper for quick orientation
  const subjectCounts = useMemo(() => {
    const counts: Record<CornerSubjectKey, number> = {
      physics: 0,
      chemistry: 0,
      math: 0,
      biology: 0,
    };
    if (!portal) return counts;
    const chapterMap = new Map(portal.chapters.map((c) => [c.id, c]));
    for (const m of portal.materials) {
      const ch = chapterMap.get(m.chapterId);
      if (ch) counts[ch.subjectKey] = (counts[ch.subjectKey] || 0) + 1;
    }
    return counts;
  }, [portal]);

  const paperCounts = useMemo(() => {
    const counts: Record<PaperNumber, number> = { 1: 0, 2: 0 };
    if (!portal) return counts;
    const chapterMap = new Map(portal.chapters.map((c) => [c.id, c]));
    for (const m of portal.materials) {
      const ch = chapterMap.get(m.chapterId);
      if (ch && ch.subjectKey === selectedSubject) {
        counts[ch.paper] = (counts[ch.paper] || 0) + 1;
      }
    }
    return counts;
  }, [portal, selectedSubject]);

  const visibleChapters = useMemo(() => {
    if (!portal) return [];
    const filteredChapters = portal.chapters.filter(
      (c) => c.subjectKey === selectedSubject && c.paper === selectedPaper
    );
    return filteredChapters
      .map((ch) => ({
        chapter: ch,
        materials: portal.materials
          .filter((m) => m.chapterId === ch.id)
          .sort((a, b) => a.lectureNo - b.lectureNo),
      }))
      .filter((group) => group.materials.length > 0);
  }, [portal, selectedSubject, selectedPaper]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111827]">
      {/* Classic Monochrome Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="বিদ্যাস্কোপ"
              width={636}
              height={488}
              priority
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(isBn ? "en" : "bn")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-neutral-600" />
              <span>{isBn ? "EN" : "বাংলা"}</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-semibold text-[#111827] hover:bg-neutral-50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isBn ? "মূল ওয়েবসাইট" : "Main Site"}</span>
            </Link>

            {portal && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {isBn ? "লগআউট" : "Logout"}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {!portal ? (
            /* LOGIN VIEW */
            <div className="max-w-md mx-auto">
              <div className="rounded-xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-6">
                <div className="space-y-2 border-b border-neutral-200 pb-5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isBn ? "স্টুডেন্ট পোর্টাল" : "Student Portal"}</span>
                  </div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#111827]">
                    {isBn ? "স্টুডেন্ট কর্নার লগইন" : "Student Corner Login"}
                  </h1>
                  <p className="text-xs sm:text-[13px] text-neutral-600 leading-[1.7]">
                    {isBn
                      ? "আপনার ইউজার আইডি ও পাসওয়ার্ড দিয়ে লগইন করে আপনার অনুমোদিত চ্যাপ্টার ও লেকচার শিট দেখুন।"
                      : "Sign in with your User ID and password to access your assigned chapters and lecture sheets."}
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      {isBn ? "ইউজার আইডি (User ID)" : "User ID"}
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={isBn ? "যেমন: rahim01" : "e.g., rahim01"}
                      className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:border-[#111827] focus:ring-1 focus:ring-[#111827]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      {isBn ? "পাসওয়ার্ড (Password)" : "Password"}
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:border-[#111827] focus:ring-1 focus:ring-[#111827]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#111827] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <div className="rounded-lg bg-neutral-50 border border-red-300 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="w-full py-3 px-5 rounded-lg bg-[#111827] text-white font-semibold text-sm hover:bg-neutral-800 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {loginLoading
                      ? isBn
                        ? "যাচাই হচ্ছে..."
                        : "Signing in..."
                      : isBn
                      ? "লগইন করুন"
                      : "Sign In"}
                  </button>
                </form>

                <div className="pt-4 border-t border-neutral-200 text-xs text-neutral-600 space-y-2 leading-[1.7]">
                  <p>
                    {isBn
                      ? "ইউজার আইডি ও পাসওয়ার্ড না থাকলে বা নতুন লেকচার শিটের এক্সেস পেতে আমাদের সাথে যোগাযোগ করুন:"
                      : "Need your User ID or access to a chapter? Contact our coordinator:"}
                  </p>
                  <PhoneLinks
                    primary={settings.contactPhone}
                    iconClassName="w-3.5 h-3.5 text-neutral-600 shrink-0"
                    textClassName="font-semibold text-[#111827]"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* AUTHENTICATED STUDENT PORTAL VIEW */
            <div className="space-y-6">
              {/* Student Profile Bar */}
              <div className="rounded-xl bg-white border border-neutral-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {isBn ? "স্টুডেন্ট কর্নার" : "Student Corner"}
                  </p>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#111827] mt-0.5">
                    {portal.student.fullName}
                  </h1>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    @{portal.student.username}
                    {portal.student.hscBatch ? ` • ${portal.student.hscBatch}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="rounded-lg bg-[#FAFAF8] border border-neutral-200 px-3.5 py-2">
                    <span className="text-neutral-500 block">
                      {isBn ? "অনুমোদিত লেকচার শিট" : "Unlocked Lectures"}
                    </span>
                    <span className="text-base font-bold text-[#111827]">
                      {portal.materials.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Subjects Tabs */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {subjects.map((subj) => {
                    const active = selectedSubject === subj.key;
                    const cnt = subjectCounts[subj.key] || 0;
                    return (
                      <button
                        key={subj.key}
                        type="button"
                        onClick={() => setSelectedSubject(subj.key)}
                        className={`rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-[#111827] text-white border-[#111827]"
                            : "bg-white text-[#111827] border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold truncate">
                            {isBn ? subj.nameBn : subj.name}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                              active
                                ? "bg-white/15 text-white"
                                : "bg-[#F5F5F3] text-neutral-600"
                            }`}
                          >
                            {cnt}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            active ? "text-white/75" : "text-neutral-500"
                          }`}
                        >
                          {isBn ? subj.name : subj.nameBn}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* 1st Paper / 2nd Paper Switch */}
                <div className="flex items-center gap-2">
                  {([1, 2] as PaperNumber[]).map((paper) => {
                    const active = selectedPaper === paper;
                    const cnt = paperCounts[paper] || 0;
                    return (
                      <button
                        key={paper}
                        type="button"
                        onClick={() => setSelectedPaper(paper)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#111827] text-white border-[#111827]"
                            : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500"
                        }`}
                      >
                        <span>
                          {paper === 1
                            ? isBn
                              ? "১ম পত্র (1st Paper)"
                              : "1st Paper"
                            : isBn
                            ? "২য় পত্র (2nd Paper)"
                            : "2nd Paper"}
                        </span>
                        <span
                          className={`text-[11px] px-1.5 py-0.5 rounded ${
                            active
                              ? "bg-white/15 text-white"
                              : "bg-neutral-100 text-neutral-600"
                          }`}
                        >
                          {cnt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Chapters & Granted Lecture Sheets */}
              {visibleChapters.length === 0 ? (
                <div className="rounded-xl bg-white border border-neutral-200 p-8 sm:p-12 text-center space-y-2">
                  <BookOpen className="w-7 h-7 text-neutral-400 mx-auto" />
                  <h2 className="text-base font-bold text-[#111827]">
                    {isBn
                      ? "এই পত্রে এখনো কোনো লেকচার শিট আনলক করা হয়নি"
                      : "No lecture sheets unlocked for this paper yet"}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto leading-[1.7]">
                    {isBn
                      ? "অন্য সাবজেক্ট বা পত্র দেখুন, অথবা নতুন চ্যাপ্টারের লেকচার শিটের এক্সেস পেতে আপনার টিউটর/অ্যাডমিনের সাথে যোগাযোগ করুন।"
                      : "Check another subject/paper tab, or contact your mentor/admin to unlock chapters for your account."}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleChapters.map(({ chapter, materials }) => (
                    <div
                      key={chapter.id}
                      className="rounded-xl bg-white border border-neutral-200 overflow-hidden"
                    >
                      <div className="px-5 py-4 bg-[#F5F5F3] border-b border-neutral-200 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono-code text-[11px] font-semibold text-neutral-500 uppercase">
                            {isBn
                              ? `অধ্যায় ${chapter.chapterNo}`
                              : `Chapter ${chapter.chapterNo}`}
                          </span>
                          <h2 className="text-base font-bold text-[#111827]">
                            {isBn
                              ? chapter.titleBn || chapter.title
                              : chapter.title}
                          </h2>
                        </div>
                        <span className="text-xs font-medium text-neutral-600 bg-white border border-neutral-200 px-2.5 py-1 rounded-md">
                          {materials.length}{" "}
                          {isBn ? "টি লেকচার শিট" : "Lecture Sheet(s)"}
                        </span>
                      </div>

                      <div className="divide-y divide-neutral-200">
                        {materials.map((mat) => (
                          <div
                            key={mat.id}
                            className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAF8] transition-colors"
                          >
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono-code text-[11px] font-semibold px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200 text-neutral-700">
                                  {isBn
                                    ? `লেকচার ${mat.lectureNo}`
                                    : `Lecture ${mat.lectureNo}`}
                                </span>
                                <span className="text-[11px] font-medium text-neutral-500 uppercase">
                                  {mat.materialType === "file"
                                    ? mat.fileMime.includes("pdf")
                                      ? "PDF"
                                      : "Image"
                                    : mat.materialType === "link"
                                    ? "Link"
                                    : "Note"}
                                  {mat.fileSize > 0
                                    ? ` • ${formatBytes(mat.fileSize)}`
                                    : ""}
                                </span>
                              </div>
                              <h3 className="text-sm sm:text-[15px] font-bold text-[#111827]">
                                {mat.title}
                              </h3>
                              {mat.description && (
                                <p className="text-xs sm:text-[13px] text-neutral-600 leading-[1.65]">
                                  {mat.description}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => setViewingMaterial(mat)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111827] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>
                                  {isBn ? "দেখুন" : "Open"}
                                </span>
                              </button>

                              {mat.materialType === "file" && (
                                <a
                                  href={`/api/student/materials/${mat.id}/file?download=1`}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-[#111827] hover:bg-neutral-50 transition-colors"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>{isBn ? "ডাউনলোড" : "Download"}</span>
                                </a>
                              )}

                              {mat.materialType === "link" && mat.externalUrl && (
                                <a
                                  href={mat.externalUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-[#111827] hover:bg-neutral-50 transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>{isBn ? "নতুন ট্যাব" : "New Tab"}</span>
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Inline Material Viewer Modal */}
      {viewingMaterial && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setViewingMaterial(null);
          }}
        >
          <div className="w-full max-w-4xl max-h-[90vh] rounded-xl bg-white border border-neutral-200 flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono-code text-[11px] text-neutral-500 font-semibold">
                  {isBn
                    ? `লেকচার ${viewingMaterial.lectureNo}`
                    : `Lecture ${viewingMaterial.lectureNo}`}
                </span>
                <h3 className="text-base font-bold text-[#111827] truncate">
                  {viewingMaterial.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {viewingMaterial.materialType === "file" && (
                  <a
                    href={`/api/student/materials/${viewingMaterial.id}/file?download=1`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 text-xs font-semibold text-[#111827] hover:bg-neutral-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isBn ? "ডাউনলোড" : "Download"}</span>
                  </a>
                )}
                {viewingMaterial.materialType === "link" &&
                  viewingMaterial.externalUrl && (
                    <a
                      href={viewingMaterial.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 text-xs font-semibold text-[#111827] hover:bg-neutral-50"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{isBn ? "খুলুন" : "Open"}</span>
                    </a>
                  )}
                <button
                  type="button"
                  onClick={() => setViewingMaterial(null)}
                  aria-label="Close viewer"
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111827] hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#FAFAF8] p-4 sm:p-6">
              {viewingMaterial.materialType === "file" && (
                <>
                  {viewingMaterial.fileMime.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/api/student/materials/${viewingMaterial.id}/file`}
                      alt={viewingMaterial.title}
                      className="max-w-full mx-auto rounded-lg border border-neutral-200 bg-white"
                    />
                  ) : (
                    <iframe
                      src={`/api/student/materials/${viewingMaterial.id}/file`}
                      title={viewingMaterial.title}
                      className="w-full h-[70vh] rounded-lg border border-neutral-200 bg-white"
                    />
                  )}
                </>
              )}

              {viewingMaterial.materialType === "link" && (
                <>
                  {toEmbedPreviewUrl(viewingMaterial.externalUrl) ? (
                    <iframe
                      src={toEmbedPreviewUrl(viewingMaterial.externalUrl)!}
                      title={viewingMaterial.title}
                      className="w-full h-[70vh] rounded-lg border border-neutral-200 bg-white"
                    />
                  ) : (
                    <div className="rounded-xl bg-white border border-neutral-200 p-8 text-center space-y-3">
                      <p className="text-sm text-neutral-700">
                        {isBn
                          ? "এই ম্যাটেরিয়ালটি নতুন ট্যাবে ওপেন করে দেখুন:"
                          : "Open this study material in a new tab:"}
                      </p>
                      <a
                        href={viewingMaterial.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-semibold hover:bg-neutral-800"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>{isBn ? "ম্যাটেরিয়াল খুলুন" : "Open Material"}</span>
                      </a>
                    </div>
                  )}
                </>
              )}

              {viewingMaterial.materialType === "note" && (
                <div className="rounded-xl bg-white border border-neutral-200 p-6 sm:p-8 text-sm text-neutral-800 leading-[1.85] whitespace-pre-wrap">
                  {viewingMaterial.noteContent}
                </div>
              )}

              {viewingMaterial.description &&
                viewingMaterial.materialType !== "note" && (
                  <div className="mt-4 rounded-lg bg-white border border-neutral-200 p-4 text-xs sm:text-sm text-neutral-700 leading-[1.7]">
                    {viewingMaterial.description}
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Minimal Footer */}
      <footer className="bg-white text-neutral-600 py-8 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Image
              src="/logo.png"
              alt="বিদ্যাস্কোপ"
              width={636}
              height={488}
              className="h-10 w-auto object-contain self-start"
            />
            <span>{isBn ? settings.footerTaglineBn : settings.footerTagline}</span>
          </div>
          <PhoneLinks
            primary={settings.contactPhone}
            iconClassName="w-3.5 h-3.5 text-neutral-600 shrink-0"
            textClassName="font-semibold text-[#111827]"
          />
        </div>
      </footer>
    </div>
  );
}
