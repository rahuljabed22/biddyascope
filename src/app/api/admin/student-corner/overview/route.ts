import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { CORNER_SUBJECTS } from "@/lib/hsc-curriculum";
import { BUILTIN_LECTURE_MODULES } from "@/lib/lecture-modules-meta";
import {
  getAllAccessMap,
  listChapters,
  listMaterials,
  listStudents,
} from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [chapters, materials, students, accessMap] = await Promise.all([
      listChapters(),
      listMaterials(false),
      listStudents(),
      getAllAccessMap(),
    ]);

    return NextResponse.json({
      subjects: CORNER_SUBJECTS,
      builtinModules: BUILTIN_LECTURE_MODULES,
      chapters,
      materials,
      students,
      accessMap,
    });
  } catch (err) {
    console.error("Admin student-corner overview error:", err);
    return NextResponse.json(
      { error: "Failed to load Student Corner data" },
      { status: 500 }
    );
  }
}
