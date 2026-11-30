import type { Metadata } from "next";
import StudentCornerClient from "@/components/StudentCornerClient";
import { getSettings } from "@/lib/db";
import { CORNER_SUBJECTS } from "@/lib/hsc-curriculum";
import { getAuthenticatedStudentSession } from "@/lib/student-auth";
import { getAuthorizedStudentPortalData } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "স্টুডেন্ট কর্নার | বিদ্যাস্কোপ — HSC Lecture Sheets & Notes",
  description:
    "বিদ্যাস্কোপের নিবন্ধিত শিক্ষার্থীদের জন্য ব্যক্তিগত লেকচার শিট ও অধ্যায়ভিত্তিক নোট পোর্টাল।",
};

export default async function StudentCornerPage() {
  const [settings, session] = await Promise.all([
    getSettings(),
    getAuthenticatedStudentSession(),
  ]);

  const initialPortal = session
    ? await getAuthorizedStudentPortalData(session.studentId)
    : null;

  return (
    <StudentCornerClient
      settings={settings}
      subjects={CORNER_SUBJECTS}
      initialPortal={initialPortal}
    />
  );
}
