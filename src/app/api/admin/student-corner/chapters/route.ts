import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { isValidCornerSubjectKey } from "@/lib/hsc-curriculum";
import { createChapter } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const subjectKey = String(body?.subjectKey || "").trim().toLowerCase();
    const paper = Number(body?.paper) === 2 ? 2 : 1;
    const chapterNo = Number(body?.chapterNo || 1);
    const title = String(body?.title || "").trim();
    const titleBn = String(body?.titleBn || "").trim();

    if (!isValidCornerSubjectKey(subjectKey)) {
      return NextResponse.json(
        { error: "Invalid subject key." },
        { status: 400 }
      );
    }
    if (!title && !titleBn) {
      return NextResponse.json(
        { error: "Chapter title is required." },
        { status: 400 }
      );
    }

    const chapter = await createChapter({
      subjectKey,
      paper,
      chapterNo,
      title: title || titleBn,
      titleBn: titleBn || title,
    });

    return NextResponse.json({ chapter }, { status: 201 });
  } catch (err) {
    console.error("Create chapter error:", err);
    return NextResponse.json(
      { error: "Failed to create chapter" },
      { status: 500 }
    );
  }
}
