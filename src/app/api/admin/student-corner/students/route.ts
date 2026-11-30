import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createStudent } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const res = await createStudent({
      username: String(body?.username || ""),
      password: String(body?.password || ""),
      fullName: String(body?.fullName || ""),
      phone: String(body?.phone || ""),
      hscBatch: String(body?.hscBatch || "HSC 1st Year"),
      active: body?.active !== false,
    });

    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: res.status });
    }
    return NextResponse.json({ student: res.student }, { status: 201 });
  } catch (err) {
    console.error("Create student error:", err);
    return NextResponse.json(
      { error: "Failed to create student account" },
      { status: 500 }
    );
  }
}
