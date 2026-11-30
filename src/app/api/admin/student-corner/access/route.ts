import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getStudentById,
  setStudentMaterialAccess,
} from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const studentId = String(body?.studentId || "").trim();
    const materialIds = Array.isArray(body?.materialIds)
      ? body.materialIds.map((x: unknown) => String(x))
      : [];

    if (!studentId) {
      return NextResponse.json(
        { error: "studentId is required." },
        { status: 400 }
      );
    }

    const student = await getStudentById(studentId);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const granted = await setStudentMaterialAccess(studentId, materialIds);
    return NextResponse.json({ studentId, materialIds: granted });
  } catch (err) {
    console.error("Update student access error:", err);
    return NextResponse.json(
      { error: "Failed to update access permissions" },
      { status: 500 }
    );
  }
}
