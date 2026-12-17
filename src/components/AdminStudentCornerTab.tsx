"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Check,
  Code2,
  ExternalLink,
  KeyRound,
  Layers,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import type {
  BuiltinLectureModuleMeta,
  CornerChapter,
  CornerSubjectKey,
  CornerSubjectMeta,
  InteractiveSlide,
  LectureMaterial,
  MaterialCategory,
  MaterialType,
  PaperNumber,
  StudentAccount,
} from "@/lib/student-corner-types";

interface CornerOverview {
  subjects: CornerSubjectMeta[];
  builtinModules: BuiltinLectureModuleMeta[];
  chapters: CornerChapter[];
  materials: LectureMaterial[];
  students: StudentAccount[];
  accessMap: Record<string, string[]>;
}

type SubTab = "lectures" | "math_problems" | "students" | "chapters";
type AccessCategoryFilter = "all" | MaterialCategory;

interface SlideDraft {
  id: string;
  title: string;
  subtitle: string;
  concept: string;
  formula: string;
  bulletsText: string;
  callout: string;
  quizQuestion: string;
  quizOptionsText: string;
  quizCorrectIndex: number;
  quizExplanation: string;
}

function emptySlideDraft(n: number): SlideDraft {
  return {
    id: `slide-${Date.now()}-${n}`,
    title: "",
    subtitle: "",
    concept: "",
    formula: "",
    bulletsText: "",
    callout: "",
    quizQuestion: "",
    quizOptionsText: "",
    quizCorrectIndex: 0,
    quizExplanation: "",
  };
}

