"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Subject, TutorApplication } from "@/lib/types";
import { buildTwoSubjectCombos } from "@/lib/subjects-combo";
import ClassicSelect from "./ClassicSelect";

export type Lang = "bn" | "en";

export const KHULNA_AREAS = [
  "Sonadanga (সোনাডাঙ্গা)",
  "Boyra (বয়রা)",
  "Nirala (নিরালা)",
  "Khalishpur (খালিশপুর)",
  "Daulatpur (দৌলতপুর)",
  "Gollamari (গল্লামারী)",
  "Moylapota (ময়লাপোতা)",
  "Shib Bari (শিববাড়ি)",
  "Tutpara (টুটপাড়া)",
  "Rupsha / Other (অন্যান্য)",
];

interface Props {
  lang: Lang;
  subjects: Subject[];
  preselectedSubjectId?: string;
}

export default function TutorApplicationForm({
  lang,
  subjects,
  preselectedSubjectId,
}: Props) {
  const isBn = lang === "bn";
  const combos = useMemo(() => buildTwoSubjectCombos(subjects), [subjects]);

  const [subjectCount, setSubjectCount] = useState<1 | 2>(1);
  const [singleSubjectId, setSingleSubjectId] = useState<string>(
    subjects[0]?.id || ""
  );
  const [comboId, setComboId] = useState<string>(combos[0]?.id || "");

  const [studyMode, setStudyMode] = useState<"solo" | "group">("solo");
  const [groupPreference, setGroupPreference] = useState<string>(
    "Need matching with 1-2 other students in my area"
  );

  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [college, setCollege] = useState("");
  const [hscBatch, setHscBatch] = useState("HSC 1st Year");
  const [area, setArea] = useState(KHULNA_AREAS[0]);
  const [fullAddress, setFullAddress] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [tutorGenderPref, setTutorGenderPref] = useState("Any");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedApp, setSubmittedApp] = useState<TutorApplication | null>(
    null
  );
  const [smsSent, setSmsSent] = useState(false);

  useEffect(() => {
    if (preselectedSubjectId) {
      setSubjectCount(1);
      setSingleSubjectId(preselectedSubjectId);
      setSubmittedApp(null);
      setSmsSent(false);
    }
  }, [preselectedSubjectId]);

  useEffect(() => {
    if (!singleSubjectId && subjects[0]) {
      setSingleSubjectId(subjects[0].id);
    }
  }, [subjects, singleSubjectId]);

  useEffect(() => {
    if (combos.length > 0 && !combos.some((c) => c.id === comboId)) {
      setComboId(combos[0].id);
    }
  }, [combos, comboId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    const activeSelection = subjectCount === 2 ? comboId : singleSubjectId;

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          phone,
          guardianPhone,
          college,
          hscBatch,
          subjectCount,
          subjectId: activeSelection,
          studyMode,
          groupPreference:
            studyMode === "group" ? groupPreference : "Solo (1-on-1)",
          area,
          fullAddress,
          daysPerWeek,
          preferredTime: "Afternoon / Evening",
          tutorGenderPref,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
      } else {
        setSubmittedApp(data.application);
        setSmsSent(Boolean(data.sms?.sent));
        setStudentName("");
        setPhone("");
        setGuardianPhone("");
        setCollege("");
        setFullAddress("");
        setNotes("");
      }
    } catch {
      setErrorMsg(
        isBn
          ? "সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedApp) {
    return (
      <div className="rounded-xl bg-white text-[#111827] p-6 sm:p-8 border border-neutral-200 space-y-5">
        <div className="w-11 h-11 rounded-full bg-neutral-100 border border-neutral-200 text-[#111827] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">
            {isBn
              ? "আপনার রেজিস্ট্রেশন সফলভাবে সম্পন্ন হয়েছে!"
              : "Registration Submitted Successfully!"}
          </h3>
          <p className="text-sm text-neutral-600 mt-1.5 leading-[1.7]">
            {submittedApp.studyMode === "group"
              ? isBn
                ? "আপনার ২–৩ জনের গ্রুপ ব্যাচ আবেদনটি জমা হয়েছে। একই এলাকায় আরও শিক্ষার্থী মিললে বা আপনার গ্রুপ কনফার্ম হলে আমরা দ্রুত যোগাযোগ করে ব্যাচ অ্যাপ্রুভ করব।"
                : "Your 2–3 student group registration is saved. We will contact you as soon as a batch match in your area is ready for approval."
              : isBn
              ? "খুব শীঘ্রই আমাদের টিম আপনার নম্বরে যোগাযোগ করে অভিজ্ঞ মেন্টর কনফার্ম করবে।"
              : "Our academic team will reach out shortly to confirm your selective home tutor match."}
          </p>
          {smsSent && (
            <p className="text-xs font-semibold text-neutral-700 mt-2">
              {isBn
                ? "✓ আপনার মোবাইল নম্বরে কনফার্মেশন SMS পাঠানো হয়েছে।"
                : "✓ A confirmation SMS has been sent to your phone."}
            </p>
          )}
        </div>

        <div className="rounded-lg bg-[#FAFAF8] border border-neutral-200 p-4 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-neutral-500">
              {isBn ? "ট্র্যাকিং কোড:" : "Tracking Code:"}
            </span>
            <span className="font-mono-code font-bold text-[#111827]">
              {submittedApp.trackingCode}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-neutral-500">
              {isBn ? "শিক্ষার্থী:" : "Student:"}
            </span>
            <span className="font-semibold">{submittedApp.studentName}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-neutral-500">
              {isBn ? "সাবজেক্ট:" : "Subject(s):"}
            </span>
            <span className="font-semibold text-right">
              {submittedApp.subjectName} ({submittedApp.subjectCount}{" "}
              {isBn
                ? "টি"
                : submittedApp.subjectCount === 2
                ? "Subjects"
                : "Subject"}
              )
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-neutral-500">
              {isBn ? "পড়ার ধরন:" : "Study Format:"}
            </span>
            <span className="font-semibold">
              {submittedApp.studyMode === "group"
                ? isBn
                  ? "২–৩ জনের গ্রুপ ব্যাচ"
                  : "2–3 Student Group Batch"
                : isBn
                ? "একা (Solo 1-on-1)"
                : "Solo (1-on-1)"}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-neutral-500">
              {isBn ? "এলাকা:" : "Area:"}
            </span>
            <span className="font-semibold">{submittedApp.area}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedApp(null);
              setSmsSent(false);
            }}
            className="px-5 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {isBn ? "আরেকটি আবেদন করুন" : "Submit Another Application"}
          </button>
        </div>
      </div>
    );
  }

  const labelClass = "block text-xs font-semibold text-neutral-700 mb-1.5";
  const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:border-[#111827] focus:ring-1 focus:ring-[#111827]";

  const subjectCountLabel = isBn
    ? "কয়টি সাবজেক্ট পড়তে চান? *"
    : "Number of Subjects *";
  const subjectSelectionLabel =
    subjectCount === 2
      ? isBn
        ? "২-সাবজেক্ট কম্বিনেশন *"
        : "2-Subject Combination *"
      : isBn
      ? "সাবজেক্ট নির্বাচন করুন *"
      : "Select Subject *";
  const studyFormatLabel = isBn
    ? "পড়ার ধরন (একা নাকি ২–৩ জনের ব্যাচ) *"
    : "Study Format *";
  const groupStatusLabel = isBn ? "গ্রুপের অবস্থা" : "Group Status";
  const batchLabel = isBn ? "শ্রেণি / ব্যাচ *" : "HSC Batch *";
  const areaLabel = isBn ? "এলাকা (খুলনা) *" : "Area / Location *";
  const daysLabel = isBn ? "সপ্তাহে কত দিন?" : "Days / Week";
  const mentorPrefLabel = isBn ? "টিউটর পছন্দ" : "Mentor Preference";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-white text-[#111827] p-5 sm:p-8 border border-neutral-200 space-y-5"
    >
      {/* Classic Form Header */}
      <div className="border-b border-neutral-200 pb-4">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#111827]">
          {isBn ? "হোম টিউটর রেজিস্ট্রেশন ফর্ম" : "Home Tutor Registration Form"}
        </h2>
        <p className="text-xs sm:text-[13px] text-neutral-500 mt-1">
          {isBn
            ? "নিচের তথ্যগুলো পূরণ করে জমা দিন — শুরুতেই ২টি ডেমো ক্লাস ফ্রি।"
            : "Fill out the details below — first 2 demo classes are free."}
        </p>
      </div>

      {/* Row 1: Subject Count & Subject/Combo Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{subjectCountLabel}</label>
          <ClassicSelect
            label={subjectCountLabel}
            value={String(subjectCount)}
            onChange={(val) => setSubjectCount(val === "2" ? 2 : 1)}
            options={[
              { value: "1", label: isBn ? "১টি সাবজেক্ট" : "1 Subject" },
              {
                value: "2",
                label: isBn ? "২টি সাবজেক্ট (কম্বো)" : "2 Subjects (Combo)",
                disabled: combos.length === 0,
              },
            ]}
          />
        </div>

        <div>
          <label className={labelClass}>{subjectSelectionLabel}</label>
          {subjectCount === 1 ? (
            <ClassicSelect
              label={subjectSelectionLabel}
              value={singleSubjectId}
              onChange={(val) => setSingleSubjectId(val)}
              disabled={subjects.length === 0}
              placeholder={isBn ? "সাবজেক্ট বেছে নিন" : "Select subject"}
              options={subjects.map((subj) => ({
                value: subj.id,
                label: isBn
                  ? `${subj.nameBn || subj.name} — ${subj.level}`
                  : `${subj.name} (${subj.level})`,
              }))}
            />
          ) : (
            <ClassicSelect
              label={subjectSelectionLabel}
              value={comboId}
              onChange={(val) => setComboId(val)}
              disabled={combos.length === 0}
              placeholder={isBn ? "কম্বিনেশন বেছে নিন" : "Select combo"}
              options={combos.map((combo) => ({
                value: combo.id,
                label: isBn ? combo.labelBn : combo.label,
              }))}
            />
          )}
        </div>
      </div>

      {/* Row 2: Study Format (Solo vs 2-3 Group Batch) */}
      <div className="space-y-1.5">
        <div
          className={
            studyMode === "group"
              ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
              : ""
          }
        >
          <div>
            <label className={labelClass}>{studyFormatLabel}</label>
            <ClassicSelect
              label={studyFormatLabel}
              value={studyMode}
              onChange={(val) => setStudyMode(val === "group" ? "group" : "solo")}
              options={[
                {
                  value: "solo",
                  label: isBn ? "একা পড়ব (Solo 1-on-1)" : "Solo (1-on-1 Tutor)",
                },
                {
                  value: "group",
                  label: isBn
                    ? "২–৩ জন একসাথে পড়ব (গ্রুপ ব্যাচ)"
                    : "2–3 Students Group Batch",
                },
              ]}
            />
          </div>

          {studyMode === "group" && (
            <div>
              <label className={labelClass}>{groupStatusLabel}</label>
              <ClassicSelect
                label={groupStatusLabel}
                value={groupPreference}
                onChange={(val) => setGroupPreference(val)}
                options={[
                  {
                    value: "Need matching with 1-2 other students in my area",
                    label: isBn
                      ? "আমি একা রেজিস্ট্রেশন করছি — এলাকার অন্য ২–১ জনের সাথে ম্যাচ করে দিন"
                      : "Registering solo — match me with 1–2 students in my area",
                  },
                  {
                    value: "Already have 2 students (open to 3rd)",
                    label: isBn
                      ? "আমরা ২ জন বন্ধু আছি (দরকার হলে ৩য় জন ম্যাচ করা যাবে)"
                      : "We are 2 friends (open to adding a 3rd student)",
                  },
                  {
                    value: "Already have 3 students ready",
                    label: isBn
                      ? "আমরা ৩ জন বন্ধু একসাথে রেডি আছি"
                      : "We already have a 3-student group ready",
                  },
                ]}
              />
            </div>
          )}
        </div>

        <p className="text-xs text-neutral-500 leading-[1.65]">
          {isBn
            ? "২–৩ জন একসাথে পড়তে চাইলে আপাতত রেজিস্ট্রেশন করে রাখুন—একই এলাকায় আরও শিক্ষার্থী মিললে ম্যাচ করে ব্যাচ অ্যাপ্রুভ করা হবে।"
            : "Want a 2–3 student group? Register now—when peers in your area apply for the same subject, we will match and approve your batch."}
        </p>
      </div>

      {/* Row 3: Student Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            {isBn ? "শিক্ষার্থীর নাম *" : "Student Name *"}
          </label>
          <input
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder={isBn ? "যেমন: সাদমান সাকিব" : "e.g., Sadman Sakib"}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {isBn ? "মোবাইল নম্বর *" : "Phone Number *"}
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="017XXXXXXXX"
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 4: Guardian Phone & College */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            {isBn ? "অভিভাবকের নম্বর (ঐচ্ছিক)" : "Guardian Phone (Optional)"}
          </label>
          <input
            type="tel"
            value={guardianPhone}
            onChange={(e) => setGuardianPhone(e.target.value)}
            placeholder="018XXXXXXXX"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {isBn ? "কলেজের নাম" : "College Name"}
          </label>
          <input
            type="text"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            placeholder={
              isBn
                ? "যেমন: সরকারি বিএল / এমএম সিটি কলেজ"
                : "e.g., Govt. MM City College"
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 5: HSC Batch & Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{batchLabel}</label>
          <ClassicSelect
            label={batchLabel}
            value={hscBatch}
            onChange={(val) => setHscBatch(val)}
            options={[
              {
                value: "HSC 1st Year",
                label: isBn ? "HSC ১ম বর্ষ" : "HSC 1st Year",
              },
              {
                value: "HSC 2nd Year",
                label: isBn ? "HSC ২য় বর্ষ" : "HSC 2nd Year",
              },
              {
                value: "HSC Test / Board Exam",
                label: isBn ? "HSC পরীক্ষার্থী" : "HSC Candidate",
              },
            ]}
          />
        </div>

        <div>
          <label className={labelClass}>{areaLabel}</label>
          <ClassicSelect
            label={areaLabel}
            value={area}
            onChange={(val) => setArea(val)}
            options={KHULNA_AREAS.map((a) => ({ value: a, label: a }))}
          />
        </div>
      </div>

      {/* Row 6: Days/Week & Mentor Preference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{daysLabel}</label>
          <ClassicSelect
            label={daysLabel}
            value={String(daysPerWeek)}
            onChange={(val) => setDaysPerWeek(Number(val))}
            options={[2, 3, 4, 5, 6].map((d) => ({
              value: String(d),
              label: `${d} ${isBn ? "দিন / সপ্তাহ" : "Days / Week"}`,
            }))}
          />
        </div>

        <div>
          <label className={labelClass}>{mentorPrefLabel}</label>
          <ClassicSelect
            label={mentorPrefLabel}
            value={tutorGenderPref}
            onChange={(val) => setTutorGenderPref(val)}
            options={[
              {
                value: "Any",
                label: isBn ? "যেকোনো (KUET / KMC)" : "Any (KUET / KMC)",
              },
              {
                value: "KUET Preferred",
                label: isBn ? "KUET শিক্ষার্থী" : "KUET Preferred",
              },
              {
                value: "Khulna Medical Preferred",
                label: isBn
                  ? "খুলনা মেডিকেল শিক্ষার্থী"
                  : "Khulna Medical Preferred",
              },
              { value: "Male Tutor", label: isBn ? "পুরুষ টিউটর" : "Male Tutor" },
              {
                value: "Female Tutor",
                label: isBn ? "মহিলা টিউটর" : "Female Tutor",
              },
            ]}
          />
        </div>
      </div>

      {/* Row 7: Detailed Address */}
      <div>
        <label className={labelClass}>
          {isBn ? "পূর্ণ ঠিকানা" : "Detailed Address"}
        </label>
        <input
          type="text"
          value={fullAddress}
          onChange={(e) => setFullAddress(e.target.value)}
          placeholder={isBn ? "বাসা/রোড নম্বর..." : "House / Road details..."}
          className={inputClass}
        />
      </div>

      {/* Row 8: Preferred Time & Notes */}
      <div>
        <label className={labelClass}>
          {isBn
            ? "পছন্দের সময় / বিশেষ নোট (ঐচ্ছিক)"
            : "Preferred Time & Notes (Optional)"}
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isBn
              ? "যেমন: বিকাল ৫টার পর, অথবা নির্দিষ্ট কোন অধ্যায়ে দুর্বলতা..."
              : "e.g., After 5 PM, need focus on Organic Chemistry or Calculus..."
          }
          className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:border-[#111827] focus:ring-1 focus:ring-[#111827]"
        />
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-neutral-50 border border-red-300 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || subjects.length === 0}
        className="w-full py-3.5 px-6 rounded-lg bg-[#111827] text-white font-semibold text-sm sm:text-base hover:bg-neutral-800 disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting
          ? isBn
            ? "জমা হচ্ছে..."
            : "Submitting..."
          : studyMode === "group"
          ? isBn
            ? "গ্রুপ ব্যাচের জন্য রেজিস্ট্রেশন করুন"
            : "Register for Group Batch"
          : isBn
          ? "হোম টিউটরের আবেদন জমা দিন"
          : "Submit Home Tutor Application"}
      </button>

      <p className="text-center text-xs font-medium text-neutral-500">
        {isBn
          ? "আবেদনের পর শুরুতেই ২টি ডেমো ক্লাস সম্পূর্ণ ফ্রি — কোনো অগ্রিম ফি নেই।"
          : "First 2 demo classes are completely free — no upfront fee."}
      </p>
    </form>
  );
}
