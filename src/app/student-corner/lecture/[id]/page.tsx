import { notFound, redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAuthenticatedStudentSession } from "@/lib/student-auth";
import {
  getChapterById,
  getMaterialById,
  getStudentById,
  studentHasMaterialAccess,
} from "@/lib/student-corner-db";
import DynamicLectureShell from "@/components/DynamicLectureShell";

export const dynamic = "force-dynamic";

export default async function StudentLecturePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const studentSession = await getAuthenticatedStudentSession();
  let authorizedStudentName: string | undefined = undefined;
  let isAdminPreview = false;

  if (studentSession) {
    const student = await getStudentById(studentSession.studentId);
    if (student && student.active) {
      const hasAccess = await studentHasMaterialAccess(student.id, id);
      if (hasAccess) {
        authorizedStudentName = student.fullName;
      }
    }
  }

  if (!authorizedStudentName) {
    const adminAuthed = await isAdminAuthenticated();
    if (adminAuthed) {
      isAdminPreview = true;
    } else {
      redirect("/student-corner");
    }
  }

  const material = await getMaterialById(id);
  if (!material || (!material.active && !isAdminPreview)) {
    notFound();
  }

  const chapter = await getChapterById(material.chapterId);

  return (
    <DynamicLectureShell
      material={material}
      chapter={chapter}
      studentName={authorizedStudentName}
      isAdminPreview={isAdminPreview}
    />
  );
}
