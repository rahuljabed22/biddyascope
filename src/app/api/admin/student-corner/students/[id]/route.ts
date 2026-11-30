import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteStudent, updateStudent } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();

    if (
      typeof body?.newPassword === "string" &&
      body.newPassword.length > 0 &&
      body.newPassword.length < 4
    ) {
      return NextResponse.json(
        { error: "New password must be at least 4 characters." },
        { status: 400 }
      );
    }

    const student = await updateStudent(id, {
      fullName: typeof body?.fullName === "string" ? body.fullName : undefined,
      phone: typeof body?.phone === "string" ? body.phone : undefined,
      hscBatch: typeof body?.hscBatch === "string" ? body.hscBatch : undefined,
      active: typeof body?.active === "boolean" ? body.active : undefined,
      newPassword:
        typeof body?.newPassword === "string" && body.newPassword.length >= 4
          ? body.newPassword
          : undefined,
    });

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    return NextResponse.json({ student });
  } catch (err) {
    console.error("Update student error:", err);
    return NextResponse.json(
      { error: "Failed to update student account" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteStudent(id);
    if (!deleted) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete student error:", err);
    return NextResponse.json(
      { error: "Failed to delete student account" },
      { status: 500 }
    );
  }
}