export default function AdminStudentCornerTab({
  showToast,
}: {
  showToast: (msg: string, type?: "ok" | "err") => void;
}) {
  const [subTab, setSubTab] = useState<SubTab>("lectures");
  const [data, setData] = useState<CornerOverview | null>(null);
  const [loading, setLoading] = useState(true);

  // Shared subject / paper filter
  const [subjectKey, setSubjectKey] = useState<CornerSubjectKey>("physics");
  const [paper, setPaper] = useState<PaperNumber>(1);
  const [selectedChapterId, setSelectedChapterId] = useState<string>("");

  // Dynamic Lecture creator form
  const [lectureNo, setLectureNo] = useState("1");
  const [matTitle, setMatTitle] = useState("");
  const [matDesc, setMatDesc] = useState("");
  const [matType, setMatType] = useState<MaterialType>("nextjs");
  const [componentKey, setComponentKey] = useState("phy-1-ch02-vector-lab");
  const [slideDrafts, setSlideDrafts] = useState<SlideDraft[]>([
    emptySlideDraft(1),
  ]);
  const [customCode, setCustomCode] = useState("");
  const [savingMat, setSavingMat] = useState(false);

  // Chapter creator form
  const [newChNo, setNewChNo] = useState("1");
  const [newChTitle, setNewChTitle] = useState("");
  const [newChTitleBn, setNewChTitleBn] = useState("");
  const [savingChapter, setSavingChapter] = useState(false);

  // Student creator & access manager
  const [stuUsername, setStuUsername] = useState("");
  const [stuPassword, setStuPassword] = useState("");
  const [stuFullName, setStuFullName] = useState("");
  const [stuPhone, setStuPhone] = useState("");
  const [stuBatch, setStuBatch] = useState("HSC 1st Year");
  const [creatingStudent, setCreatingStudent] = useState(false);

  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [draftAccessIds, setDraftAccessIds] = useState<Set<string>>(new Set());
  const [savingAccess, setSavingAccess] = useState(false);
  const [accessFilterSubject, setAccessFilterSubject] =
    useState<CornerSubjectKey>("physics");
  const [accessFilterPaper, setAccessFilterPaper] = useState<PaperNumber>(1);
  const [accessFilterCategory, setAccessFilterCategory] =
    useState<AccessCategoryFilter>("all");

  const [resetPwStudentId, setResetPwStudentId] = useState<string | null>(null);
  const [resetPwValue, setResetPwValue] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/student-corner/overview", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to load");
      const json = (await res.json()) as CornerOverview;
      setData(json);
    } catch {
      showToast("Failed to load Student Corner data", "err");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredChapters = useMemo(() => {
    if (!data) return [];
    return data.chapters.filter(
      (c) => c.subjectKey === subjectKey && c.paper === paper
    );
  }, [data, subjectKey, paper]);

  useEffect(() => {
    if (
      filteredChapters.length > 0 &&
      !filteredChapters.some((c) => c.id === selectedChapterId)
    ) {
      setSelectedChapterId(filteredChapters[0].id);
    }
  }, [filteredChapters, selectedChapterId]);

  const activeCategory: MaterialCategory =
    subTab === "math_problems" ? "math_problem" : "lecture";
  const isMathTab = subTab === "math_problems";

  const lectureMaterialsAll = useMemo(() => {
    if (!data) return [];
    return data.materials.filter((m) => (m.category || "lecture") === "lecture");
  }, [data]);

  const mathProblemMaterialsAll = useMemo(() => {
    if (!data) return [];
    return data.materials.filter((m) => m.category === "math_problem");
  }, [data]);

  const activeCategoryMaterials = isMathTab
    ? mathProblemMaterialsAll
    : lectureMaterialsAll;

  const activeBuiltinModules = useMemo(() => {
    if (!data) return [];
    return data.builtinModules.filter(
      (m) => (m.category || "lecture") === activeCategory
    );
  }, [data, activeCategory]);

  const chapterMaterials = useMemo(() => {
    if (!data || !selectedChapterId) return [];
    return activeCategoryMaterials.filter(
      (m) => m.chapterId === selectedChapterId
    );
  }, [data, selectedChapterId, activeCategoryMaterials]);

  useEffect(() => {
    if (!selectedChapterId) return;
    const maxNo = chapterMaterials.reduce(
      (acc, m) => Math.max(acc, m.lectureNo),
      0
    );
    setLectureNo(String(maxNo + 1));
  }, [selectedChapterId, chapterMaterials]);

  useEffect(() => {
    if (!data) return;
    if (
      data.students.length > 0 &&
      !data.students.some((s) => s.id === selectedStudentId)
    ) {
      setSelectedStudentId(data.students[0].id);
    }
  }, [data, selectedStudentId]);

  useEffect(() => {
    if (!data || !selectedStudentId) {
      setDraftAccessIds(new Set());
      return;
    }
    setDraftAccessIds(new Set(data.accessMap[selectedStudentId] || []));
  }, [data, selectedStudentId]);

  const applyBuiltinPreset = (key: string) => {
    setComponentKey(key);
    const meta = data?.builtinModules.find((m) => m.key === key);
    if (meta) {
      setSubjectKey(meta.subjectKey);
      setPaper(meta.paper);
      setSelectedChapterId(meta.defaultChapterId);
      if (!matTitle.trim()) setMatTitle(meta.title);
      if (!matDesc.trim()) setMatDesc(meta.summary);
    }
  };

  const handleCreateMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChapterId) {
      showToast("Select a chapter first", "err");
      return;
    }
    if (!matTitle.trim()) {
      showToast("Lecture title is required", "err");
      return;
    }

    const payload: Record<string, unknown> = {
      chapterId: selectedChapterId,
      category: activeCategory,
      lectureNo: Number(lectureNo) || 1,
      title: matTitle.trim(),
      description: matDesc.trim(),
      materialType: matType,
      active: true,
    };

    if (matType === "nextjs") {
      if (!componentKey.trim()) {
        showToast("Select or enter a Next.js module key", "err");
        return;
      }
      payload.componentKey = componentKey.trim();
    } else if (matType === "slides") {
      const builtSlides: InteractiveSlide[] = slideDrafts
        .filter((s) => s.title.trim() || s.concept.trim())
        .map((s, idx) => {
          const quizOptions = s.quizOptionsText
            .split("\n")
            .map((o) => o.trim())
            .filter(Boolean);
          return {
            id: s.id || `slide-${idx + 1}`,
            title: s.title.trim() || `Slide ${idx + 1}`,
            subtitle: s.subtitle.trim() || undefined,
            concept: s.concept.trim(),
            formula: s.formula.trim() || undefined,
            bulletPoints: s.bulletsText
              .split("\n")
              .map((b) => b.trim())
              .filter(Boolean),
            callout: s.callout.trim() || undefined,
            quiz:
              s.quizQuestion.trim() && quizOptions.length >= 2
                ? {
                    question: s.quizQuestion.trim(),
                    options: quizOptions,
                    correctIndex: Math.min(
                      Math.max(0, s.quizCorrectIndex),
                      quizOptions.length - 1
                    ),
                    explanation: s.quizExplanation.trim(),
                  }
                : undefined,
          };
        });
      if (builtSlides.length === 0) {
        showToast("Add at least one slide with title or concept", "err");
        return;
      }
      payload.slides = builtSlides;
    } else if (matType === "code") {
      if (!customCode.trim()) {
        showToast("Paste interactive HTML/CSS/JS animation code", "err");
        return;
      }
      payload.customCode = customCode;
    }

    setSavingMat(true);
    try {
      const res = await fetch("/api/admin/student-corner/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Failed to publish dynamic lecture", "err");
        return;
      }
      showToast(
        isMathTab
          ? "Coded mathematical problem set published!"
          : "Dynamic animated lecture published!"
      );
      setMatTitle("");
      setMatDesc("");
      setSlideDrafts([emptySlideDraft(1)]);
      setCustomCode("");
      await loadData();
    } catch {
      showToast("Network error while saving lecture", "err");
    } finally {
      setSavingMat(false);
    }
  };

  const handleDeleteMaterial = async (id: string, title: string) => {
    if (!confirm(`Delete lecture "${title}"? Students will lose access immediately.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/student-corner/materials/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      showToast("Lecture deleted");
      await loadData();
    } catch {
      showToast("Failed to delete lecture", "err");
    }
  };

  const handleCreateChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChTitle.trim()) {
      showToast("Chapter title is required", "err");
      return;
    }
    setSavingChapter(true);
    try {
      const res = await fetch("/api/admin/student-corner/chapters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectKey,
          paper,
          chapterNo: Number(newChNo) || 1,
          title: newChTitle.trim(),
          titleBn: newChTitleBn.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Failed to add chapter", "err");
        return;
      }
      showToast("Chapter added");
      setNewChTitle("");
      setNewChTitleBn("");
      await loadData();
    } catch {
      showToast("Failed to add chapter", "err");
    } finally {
      setSavingChapter(false);
    }
  };

  const handleDeleteChapter = async (ch: CornerChapter) => {
    if (
      !confirm(
        `Delete Chapter ${ch.chapterNo} (${ch.title}) and all its dynamic lectures?`
      )
    ) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/student-corner/chapters/${ch.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      showToast("Chapter deleted");
      await loadData();
    } catch {
      showToast("Failed to delete chapter", "err");
    }
  };

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stuUsername.trim() || !stuPassword || !stuFullName.trim()) {
      showToast("Full name, User ID, and Password are required", "err");
      return;
    }
    setCreatingStudent(true);
    try {
      const res = await fetch("/api/admin/student-corner/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: stuUsername.trim(),
          password: stuPassword,
          fullName: stuFullName.trim(),
          phone: stuPhone.trim(),
          hscBatch: stuBatch.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Failed to create student", "err");
        return;
      }
      showToast(`Student "${json.student.username}" created!`);
      setStuUsername("");
      setStuPassword("");
      setStuFullName("");
      setStuPhone("");
      await loadData();
      setSelectedStudentId(json.student.id);
    } catch {
      showToast("Network error while creating student", "err");
    } finally {
      setCreatingStudent(false);
    }
  };

  const handleToggleStudentActive = async (student: StudentAccount) => {
    try {
      const res = await fetch(
        `/api/admin/student-corner/students/${student.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: !student.active }),
        }
      );
      if (!res.ok) throw new Error();
      showToast(
        student.active ? "Student account suspended" : "Student account activated"
      );
      await loadData();
    } catch {
      showToast("Failed to update student status", "err");
    }
  };

  const handleResetPassword = async (studentId: string) => {
    if (resetPwValue.length < 4) {
      showToast("New password must be at least 4 characters", "err");
      return;
    }
    try {
      const res = await fetch(
        `/api/admin/student-corner/students/${studentId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ newPassword: resetPwValue }),
        }
      );
      if (!res.ok) throw new Error();
      showToast("Student password updated");
      setResetPwStudentId(null);
      setResetPwValue("");
    } catch {
      showToast("Failed to reset password", "err");
    }
  };

  const handleDeleteStudent = async (student: StudentAccount) => {
    if (!confirm(`Delete student "${student.fullName}" (${student.username})?`)) {
      return;
    }
    try {
      const res = await fetch(
        `/api/admin/student-corner/students/${student.id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error();
      showToast("Student deleted");
      await loadData();
    } catch {
      showToast("Failed to delete student", "err");
    }
  };

  const toggleAccessId = (matId: string) => {
    setDraftAccessIds((prev) => {
      const next = new Set(prev);
      if (next.has(matId)) next.delete(matId);
      else next.add(matId);
      return next;
    });
  };

  const toggleChapterAll = (mats: LectureMaterial[], grantAll: boolean) => {
    setDraftAccessIds((prev) => {
      const next = new Set(prev);
      for (const m of mats) {
        if (grantAll) next.add(m.id);
        else next.delete(m.id);
      }
      return next;
    });
  };

  const handleSaveAccess = async () => {
    if (!selectedStudentId) return;
    setSavingAccess(true);
    try {
      const res = await fetch("/api/admin/student-corner/access", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: selectedStudentId,
          materialIds: Array.from(draftAccessIds),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Failed to save access", "err");
        return;
      }
      showToast(`Saved access (${json.materialIds.length} lectures granted)`);
      await loadData();
    } catch {
      showToast("Failed to save student access", "err");
    } finally {
      setSavingAccess(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#0B162C]/60 border border-[#0B162C]/10">
        Loading Student Corner manager...
      </div>
    );
  }

  if (!data) return null;

  const selectedStudent =
    data.students.find((s) => s.id === selectedStudentId) || null;

  const accessChapters = data.chapters.filter(
    (c) => c.subjectKey === accessFilterSubject && c.paper === accessFilterPaper
  );

  return (
    <div className="space-y-6">
      {/* Top Summary & Sub-Tab Switcher */}
      <div className="bg-white rounded-2xl border border-[#0B162C]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B162C]">
            Dynamic Next.js Student Corner
          </h2>
          <p className="text-xs text-[#0B162C]/60 mt-0.5">
            Create interactive animated lecture sheets &amp; coded mathematical problem
            sets (no static PDFs), manage student logins, and grant exact per-item access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/student-corner"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#0B162C]/15 text-xs font-bold text-[#0B162C] hover:bg-[#0B162C]/5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Portal</span>
          </Link>
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#0B162C]/15 text-xs font-bold text-[#0B162C] hover:bg-[#0B162C]/5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            key: "lectures" as SubTab,
            label: `Lecture Sheets (${lectureMaterialsAll.length})`,
            icon: Sparkles,
          },
          {
            key: "math_problems" as SubTab,
            label: `Mathematical Problems (${mathProblemMaterialsAll.length})`,
            icon: Calculator,
          },
          {
            key: "students" as SubTab,
            label: `Students & Access (${data.students.length})`,
            icon: Users,
          },
          {
            key: "chapters" as SubTab,
            label: `Chapters (${data.chapters.length})`,
            icon: BookOpen,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setSubTab(t.key);
                if (t.key === "math_problems") {
                  const hasMathBuiltin = data.builtinModules.some(
                    (m) => m.category === "math_problem"
                  );
                  if (!hasMathBuiltin && matType === "nextjs") {
                    setMatType("code");
                  }
                } else if (t.key === "lectures" && matType === "code" && !customCode.trim()) {
                  setMatType("nextjs");
                }
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                active
                  ? "bg-[#0B162C] text-white border-[#0B162C]"
                  : "bg-white text-[#0B162C]/70 border-[#0B162C]/15 hover:bg-[#0B162C]/5"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== SUB-TAB 1 & 2: LECTURE SHEETS / MATHEMATICAL PROBLEMS ==================== */}
      {(subTab === "lectures" || subTab === "math_problems") && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Dynamic Material Creator */}
          <form
            onSubmit={handleCreateMaterial}
            className="lg:col-span-6 bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-4"
          >
            <h3 className="text-sm font-extrabold text-[#0B162C] flex items-center gap-2">
              {isMathTab ? (
                <>
                  <Calculator className="w-4 h-4" />
                  <span>Create Coded Mathematical Problem Set</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Create Dynamic Animated Lecture</span>
                </>
              )}
            </h3>

            {/* Subject selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {data.subjects.map((sub) => (
                <button
                  key={sub.key}
                  type="button"
                  onClick={() => setSubjectKey(sub.key)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    subjectKey === sub.key
                      ? "bg-[#0B162C] text-white border-[#0B162C]"
                      : "bg-[#F8FAFC] text-[#0B162C]/75 border-[#0B162C]/10 hover:bg-[#0B162C]/5"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            {/* Paper selector */}
            <div className="grid grid-cols-2 gap-2">
              {([1, 2] as PaperNumber[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPaper(p)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    paper === p
                      ? "bg-[#0B162C] text-white border-[#0B162C]"
                      : "bg-[#F8FAFC] text-[#0B162C]/75 border-[#0B162C]/10"
                  }`}
                >
                  {p === 1 ? "1st Paper (১ম পত্র)" : "2nd Paper (২য় পত্র)"}
                </button>
              ))}
            </div>

            {/* Chapter & Lecture No */}
            <div className="grid sm:grid-cols-4 gap-3">
              <div className="sm:col-span-3 space-y-1">
                <label className="block text-xs font-bold text-[#0B162C]/70">
                  Chapter
                </label>
                <select
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2.5 text-xs font-semibold text-[#0B162C]"
                >
                  {filteredChapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch {c.chapterNo}: {c.titleBn || c.title} ({c.title})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#0B162C]/70">
                  {isMathTab ? "Set #" : "Lecture #"}
                </label>
                <input
                  type="number"
                  min={1}
                  value={lectureNo}
                  onChange={(e) => setLectureNo(e.target.value)}
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2.5 text-xs font-bold text-[#0B162C]"
                />
              </div>
            </div>

            {/* Dynamic Lecture Engine Type */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0B162C]/70">
                {isMathTab
                  ? "Coded Mathematical Problem Format (No Static PDF)"
                  : "Dynamic Lecture Format (No PDF)"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    key: "nextjs" as MaterialType,
                    label: "Next.js Lab",
                    icon: Sparkles,
                  },
                  {
                    key: "slides" as MaterialType,
                    label: "Animated Slides",
                    icon: Layers,
                  },
                  {
                    key: "code" as MaterialType,
                    label: "Interactive Code",
                    icon: Code2,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setMatType(opt.key)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        matType === opt.key
                          ? "bg-[#0B162C] text-white border-[#0B162C]"
                          : "bg-[#F8FAFC] text-[#0B162C]/70 border-[#0B162C]/15"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title & Summary */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#0B162C]/70">
                  {isMathTab ? "Problem Set Title *" : "Lecture Title *"}
                </label>
                <input
                  type="text"
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder={
                    isMathTab
                      ? "e.g., Problem Set 1: Straight Line Board & Admission Math"
                      : "e.g., Lecture 1: Vector Addition & Parallelogram Law"
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2.5 text-xs text-[#0B162C]"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#0B162C]/70">
                  Short Description (optional)
                </label>
                <input
                  type="text"
                  value={matDesc}
                  onChange={(e) => setMatDesc(e.target.value)}
                  placeholder={
                    isMathTab
                      ? "Types of mathematical problems & formulas covered..."
                      : "Key animated concepts covered in this lecture..."
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2.5 text-xs text-[#0B162C]"
                />
              </div>
            </div>

            {/* Mode-Specific Editor */}
            {matType === "nextjs" && (
              <div className="space-y-2.5 rounded-xl bg-[#F8FAFC] border border-[#0B162C]/10 p-3.5">
                <label className="block text-xs font-bold text-[#0B162C]">
                  {isMathTab
                    ? "Built-in Next.js Coded Math Problem Module"
                    : "Built-in Next.js Animated Module"}
                </label>
                <select
                  value={
                    activeBuiltinModules.some((m) => m.key === componentKey)
                      ? componentKey
                      : ""
                  }
                  onChange={(e) => {
                    if (e.target.value) applyBuiltinPreset(e.target.value);
                  }}
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold text-[#0B162C]"
                >
                  <option value="">
                    {activeBuiltinModules.length > 0
                      ? "-- Select registered Next.js module --"
                      : "-- No built-in math modules registered yet (use Interactive Code or register in registry.ts) --"}
                  </option>
                  {activeBuiltinModules.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.key} — {m.title}
                    </option>
                  ))}
                </select>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-[#0B162C]/65">
                    Or enter custom React registry key
                  </label>
                  <input
                    type="text"
                    value={componentKey}
                    onChange={(e) => setComponentKey(e.target.value)}
                    placeholder="e.g., phy-1-ch02-vector-lab"
                    className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-mono-code text-[#0B162C]"
                  />
                </div>
              </div>
            )}

            {matType === "slides" && (
              <div className="space-y-3 rounded-xl bg-[#F8FAFC] border border-[#0B162C]/10 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0B162C]">
                    Animated Slide Deck ({slideDrafts.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideDrafts((prev) => [
                        ...prev,
                        emptySlideDraft(prev.length + 1),
                      ])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B162C] text-white text-[11px] font-bold cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Slide</span>
                  </button>
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {slideDrafts.map((s, sIdx) => (
                    <div
                      key={s.id}
                      className="rounded-xl bg-white border border-[#0B162C]/10 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#0B162C]">
                          Slide #{sIdx + 1}
                        </span>
                        {slideDrafts.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setSlideDrafts((prev) =>
                                prev.filter((_, i) => i !== sIdx)
                              )
                            }
                            className="text-[11px] text-red-600 font-semibold hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={s.title}
                        onChange={(e) => {
                          const v = e.target.value;
                          setSlideDrafts((prev) =>
                            prev.map((item, i) =>
                              i === sIdx ? { ...item, title: v } : item
                            )
                          );
                        }}
                        placeholder="Slide Heading *"
                        className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                      />
                      <textarea
                        rows={2}
                        value={s.concept}
                        onChange={(e) => {
                          const v = e.target.value;
                          setSlideDrafts((prev) =>
                            prev.map((item, i) =>
                              i === sIdx ? { ...item, concept: v } : item
                            )
                          );
                        }}
                        placeholder="Main explanation / concept..."
                        className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={s.formula}
                        onChange={(e) => {
                          const v = e.target.value;
                          setSlideDrafts((prev) =>
                            prev.map((item, i) =>
                              i === sIdx ? { ...item, formula: v } : item
                            )
                          );
                        }}
                        placeholder="Formula highlight (optional, e.g., F = ma)"
                        className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs font-mono-code"
                      />
                      <textarea
                        rows={2}
                        value={s.bulletsText}
                        onChange={(e) => {
                          const v = e.target.value;
                          setSlideDrafts((prev) =>
                            prev.map((item, i) =>
                              i === sIdx ? { ...item, bulletsText: v } : item
                            )
                          );
                        }}
                        placeholder="Step-by-step animated reveal points (one per line)"
                        className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={s.quizQuestion}
                        onChange={(e) => {
                          const v = e.target.value;
                          setSlideDrafts((prev) =>
                            prev.map((item, i) =>
                              i === sIdx ? { ...item, quizQuestion: v } : item
                            )
                          );
                        }}
                        placeholder="Optional MCQ question for this slide"
                        className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                      />
                      {s.quizQuestion.trim() && (
                        <div className="space-y-1.5 pl-2 border-l-2 border-[#0B162C]/15">
                          <textarea
                            rows={2}
                            value={s.quizOptionsText}
                            onChange={(e) => {
                              const v = e.target.value;
                              setSlideDrafts((prev) =>
                                prev.map((item, i) =>
                                  i === sIdx
                                    ? { ...item, quizOptionsText: v }
                                    : item
                                )
                              );
                            }}
                            placeholder="MCQ options (one per line, minimum 2)"
                            className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="number"
                              min={0}
                              value={s.quizCorrectIndex}
                              onChange={(e) => {
                                const v = Number(e.target.value) || 0;
                                setSlideDrafts((prev) =>
                                  prev.map((item, i) =>
                                    i === sIdx
                                      ? { ...item, quizCorrectIndex: v }
                                      : item
                                  )
                                );
                              }}
                              placeholder="Correct index (0 = 1st)"
                              className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                            />
                            <input
                              type="text"
                              value={s.quizExplanation}
                              onChange={(e) => {
                                const v = e.target.value;
                                setSlideDrafts((prev) =>
                                  prev.map((item, i) =>
                                    i === sIdx
                                      ? { ...item, quizExplanation: v }
                                      : item
                                  )
                                );
                              }}
                              placeholder="Answer explanation"
                              className="w-full rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {matType === "code" && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0B162C]/70">
                  Interactive HTML / CSS / JS / SVG / Canvas Animation Code *
                </label>
                <textarea
                  rows={8}
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  placeholder="Paste interactive animated HTML/CSS/JS simulation code here..."
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2.5 text-xs font-mono-code text-[#0B162C]"
                />
                <p className="text-[11px] text-[#0B162C]/55">
                  Runs smoothly inside a sandboxed interactive full-screen canvas on{" "}
                  <code>/student-corner/lecture/[id]</code>.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={savingMat}
              className="w-full py-2.5 rounded-xl bg-[#0B162C] text-white text-xs sm:text-sm font-bold hover:bg-[#13264A] disabled:opacity-50 cursor-pointer"
            >
              {savingMat
                ? "Publishing..."
                : isMathTab
                ? "Publish Mathematical Problem Set"
                : "Publish Dynamic Lecture"}
            </button>
          </form>

          {/* Right: Existing Materials in Selected Chapter + All Published List */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#0B162C]">
                  {isMathTab
                    ? `Mathematical Problems in Selected Chapter (${chapterMaterials.length})`
                    : `Lectures in Selected Chapter (${chapterMaterials.length})`}
                </h3>
              </div>

              {chapterMaterials.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#0B162C]/15 p-8 text-center text-xs text-[#0B162C]/55">
                  {isMathTab
                    ? "No coded mathematical problem sets in this chapter yet. Publish one from the left panel!"
                    : "No dynamic lectures in this chapter yet. Create one from the left panel!"}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {chapterMaterials.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl border border-[#0B162C]/10 p-3.5 flex items-start justify-between gap-3 hover:bg-[#F8FAFC]"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#0B162C] text-white text-[11px] font-bold">
                            {isMathTab
                              ? `Problem Set ${m.lectureNo}`
                              : `Lecture ${m.lectureNo}`}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#0B162C]/10 text-[#0B162C] text-[10px] font-bold uppercase">
                            {m.materialType === "nextjs"
                              ? `Next.js Lab (${m.componentKey})`
                              : m.materialType === "slides"
                              ? `Animated Slides (${m.slides.length})`
                              : "Interactive Code"}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-[#0B162C] truncate">
                          {m.title}
                        </div>
                        {m.description && (
                          <div className="text-xs text-[#0B162C]/65 line-clamp-2">
                            {m.description}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <Link
                          href={`/student-corner/lecture/${m.id}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0B162C] text-white text-[11px] font-bold hover:bg-[#13264A]"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Live Preview</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDeleteMaterial(m.id, m.title)}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                          title={isMathTab ? "Delete Problem Set" : "Delete Lecture"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* All Published List for Active Category */}
            <div className="bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B162C]/60">
                {isMathTab
                  ? `All Published Mathematical Problems (${activeCategoryMaterials.length})`
                  : `All Published Lecture Sheets (${activeCategoryMaterials.length})`}
              </div>
              {activeCategoryMaterials.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#0B162C]/15 p-6 text-center text-xs text-[#0B162C]/55">
                  {isMathTab
                    ? "No mathematical problem sets published yet."
                    : "No lecture sheets published yet."}
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {activeCategoryMaterials.map((m) => {
                    const ch = data.chapters.find((c) => c.id === m.chapterId);
                    return (
                      <div
                        key={m.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#0B162C]/10 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-[#0B162C] truncate">
                            {isMathTab ? `MP${m.lectureNo}` : `L${m.lectureNo}`}:{" "}
                            {m.title}
                          </div>
                          <div className="text-[11px] text-[#0B162C]/55 truncate">
                            {ch
                              ? `${ch.subjectKey.toUpperCase()} P${ch.paper} Ch${ch.chapterNo} (${ch.title})`
                              : m.chapterId}
                          </div>
                        </div>
                        <Link
                          href={`/student-corner/lecture/${m.id}`}
                          target="_blank"
                          className="px-2.5 py-1 rounded-lg border border-[#0B162C]/15 text-[11px] font-bold text-[#0B162C] hover:bg-[#0B162C]/5 shrink-0"
                        >
                          Preview
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 2: STUDENTS & ACCESS ==================== */}
      {subTab === "students" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Create Student + Student List */}
          <div className="lg:col-span-5 space-y-5">
            <form
              onSubmit={handleCreateStudent}
              className="bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-3"
            >
              <h3 className="text-sm font-extrabold text-[#0B162C] flex items-center gap-2">
                <UserPlus className="w-4 h-4" />
                <span>Create Student Login Account</span>
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={stuFullName}
                  onChange={(e) => setStuFullName(e.target.value)}
                  placeholder="Student Full Name *"
                  className="rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                  required
                />
                <input
                  type="text"
                  value={stuBatch}
                  onChange={(e) => setStuBatch(e.target.value)}
                  placeholder="Batch (e.g., HSC 2026)"
                  className="rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={stuUsername}
                  onChange={(e) => setStuUsername(e.target.value)}
                  placeholder="User ID * (e.g., rahim01)"
                  className="rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs font-mono-code"
                  required
                />
                <input
                  type="text"
                  value={stuPassword}
                  onChange={(e) => setStuPassword(e.target.value)}
                  placeholder="Password * (min 4 chars)"
                  className="rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs font-mono-code"
                  required
                />
              </div>
              <input
                type="text"
                value={stuPhone}
                onChange={(e) => setStuPhone(e.target.value)}
                placeholder="Phone (optional)"
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={creatingStudent}
                className="w-full py-2.5 rounded-xl bg-[#0B162C] text-white text-xs font-bold hover:bg-[#13264A] disabled:opacity-50 cursor-pointer"
              >
                {creatingStudent ? "Creating..." : "Create Student Account"}
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-[#0B162C]">
                Registered Students ({data.students.length})
              </h3>
              {data.students.length === 0 ? (
                <div className="text-xs text-[#0B162C]/55 py-6 text-center">
                  No student accounts yet. Create one above.
                </div>
              ) : (
                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {data.students.map((st) => {
                    const selected = st.id === selectedStudentId;
                    const grantedCount = (data.accessMap[st.id] || []).length;
                    return (
                      <div
                        key={st.id}
                        className={`rounded-xl border p-3 space-y-2 transition-colors ${
                          selected
                            ? "border-[#0B162C] bg-[#0B162C]/[0.03]"
                            : "border-[#0B162C]/10 hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <div
                          onClick={() => setSelectedStudentId(st.id)}
                          className="cursor-pointer flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold text-[#0B162C] flex items-center gap-2">
                              <span className="truncate">{st.fullName}</span>
                              {!st.active && (
                                <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px]">
                                  Suspended
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono-code text-[#0B162C]/65">
                              ID: {st.username} • {st.hscBatch}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-[#0B162C]/10 text-[#0B162C] text-[10px] font-bold shrink-0">
                            {grantedCount} items
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#0B162C]/10">
                          <button
                            type="button"
                            onClick={() => setSelectedStudentId(st.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#0B162C] text-white text-[11px] font-bold cursor-pointer"
                          >
                            Manage Access
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleStudentActive(st)}
                            className="px-2.5 py-1 rounded-lg border border-[#0B162C]/15 text-[11px] font-semibold text-[#0B162C] cursor-pointer"
                          >
                            {st.active ? "Suspend" : "Activate"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResetPwStudentId(
                                resetPwStudentId === st.id ? null : st.id
                              );
                              setResetPwValue("");
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#0B162C]/15 text-[11px] font-semibold text-[#0B162C] cursor-pointer"
                          >
                            <KeyRound className="w-3 h-3" />
                            <span>Reset PW</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(st)}
                            className="ml-auto p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                            title="Delete Student"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {resetPwStudentId === st.id && (
                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={resetPwValue}
                              onChange={(e) => setResetPwValue(e.target.value)}
                              placeholder="New password (min 4 chars)"
                              className="flex-1 rounded-lg border border-[#0B162C]/20 px-2.5 py-1.5 text-xs font-mono-code"
                            />
                            <button
                              type="button"
                              onClick={() => handleResetPassword(st.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#0B162C] text-white text-xs font-bold cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Per-Chapter Per-Lecture Access Assignment */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-4">
            {!selectedStudent ? (
              <div className="py-12 text-center text-xs text-[#0B162C]/55">
                Create or select a student on the left to assign dynamic lectures.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0B162C]/10">
                  <div>
                    <div className="text-xs font-bold text-[#0B162C]/60 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#0B162C]" />
                      <span>Lecture Access Permission</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B162C]">
                      {selectedStudent.fullName}{" "}
                      <span className="font-mono-code text-xs font-semibold text-[#0B162C]/60">
                        (@{selectedStudent.username})
                      </span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    disabled={savingAccess}
                    onClick={handleSaveAccess}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B162C] text-white text-xs font-bold hover:bg-[#13264A] disabled:opacity-50 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>
                      {savingAccess
                        ? "Saving..."
                        : `Save Access (${draftAccessIds.size} selected)`}
                    </span>
                  </button>
                </div>

                {/* Section Category Filter (All / Lecture Sheets / Mathematical Problems) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: "all", label: "All Content" },
                      { key: "lecture", label: "Lecture Sheets" },
                      { key: "math_problem", label: "Mathematical Problems" },
                    ] as { key: AccessCategoryFilter; label: string }[]
                  ).map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setAccessFilterCategory(cat.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        accessFilterCategory === cat.key
                          ? "bg-[#0B162C] text-white border-[#0B162C]"
                          : "bg-white text-[#0B162C]/70 border-[#0B162C]/15 hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Subject + Paper Filter */}
                <div className="flex flex-wrap gap-2">
                  {data.subjects.map((sub) => (
                    <button
                      key={sub.key}
                      type="button"
                      onClick={() => setAccessFilterSubject(sub.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        accessFilterSubject === sub.key
                          ? "bg-[#0B162C] text-white border-[#0B162C]"
                          : "bg-[#F8FAFC] text-[#0B162C]/75 border-[#0B162C]/15"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                  <div className="flex gap-1 ml-auto">
                    {([1, 2] as PaperNumber[]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setAccessFilterPaper(p)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                          accessFilterPaper === p
                            ? "bg-[#0B162C] text-white border-[#0B162C]"
                            : "bg-white text-[#0B162C]/70 border-[#0B162C]/15"
                        }`}
                      >
                        {p === 1 ? "1st Paper" : "2nd Paper"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chapters & Lectures/Problems Checkboxes */}
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {accessChapters.map((ch) => {
                    const chMats = data.materials.filter(
                      (m) =>
                        m.chapterId === ch.id &&
                        (accessFilterCategory === "all" ||
                          (m.category || "lecture") === accessFilterCategory)
                    );
                    if (chMats.length === 0) return null;
                    const grantedInCh = chMats.filter((m) =>
                      draftAccessIds.has(m.id)
                    ).length;

                    return (
                      <div
                        key={ch.id}
                        className="rounded-xl border border-[#0B162C]/15 p-3.5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-extrabold text-[#0B162C]">
                            Ch {ch.chapterNo}: {ch.titleBn || ch.title}{" "}
                            <span className="font-normal text-[#0B162C]/55">
                              ({grantedInCh}/{chMats.length})
                            </span>
                          </div>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleChapterAll(chMats, true)}
                              className="px-2 py-1 rounded bg-[#0B162C]/10 text-[#0B162C] text-[11px] font-bold cursor-pointer"
                            >
                              Select All
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleChapterAll(chMats, false)}
                              className="px-2 py-1 rounded border border-[#0B162C]/15 text-[#0B162C]/70 text-[11px] font-semibold cursor-pointer"
                            >
                              Clear
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          {chMats.map((m) => {
                            const checked = draftAccessIds.has(m.id);
                            const isMathMat = m.category === "math_problem";
                            return (
                              <label
                                key={m.id}
                                className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                                  checked
                                    ? "bg-[#0B162C]/[0.04] border-[#0B162C]/40"
                                    : "bg-white border-[#0B162C]/10 hover:bg-[#F8FAFC]"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleAccessId(m.id)}
                                  className="w-4 h-4 accent-[#0B162C] cursor-pointer"
                                />
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                    isMathMat
                                      ? "bg-white text-[#0B162C] border border-[#0B162C]"
                                      : "bg-[#0B162C] text-white"
                                  }`}
                                >
                                  {isMathMat
                                    ? `Math P${m.lectureNo}`
                                    : `L${m.lectureNo}`}
                                </span>
                                <span className="font-semibold text-[#0B162C] truncate flex-1">
                                  {m.title}
                                </span>
                                {checked && (
                                  <Check className="w-4 h-4 text-[#0B162C] shrink-0" />
                                )}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {accessChapters.every(
                    (ch) =>
                      data.materials.filter(
                        (m) =>
                          m.chapterId === ch.id &&
                          (accessFilterCategory === "all" ||
                            (m.category || "lecture") === accessFilterCategory)
                      ).length === 0
                  ) && (
                    <div className="rounded-xl border border-dashed border-[#0B162C]/15 p-8 text-center text-xs text-[#0B162C]/55">
                      No content published for this filter yet. Switch to the{" "}
                      <strong>Lecture Sheets</strong> or{" "}
                      <strong>Mathematical Problems</strong> tab first.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 3: CHAPTERS ==================== */}
      {subTab === "chapters" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleCreateChapter}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-3"
          >
            <h3 className="text-sm font-extrabold text-[#0B162C] flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Add Custom Chapter</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {data.subjects.map((sub) => (
                <button
                  key={sub.key}
                  type="button"
                  onClick={() => setSubjectKey(sub.key)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    subjectKey === sub.key
                      ? "bg-[#0B162C] text-white border-[#0B162C]"
                      : "bg-[#F8FAFC] text-[#0B162C]/75 border-[#0B162C]/10"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {([1, 2] as PaperNumber[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPaper(p)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    paper === p
                      ? "bg-[#0B162C] text-white border-[#0B162C]"
                      : "bg-[#F8FAFC] text-[#0B162C]/75 border-[#0B162C]/10"
                  }`}
                >
                  {p === 1 ? "1st Paper" : "2nd Paper"}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={1}
              value={newChNo}
              onChange={(e) => setNewChNo(e.target.value)}
              placeholder="Chapter Number"
              className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={newChTitle}
              onChange={(e) => setNewChTitle(e.target.value)}
              placeholder="Chapter Title (English) *"
              className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              required
            />
            <input
              type="text"
              value={newChTitleBn}
              onChange={(e) => setNewChTitleBn(e.target.value)}
              placeholder="অধ্যায়ের নাম (বাংলা)"
              className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={savingChapter}
              className="w-full py-2.5 rounded-xl bg-[#0B162C] text-white text-xs font-bold cursor-pointer"
            >
              {savingChapter ? "Adding..." : "Add Chapter"}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#0B162C]/10 p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0B162C]">
              Chapters in {subjectKey.toUpperCase()} — Paper {paper} (
              {filteredChapters.length})
            </h3>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredChapters.map((c) => {
                const lecCount = lectureMaterialsAll.filter(
                  (m) => m.chapterId === c.id
                ).length;
                const mathCount = mathProblemMaterialsAll.filter(
                  (m) => m.chapterId === c.id
                ).length;
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#0B162C]/10 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0B162C]">
                        Ch {c.chapterNo}: {c.titleBn || c.title}
                      </div>
                      <div className="text-[11px] text-[#0B162C]/60">
                        {c.title} • {lecCount} lecture(s) • {mathCount} math problem set(s)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteChapter(c)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete Chapter"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
