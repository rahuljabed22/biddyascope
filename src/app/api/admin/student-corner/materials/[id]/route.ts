import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteMaterial,
  getMaterialById,
  normalizeSlides,
  updateMaterial,
} from "@/lib/student-corner-db";
import type {
  LectureMaterial,
  MaterialCategory,
  MaterialType,
} from "@/lib/student-corner-types";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const material = await getMaterialById(id);
  if (!material) {
    return NextResponse.json({ error: "Lecture not found" }, { status: 404 });
  }
  return NextResponse.json({ material });
}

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

    const patch: Partial<
      Omit<LectureMaterial, "id" | "createdAt" | "updatedAt">
    > = {};

    if (typeof body?.chapterId === "string" && body.chapterId.trim()) {
      patch.chapterId = body.chapterId.trim();
    }
    if (typeof body?.category === "string") {
      if (body.category === "lecture" || body.category === "math_problem") {
        patch.category = body.category as MaterialCategory;
      }
    }
    if (body?.lectureNo !== undefined) {
      patch.lectureNo = Math.max(1, Math.floor(Number(body.lectureNo) || 1));
    }
    if (typeof body?.title === "string" && body.title.trim()) {
      patch.title = body.title.trim();
    }
    if (typeof body?.description === "string") {
      patch.description = body.description.trim();
    }
    if (typeof body?.materialType === "string") {
      const mt = body.materialType;
      if (mt === "nextjs" || mt === "slides" || mt === "code") {
        patch.materialType = mt as MaterialType;
      }
    }
    if (typeof body?.componentKey === "string") {
      patch.componentKey = body.componentKey.trim();
    }
    if (Array.isArray(body?.slides)) {
      patch.slides = normalizeSlides(body.slides);
    }
    if (typeof body?.customCode === "string") {
      patch.customCode = body.customCode;
    }
    if (typeof body?.active === "boolean") {
      patch.active = body.active;
    }

    const updated = await updateMaterial(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Lecture not found" }, { status: 404 });
    }
    return NextResponse.json({ material: updated });
  } catch (err) {
    console.error("Update dynamic lecture error:", err);
    return NextResponse.json(
      { error: "Failed to update lecture" },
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

  const { id } = await context.params;
  const ok = await deleteMaterial(id);
  if (!ok) {
    return NextResponse.json({ error: "Lecture not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
