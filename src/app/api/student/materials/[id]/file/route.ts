import { NextRequest, NextResponse } from "next/server";
import { buildSafeFileResponse } from "@/lib/material-file";
import { getAuthenticatedStudentSession } from "@/lib/student-auth";
import {
  getMaterialById,
  getMaterialFileData,
  getStudentById,
  studentHasMaterialAccess,
} from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAuthenticatedStudentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const student = await getStudentById(session.studentId);
    if (!student || !student.active) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const allowed = await studentHasMaterialAccess(student.id, id);
    if (!allowed) {
      return NextResponse.json(
        { error: "Access denied for this lecture sheet." },
        { status: 403 }
      );
    }

    const mat = await getMaterialById(id);
    if (!mat || !mat.active || mat.materialType !== "file") {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const base64 = await getMaterialFileData(id);
    if (!base64) {
      return NextResponse.json({ error: "File data missing" }, { status: 404 });
    }

    const download = req.nextUrl.searchParams.get("download") === "1";
    return buildSafeFileResponse({
      base64,
      mime: mat.fileMime,
      fileName: mat.fileName || "lecture-sheet.pdf",
      download,
    });
  } catch (err) {
    console.error("Student material file error:", err);
    return NextResponse.json(
      { error: "Failed to serve lecture sheet" },
      { status: 500 }
    );
  }
}
