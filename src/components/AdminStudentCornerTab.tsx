"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ExternalLink,
  FileText,
  KeyRound,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import type {
  CornerChapter,
  CornerSubjectKey,
  CornerSubjectMeta,
  LectureMaterial,
  MaterialType,
  PaperNumber,
  StudentAccount,
} from "@/lib/student-corner-types";

interface CornerOverview {
  subjects: CornerSubjectMeta[];
  chapters: CornerChapter[];
  materials: LectureMaterial[];
  students: StudentAccount[];
  accessMap: Record<string, string[]>;
}

type SubTab = "materials" | "students" | "chapters";

function formatFileSize(bytes: number): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AdminStudentCornerTab({
  showToast,
}: {
  showToast: (msg: string) => void;
}) {
  const [data, setData] = useState<CornerOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [subTab, setSubTab] = useState<SubTab>("materials");

  // Shared subject/paper selection for materials & chapters
  const [selSubject, setSelSubject] = useState<CornerSubjectKey>("physics");
  const [selPaper, setSelPaper] = useState<PaperNumber>(1);
  const [selChapterId, setSelChapterId] = useState<string>("");

  // Upload / Create Material form state
  const [lectureNo, setLectureNo] = useState(1);
  const [matTitle, setMatTitle] = useState("");
  const [matDesc, setMatDesc] = useState("");
  const [matType, setMatType] = useState<MaterialType>("file");
  const [matUrl, setMatUrl] = useState("");
  const [matNote, setMatNote] = useState("");
  const [matFile, setMatFile] = useState<File | null>(null);
  const [matSaving, setMatSaving] = useState(false);
  const [matError, setMatError] = useState("");

  // Create Chapter form state
  const [newChNo, setNewChNo] = useState(1);
  const [newChTitle, setNewChTitle] = useState("");
  const [newChTitleBn, setNewChTitleBn] = useState("");
  const [chSaving, setChSaving] = useState(false);

  // Create Student form state
  const [stuName, setStuName] = useState("");
  const [stuUsername, setStuUsername] = useState("");
  const [stuPassword, setStuPassword] = useState("");
  const [stuPhone, setStuPhone] = useState("");
  const [stuBatch, setStuBatch] = useState("HSC 1st Year");
  const [stuSaving, setStuSaving] = useState(false);
  const [stuError, setStuError] = useState("");

  // Selected student for Access Control
  const [activeStudentId, setActiveStudentId] = useState<string>("");
  const [draftAccessIds, setDraftAccessIds] = useState<Set<string>>(new Set());
  const [accessSubject, setAccessSubject] =
    useState<CornerSubjectKey>("physics");
  const [accessPaper, setAccessPaper] = useState<PaperNumber>(1);
  const [accessChapterId, setAccessChapterId] = useState<string>("");
  const [accessSaving, setAccessSaving] = useState(false);

  // Reset student password modal/inline
  const [resetStudentId, setResetStudentId] = useState<string | null>(null);
  const [resetPasswordVal, setResetPasswordVal] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/student-corner/overview", {
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as CornerOverview;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredChapters = useMemo(() => {
    if (!data) return [];
    return data.chapters.filter(
      (c) => c.subjectKey === selSubject && c.paper === selPaper
    );
  }, [data, selSubject, selPaper]);

  useEffect(() => {
    if (
      filteredChapters.length > 0 &&
      !filteredChapters.some((c) => c.id === selChapterId)
    ) {
      setSelChapterId(filteredChapters[0].id);
    }
  }, [filteredChapters, selChapterId]);

  const chapterMaterials = useMemo(() => {
    if (!data || !selChapterId) return [];
    return data.materials
      .filter((m) => m.chapterId === selChapterId)
      .sort((a, b) => a.lectureNo - b.lectureNo);
  }, [data, selChapterId]);

  // Auto-suggest next lecture number when switching chapter
  useEffect(() => {
    const maxNo = chapterMaterials.reduce(
      (max, m) => Math.max(max, m.lectureNo),
      0
    );
    setLectureNo(maxNo + 1);
  }, [chapterMaterials]);

  // Access management helpers
  const accessChapters = useMemo(() => {
    if (!data) return [];
    return data.chapters.filter(
      (c) => c.subjectKey === accessSubject && c.paper === accessPaper
    );
  }, [data, accessSubject, accessPaper]);

  useEffect(() => {
    if (
      accessChapters.length > 0 &&
      !accessChapters.some((c) => c.id === accessChapterId)
    ) {
      setAccessChapterId(accessChapters[0].id);
    }
  }, [accessChapters, accessChapterId]);

  const accessChapterMaterials = useMemo(() => {
    if (!data || !accessChapterId) return [];
    return data.materials
      .filter((m) => m.chapterId === accessChapterId)
      .sort((a, b) => a.lectureNo - b.lectureNo);
  }, [data, accessChapterId]);

  function selectStudentForAccess(studentId: string) {
    setActiveStudentId(studentId);
    const currentIds = data?.accessMap[studentId] || [];
    setDraftAccessIds(new Set(currentIds));
  }

  function toggleMaterialAccess(materialId: string) {
    setDraftAccessIds((prev) => {
      const next = new Set(prev);
      if (next.has(materialId)) next.delete(materialId);
      else next.add(materialId);
      return next;
    });
  }

  function grantAllInAccessChapter() {
    setDraftAccessIds((prev) => {
      const next = new Set(prev);
      for (const m of accessChapterMaterials) next.add(m.id);
      return next;
    });
  }

  function revokeAllInAccessChapter() {
    setDraftAccessIds((prev) => {
      const next = new Set(prev);
      for (const m of accessChapterMaterials) next.delete(m.id);
      return next;
    });
  }

  async function handleSaveAccess() {
    if (!activeStudentId) return;
    setAccessSaving(true);
    try {
      const res = await fetch("/api/admin/student-corner/access", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: activeStudentId,
          materialIds: Array.from(draftAccessIds),
        }),
      });
      if (res.ok) {
        showToast("Student lecture access updated!");
        await loadData();
      }
    } finally {
      setAccessSaving(false);
    }
  }

  async function handleUploadMaterial(e: React.FormEvent) {
    e.preventDefault();
    setMatError("");
    if (!selChapterId) {
      setMatError("Please select a chapter first.");
      return;
    }
    setMatSaving(true);
    try {
      let res: Response;
      if (matType === "file") {
        if (!matFile) {
          setMatError("Please select a PDF or image file (max 4 MB).");
          setMatSaving(false);
          return;
        }
        const fd = new FormData();
        fd.append("chapterId", selChapterId);
        fd.append("lectureNo", String(lectureNo));
        fd.append("title", matTitle);
        fd.append("description", matDesc);
        fd.append("materialType", "file");
        fd.append("file", matFile);
        res = await fetch("/api/admin/student-corner/materials", {
          method: "POST",
          body: fd,
        });
      } else {
        res = await fetch("/api/admin/student-corner/materials", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chapterId: selChapterId,
            lectureNo,
            title: matTitle,
            description: matDesc,
            materialType: matType,
            externalUrl: matUrl,
            noteContent: matNote,
          }),
        });
      }
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMatError(json.error || "Failed to upload lecture sheet.");
      } else {
        setMatTitle("");
        setMatDesc("");
        setMatUrl("");
        setMatNote("");
        setMatFile(null);
        showToast("Lecture sheet uploaded!");
        await loadData();
      }
    } catch {
      setMatError("Network error while uploading.");
    } finally {
      setMatSaving(false);
    }
  }

  async function handleDeleteMaterial(id: string) {
    if (!confirm("Delete this lecture sheet permanently?")) return;
    const res = await fetch(`/api/admin/student-corner/materials/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Lecture sheet deleted.");
      await loadData();
    }
  }

  async function handleCreateChapter(e: React.FormEvent) {
    e.preventDefault();
    if (!newChTitle.trim() && !newChTitleBn.trim()) return;
    setChSaving(true);
    try {
      const res = await fetch("/api/admin/student-corner/chapters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectKey: selSubject,
          paper: selPaper,
          chapterNo: newChNo,
          title: newChTitle.trim() || newChTitleBn.trim(),
          titleBn: newChTitleBn.trim() || newChTitle.trim(),
        }),
      });
      if (res.ok) {
        setNewChTitle("");
        setNewChTitleBn("");
        setNewChNo((n) => n + 1);
        showToast("Chapter added!");
        await loadData();
      }
    } finally {
      setChSaving(false);
    }
  }

  async function handleDeleteChapter(id: string) {
    if (
      !confirm("Delete this chapter and all lecture sheets inside it?")
    )
      return;
    const res = await fetch(`/api/admin/student-corner/chapters/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Chapter deleted.");
      await loadData();
    }
  }

  async function handleCreateStudent(e: React.FormEvent) {
    e.preventDefault();
    setStuError("");
    setStuSaving(true);
    try {
      const res = await fetch("/api/admin/student-corner/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: stuName,
          username: stuUsername,
          password: stuPassword,
          phone: stuPhone,
          hscBatch: stuBatch,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStuError(json.error || "Failed to create student account.");
      } else {
        setStuName("");
        setStuUsername("");
        setStuPassword("");
        setStuPhone("");
        showToast(`Student "${json.student.username}" created!`);
        await loadData();
        setActiveStudentId(json.student.id);
        setDraftAccessIds(new Set());
      }
    } finally {
      setStuSaving(false);
    }
  }

  async function handleToggleStudentActive(stu: StudentAccount) {
    const res = await fetch(`/api/admin/student-corner/students/${stu.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !stu.active }),
    });
    if (res.ok) {
      showToast(
        stu.active ? "Student account suspended." : "Student account activated."
      );
      await loadData();
    }
  }

  async function handleResetStudentPassword(studentId: string) {
    if (resetPasswordVal.length < 4) return;
    const res = await fetch(`/api/admin/student-corner/students/${studentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newPassword: resetPasswordVal }),
    });
    if (res.ok) {
      setResetStudentId(null);
      setResetPasswordVal("");
      showToast("Student password updated!");
    }
  }

  async function handleDeleteStudent(stu: StudentAccount) {
    if (!confirm(`Delete student "${stu.fullName}" (@${stu.username})?`))
      return;
    const res = await fetch(`/api/admin/student-corner/students/${stu.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (activeStudentId === stu.id) setActiveStudentId("");
      showToast("Student deleted.");
      await loadData();
    }
  }

  if (loading && !data) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#0B162C]/60 border border-[#0B162C]/10">
        Loading Student Corner data...
      </div>
    );
  }

  if (!data) return null;

  const activeStudent = data.students.find((s) => s.id === activeStudentId);
  const materialById = new Map(data.materials.map((m) => [m.id, m]));
  const chapterById = new Map(data.chapters.map((c) => [c.id, c]));

  return (
    <div className="space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="rounded-2xl bg-white p-5 sm:p-6 border border-[#0B162C]/10 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B162C]">
            Student Corner Manager
          </h2>
          <p className="text-xs text-[#0B162C]/65 mt-0.5">
            Upload chapter-wise lecture sheets, create student IDs &amp; grant specific lecture access per student.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            {
              key: "materials" as SubTab,
              label: `Lecture Sheets (${data.materials.length})`,
              icon: Upload,
            },
            {
              key: "students" as SubTab,
              label: `Students & Access (${data.students.length})`,
              icon: ShieldCheck,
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
                onClick={() => setSubTab(t.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? "bg-[#0B162C] text-white"
                    : "bg-[#FAF8F4] text-[#0B162C]/75 hover:bg-[#0B162C]/10"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== SUB-TAB 1: LECTURE SHEETS & UPLOAD ==================== */}
      {subTab === "materials" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Upload Form */}
          <form
            onSubmit={handleUploadMaterial}
            className="lg:col-span-5 rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-4"
          >
            <h3 className="font-extrabold text-base border-b border-[#0B162C]/10 pb-3">
              Upload New Lecture Sheet / Material
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Subject</label>
                <select
                  value={selSubject}
                  onChange={(e) =>
                    setSelSubject(e.target.value as CornerSubjectKey)
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {data.subjects.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.nameBn} ({s.name})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Paper</label>
                <select
                  value={selPaper}
                  onChange={(e) =>
                    setSelPaper(Number(e.target.value) === 2 ? 2 : 1)
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value={1}>১ম পত্র (1st Paper)</option>
                  <option value={2}>২য় পত্র (2nd Paper)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Chapter</label>
              <select
                value={selChapterId}
                onChange={(e) => setSelChapterId(e.target.value)}
                className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
              >
                {filteredChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    অধ্যায় {c.chapterNo}: {c.titleBn} ({c.title})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">
                  Lecture No *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={lectureNo}
                  onChange={(e) => setLectureNo(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold mb-1">
                  Material Type
                </label>
                <select
                  value={matType}
                  onChange={(e) => setMatType(e.target.value as MaterialType)}
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="file">Upload PDF / Image (max 4 MB)</option>
                  <option value="link">External Link (Google Drive / PDF)</option>
                  <option value="note">Text Lecture Note</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Lecture Title *
              </label>
              <input
                type="text"
                required
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                placeholder="e.g., লেকচার ১: ভেক্টর রাশি ও সামান্তরিক সূত্র"
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Short Description (Optional)
              </label>
              <input
                type="text"
                value={matDesc}
                onChange={(e) => setMatDesc(e.target.value)}
                placeholder="Topics covered in this sheet..."
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
            </div>

            {matType === "file" && (
              <div>
                <label className="block text-xs font-bold mb-1">
                  Select File (PDF, PNG, JPG, WEBP — max 4 MB) *
                </label>
                <input
                  type="file"
                  accept=".pdf,image/png,image/jpeg,image/webp"
                  onChange={(e) => setMatFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs bg-[#FAF8F4]"
                />
              </div>
            )}

            {matType === "link" && (
              <div>
                <label className="block text-xs font-bold mb-1">
                  Google Drive or PDF URL *
                </label>
                <input
                  type="url"
                  required
                  value={matUrl}
                  onChange={(e) => setMatUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                />
              </div>
            )}

            {matType === "note" && (
              <div>
                <label className="block text-xs font-bold mb-1">
                  Lecture Note Text *
                </label>
                <textarea
                  rows={5}
                  required
                  value={matNote}
                  onChange={(e) => setMatNote(e.target.value)}
                  placeholder="Write your lecture note content here..."
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                />
              </div>
            )}

            {matError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
                {matError}
              </div>
            )}

            <button
              type="submit"
              disabled={matSaving}
              className="w-full py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D5E58] cursor-pointer disabled:opacity-60"
            >
              {matSaving ? "Uploading..." : "Upload Lecture Sheet"}
            </button>
          </form>

          {/* Existing Materials in Selected Chapter */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B162C]/10 pb-3">
              <div>
                <h3 className="font-extrabold text-base">
                  Lecture Sheets in Selected Chapter
                </h3>
                <p className="text-xs text-[#0B162C]/60">
                  {chapterById.get(selChapterId)?.titleBn || "Select a chapter"} —{" "}
                  {chapterMaterials.length} item(s)
                </p>
              </div>
            </div>

            {chapterMaterials.length === 0 ? (
              <p className="text-xs text-[#0B162C]/60 py-8 text-center">
                No lecture sheets uploaded in this chapter yet. Use the form on the left to add Lecture 1.
              </p>
            ) : (
              <div className="divide-y divide-[#0B162C]/10">
                {chapterMaterials.map((m) => (
                  <div
                    key={m.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#0B162C]/15">
                          Lecture {m.lectureNo}
                        </span>
                        <span className="text-[11px] uppercase font-semibold text-[#0B162C]/55">
                          {m.materialType}
                          {m.fileSize ? ` • ${formatFileSize(m.fileSize)}` : ""}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#0B162C]">
                        {m.title}
                      </p>
                      {m.description && (
                        <p className="text-xs text-[#0B162C]/65">
                          {m.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {m.materialType === "file" && (
                        <a
                          href={`/api/admin/student-corner/materials/${m.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#0B162C]/15 text-xs font-semibold hover:bg-[#FAF8F4]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </a>
                      )}
                      {m.materialType === "link" && m.externalUrl && (
                        <a
                          href={m.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#0B162C]/15 text-xs font-semibold hover:bg-[#FAF8F4]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteMaterial(m.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 2: STUDENTS & ACCESS CONTROL ==================== */}
      {subTab === "students" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Create Student + Student List */}
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleCreateStudent}
              className="rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-3.5"
            >
              <h3 className="font-extrabold text-base border-b border-[#0B162C]/10 pb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Create Student Login Account</span>
              </h3>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={stuName}
                  onChange={(e) => setStuName(e.target.value)}
                  placeholder="e.g., Sadman Sakib"
                  className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    User ID (Login) *
                  </label>
                  <input
                    type="text"
                    required
                    value={stuUsername}
                    onChange={(e) => setStuUsername(e.target.value)}
                    placeholder="e.g., sadman01"
                    className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Password *
                  </label>
                  <input
                    type="text"
                    required
                    value={stuPassword}
                    onChange={(e) => setStuPassword(e.target.value)}
                    placeholder="Min 4 chars"
                    className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={stuPhone}
                    onChange={(e) => setStuPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Batch</label>
                  <input
                    type="text"
                    value={stuBatch}
                    onChange={(e) => setStuBatch(e.target.value)}
                    className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {stuError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
                  {stuError}
                </div>
              )}

              <button
                type="submit"
                disabled={stuSaving}
                className="w-full py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D5E58] cursor-pointer disabled:opacity-60"
              >
                {stuSaving ? "Creating..." : "Create Student Account"}
              </button>
            </form>

            {/* Student Directory */}
            <div className="rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-3">
              <h3 className="font-extrabold text-base border-b border-[#0B162C]/10 pb-3">
                Registered Students ({data.students.length})
              </h3>
              {data.students.length === 0 ? (
                <p className="text-xs text-[#0B162C]/60 py-6 text-center">
                  No student accounts created yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {data.students.map((stu) => {
                    const grantedCount = (data.accessMap[stu.id] || []).length;
                    const isSelected = activeStudentId === stu.id;
                    return (
                      <div
                        key={stu.id}
                        className={`rounded-xl border p-3.5 space-y-2 transition-colors ${
                          isSelected
                            ? "border-[#0B162C] bg-[#FAF8F4]"
                            : "border-[#0B162C]/10 bg-white"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-[#0B162C]">
                              {stu.fullName}
                            </p>
                            <p className="text-xs text-[#0B162C]/60">
                              ID: <code className="font-mono-code font-bold">{stu.username}</code>{" "}
                              • {grantedCount} lecture(s)
                            </p>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              stu.active
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                : "bg-rose-50 text-rose-700 border border-rose-200"
                            }`}
                          >
                            {stu.active ? "Active" : "Suspended"}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => selectStudentForAccess(stu.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#0B162C] text-white text-[11px] font-bold hover:bg-teal-900 cursor-pointer"
                          >
                            Manage Access
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResetStudentId(
                                resetStudentId === stu.id ? null : stu.id
                              );
                              setResetPasswordVal("");
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#0B162C]/15 text-[11px] font-semibold hover:bg-[#FAF8F4] cursor-pointer"
                          >
                            <KeyRound className="w-3 h-3" />
                            <span>Password</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleStudentActive(stu)}
                            className="px-2.5 py-1.5 rounded-lg border border-[#0B162C]/15 text-[11px] font-semibold hover:bg-[#FAF8F4] cursor-pointer"
                          >
                            {stu.active ? "Suspend" : "Activate"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(stu)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer ml-auto"
                            title="Delete Student"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {resetStudentId === stu.id && (
                          <div className="pt-2 border-t border-[#0B162C]/10 flex gap-2">
                            <input
                              type="text"
                              value={resetPasswordVal}
                              onChange={(e) =>
                                setResetPasswordVal(e.target.value)
                              }
                              placeholder="New password (min 4 chars)"
                              className="flex-1 rounded-lg border border-[#0B162C]/15 px-2.5 py-1.5 text-xs bg-white"
                            />
                            <button
                              type="button"
                              disabled={resetPasswordVal.length < 4}
                              onClick={() => handleResetStudentPassword(stu.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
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

          {/* Right: Granular Per-Chapter, Per-Lecture Access Assignment */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-5">
            {!activeStudent ? (
              <div className="py-12 text-center space-y-2">
                <ShieldCheck className="w-8 h-8 text-[#0B162C]/30 mx-auto" />
                <h3 className="text-base font-bold text-[#0B162C]">
                  Select a Student to Assign Lecture Access
                </h3>
                <p className="text-xs text-[#0B162C]/60 max-w-sm mx-auto">
                  Click &ldquo;Manage Access&rdquo; on any student from the left list to grant or revoke specific chapters and lecture sheets.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B162C]/10 pb-4">
                  <div>
                    <h3 className="font-extrabold text-base text-[#0B162C]">
                      Access Control: {activeStudent.fullName}
                    </h3>
                    <p className="text-xs text-[#0B162C]/60">
                      @{activeStudent.username} • {draftAccessIds.size} lecture
                      sheet(s) selected
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={accessSaving}
                    onClick={handleSaveAccess}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D5E58] cursor-pointer disabled:opacity-60"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {accessSaving ? "Saving..." : "Save Access Permissions"}
                    </span>
                  </button>
                </div>

                {/* Subject -> Paper -> Chapter Picker */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Subject
                    </label>
                    <select
                      value={accessSubject}
                      onChange={(e) =>
                        setAccessSubject(e.target.value as CornerSubjectKey)
                      }
                      className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                    >
                      {data.subjects.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.nameBn} ({s.name})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Paper
                    </label>
                    <select
                      value={accessPaper}
                      onChange={(e) =>
                        setAccessPaper(Number(e.target.value) === 2 ? 2 : 1)
                      }
                      className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                    >
                      <option value={1}>১ম পত্র (1st Paper)</option>
                      <option value={2}>২য় পত্র (2nd Paper)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    Chapter
                  </label>
                  <select
                    value={accessChapterId}
                    onChange={(e) => setAccessChapterId(e.target.value)}
                    className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    {accessChapters.map((c) => {
                      const cnt = data.materials.filter(
                        (m) => m.chapterId === c.id
                      ).length;
                      return (
                        <option key={c.id} value={c.id}>
                          অধ্যায় {c.chapterNo}: {c.titleBn} ({cnt} lecture
                          {cnt === 1 ? "" : "s"})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Lecture Checkboxes in Selected Chapter */}
                <div className="rounded-xl bg-[#FAF8F4] border border-[#0B162C]/10 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#0B162C]">
                      Lecture Sheets in This Chapter ({accessChapterMaterials.length})
                    </span>
                    {accessChapterMaterials.length > 0 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={grantAllInAccessChapter}
                          className="text-[11px] font-bold text-teal-800 hover:underline cursor-pointer"
                        >
                          Select All
                        </button>
                        <span className="text-neutral-300">|</span>
                        <button
                          type="button"
                          onClick={revokeAllInAccessChapter}
                          className="text-[11px] font-bold text-rose-700 hover:underline cursor-pointer"
                        >
                          Clear Chapter
                        </button>
                      </div>
                    )}
                  </div>

                  {accessChapterMaterials.length === 0 ? (
                    <p className="text-xs text-[#0B162C]/60 py-4 text-center">
                      No lecture sheets uploaded in this chapter yet. Go to &ldquo;Lecture Sheets&rdquo; tab to upload first.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {accessChapterMaterials.map((m) => {
                        const checked = draftAccessIds.has(m.id);
                        return (
                          <label
                            key={m.id}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                              checked
                                ? "bg-white border-[#0F766E] shadow-xs"
                                : "bg-white/60 border-[#0B162C]/10 hover:bg-white"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleMaterialAccess(m.id)}
                              className="w-4 h-4 accent-[#0F766E]"
                            />
                            <div className="min-w-0 flex-1">
                              <span className="font-mono-code text-[11px] font-bold text-[#0B162C]/60 mr-2">
                                Lecture {m.lectureNo}
                              </span>
                              <span className="text-xs font-bold text-[#0B162C]">
                                {m.title}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Currently Granted Summary */}
                <div className="space-y-2 pt-2 border-t border-[#0B162C]/10">
                  <h4 className="text-xs font-extrabold text-[#0B162C]">
                    All Granted Lectures for {activeStudent.fullName} (
                    {draftAccessIds.size})
                  </h4>
                  {draftAccessIds.size === 0 ? (
                    <p className="text-xs text-[#0B162C]/55">
                      No lecture sheets assigned yet.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {Array.from(draftAccessIds).map((mid) => {
                        const m = materialById.get(mid);
                        if (!m) return null;
                        const ch = chapterById.get(m.chapterId);
                        return (
                          <span
                            key={mid}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#FAF8F4] border border-[#0B162C]/15 px-2.5 py-1 rounded-lg"
                          >
                            <span>
                              {ch ? `Ch ${ch.chapterNo} • ` : ""}L{m.lectureNo}:{" "}
                              {m.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleMaterialAccess(mid)}
                              className="text-rose-600 hover:text-rose-800 font-bold cursor-pointer"
                              title="Remove"
                            >
                              ×
                            </button>
                          </span>
                        );
                      })}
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
            className="lg:col-span-4 rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-4"
          >
            <h3 className="font-extrabold text-base border-b border-[#0B162C]/10 pb-3 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Add Custom Chapter</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Subject</label>
                <select
                  value={selSubject}
                  onChange={(e) =>
                    setSelSubject(e.target.value as CornerSubjectKey)
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {data.subjects.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.nameBn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Paper</label>
                <select
                  value={selPaper}
                  onChange={(e) =>
                    setSelPaper(Number(e.target.value) === 2 ? 2 : 1)
                  }
                  className="w-full rounded-xl border border-[#0B162C]/15 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value={1}>১ম পত্র</option>
                  <option value={2}>২য় পত্র</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Chapter No</label>
              <input
                type="number"
                min={1}
                value={newChNo}
                onChange={(e) => setNewChNo(Number(e.target.value))}
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Chapter Name (Bangla) *
              </label>
              <input
                type="text"
                required
                value={newChTitleBn}
                onChange={(e) => setNewChTitleBn(e.target.value)}
                placeholder="যেমন: ভেক্টর"
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Chapter Name (English)
              </label>
              <input
                type="text"
                value={newChTitle}
                onChange={(e) => setNewChTitle(e.target.value)}
                placeholder="e.g., Vector"
                className="w-full rounded-xl border border-[#0B162C]/15 px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={chSaving}
              className="w-full py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D5E58] cursor-pointer disabled:opacity-60"
            >
              {chSaving ? "Adding..." : "Add Chapter"}
            </button>
          </form>

          <div className="lg:col-span-8 rounded-2xl bg-white p-6 border border-[#0B162C]/10 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B162C]/10 pb-3">
              <h3 className="font-extrabold text-base">
                Chapters ({filteredChapters.length})
              </h3>
              <span className="text-xs text-[#0B162C]/60">
                All 74 NCTB HSC Science chapters are pre-loaded.
              </span>
            </div>

            <div className="divide-y divide-[#0B162C]/10">
              {filteredChapters.map((c) => {
                const matCount = data.materials.filter(
                  (m) => m.chapterId === c.id
                ).length;
                return (
                  <div
                    key={c.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-mono-code text-[11px] font-bold text-[#0B162C]/55 mr-2">
                        Ch {c.chapterNo}
                      </span>
                      <span className="text-sm font-bold text-[#0B162C]">
                        {c.titleBn}
                      </span>
                      <span className="text-xs text-[#0B162C]/55 ml-2">
                        ({c.title})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#0B162C]/10">
                        {matCount} lecture{matCount === 1 ? "" : "s"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteChapter(c.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete Chapter"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
