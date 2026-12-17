import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createMaterial,
  listChapters,
  normalizeSlides,
} from "@/lib/student-corner-db";
import type { MaterialCategory, MaterialType } from "@/lib/student-corner-types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const chapterId = String(body?.chapterId || "").trim();
    const title = String(body?.title || "").trim();
    const description = String(body?.description || "").trim();
    const lectureNo = Math.max(
      1,
      Math.floor(Number(body?.lectureNo ?? body?.lectureNumber ?? 1) || 1)
    );
    const rawCategory = String(body?.category || "lecture");
    const category: MaterialCategory =
      rawCategory === "math_problem" ? "math_problem" : "lecture";
    const rawType = String(body?.materialType || "nextjs");
    const materialType: MaterialType =
      rawType === "slides" || rawType === "code" ? rawType : "nextjs";
    const componentKey = String(body?.componentKey || "").trim();
    const slides = Array.isArray(body?.slides) ? normalizeSlides(body.slides) : [];
    const customCode = String(body?.customCode || "");
    const active = body?.active !== false;

    if (!chapterId || !title) {
      return NextResponse.json(
        { error: "Chapter and lecture title are required." },
        { status: 400 }
      );
    }

    const chapters = await listChapters();
    if (!chapters.some((c) => c.id === chapterId)) {
      return NextResponse.json(
        { error: "Selected chapter does not exist." },
        { status: 400 }
      );
    }

    if (materialType === "nextjs" && !componentKey) {
      return NextResponse.json(
        { error: "Please select or enter a Next.js animated module key." },
        { status: 400 }
      );
    }

    if (materialType === "slides" && slides.length === 0) {
      return NextResponse.json(
        { error: "Please add at least one animated slide." },
        { status: 400 }
      );
    }

    if (materialType === "code" && !customCode.trim()) {
      return NextResponse.json(
        { error: "Please provide interactive HTML/CSS/JS animation code." },
        { status: 400 }
      );
    }

    if (customCode.length > 500_000) {
      return NextResponse.json(
        { error: "Animation code exceeds 500 KB limit." },
        { status: 400 }
      );
    }

    const material = await createMaterial({
      chapterId,
      category,
      lectureNo,
      title,
      description,
      materialType,
      componentKey: materialType === "nextjs" ? componentKey : "",
      slides: materialType === "slides" ? slides : [],
      customCode: materialType === "code" ? customCode : "",
      active,
    });

    return NextResponse.json({ material }, { status: 201 });
  } catch (err) {
    console.error("Create dynamic lecture error:", err);
    return NextResponse.json(
      { error: "Failed to create dynamic lecture." },
      { status: 500 }
    );
  }
}
