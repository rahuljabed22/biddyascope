import { NextResponse } from "next/server";
import { CORNER_SUBJECTS } from "@/lib/hsc-curriculum";
import { getAuthenticatedStudentSession } from "@/lib/student-auth";
import { getAuthorizedStudentPortalData } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getAuthenticatedStudentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await getAuthorizedStudentPortalData(session.studentId);
    if (!data) {
      return NextResponse.json(
        { error: "Account not active or not found" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      subjects: CORNER_SUBJECTS,
      ...data,
    });
  } catch (err) {
    console.error("Student portal error:", err);
    return NextResponse.json(
      { error: "Failed to load student materials" },
      { status: 500 }
    );
  }
}
