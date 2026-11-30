import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { parseUploadFile } from "@/lib/material-file";
import { createMaterial, listChapters } from "@/lib/student-corner-db";
import type { MaterialType } from "@/lib/student-corner-types";

export const dynamic = "force-dynamic";

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    let chapterId = "";
    let lectureNo = 1;
    let title = "";
    let description = "";
    let materialType: MaterialType = "file";
    let externalUrl = "";
    let noteContent = "";
    let active = true;
    let fileBase64: string | null = null;
    let fileName = "";
    let fileMime = "";
    let fileSize = 0;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      chapterId = String(formData.get("chapterId") || "").trim();
      lectureNo = Number(formData.get("lectureNo") || 1);
      title = String(formData.get("title") || "").trim();
      description = String(formData.get("description") || "").trim();
      const rawType = String(formData.get("materialType") || "file").trim();
      materialType =
        rawType === "link" || rawType === "note" ? rawType : "file";
      externalUrl = String(formData.get("externalUrl") || "").trim();
      noteContent = String(formData.get("noteContent") || "").trim();
      active = String(formData.get("active") ?? "true") !== "false";

      const uploaded = formData.get("file");
      if (materialType === "file") {
        if (!(uploaded instanceof File) || uploaded.size === 0) {
          return NextResponse.json(
            { error: "Please select a PDF or image file to upload." },
            { status: 400 }
          );
        }
        const parsed = await parseUploadFile(uploaded);
        if (!parsed.ok) {
          return NextResponse.json({ error: parsed.error }, { status: 400 });
        }
        fileBase64 = parsed.base64;
        fileName = parsed.fileName;
        fileMime = parsed.fileMime;
        fileSize = parsed.fileSize;
      }
    } else {
      const body = await req.json();
      chapterId = String(body?.chapterId || "").trim();
      lectureNo = Number(body?.lectureNo || 1);
      title = String(body?.title || "").trim();
      description = String(body?.description || "").trim();
      const rawType = String(body?.materialType || "link").trim();
      materialType =
        rawType === "file" || rawType === "note" ? rawType : "link";
      externalUrl = String(body?.externalUrl || "").trim();
      noteContent = String(body?.noteContent || "").trim();
      active = body?.active !== false;
    }

    if (!chapterId) {
      return NextResponse.json(
        { error: "Please select a chapter." },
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

    if (!title) {
      return NextResponse.json(
        { error: "Lecture sheet title is required." },
        { status: 400 }
      );
    }

    if (materialType === "link") {
      if (!isSafeExternalUrl(externalUrl)) {
        return NextResponse.json(
          { error: "Please enter a valid https:// or http:// link." },
          { status: 400 }
        );
      }
    } else if (materialType === "note") {
      if (!noteContent) {
        return NextResponse.json(
          { error: "Note content cannot be empty." },
          { status: 400 }
        );
      }
    } else if (!fileBase64) {
      return NextResponse.json(
        { error: "File upload is required for file material type." },
        { status: 400 }
      );
    }

    const material = await createMaterial(
      {
        chapterId,
        lectureNo,
        title,
        description,
        materialType,
        externalUrl: materialType === "link" ? externalUrl : "",
        fileName,
        fileMime,
        fileSize,
        noteContent,
        active,
      },
      fileBase64
    );

    return NextResponse.json({ material }, { status: 201 });
  } catch (err) {
    console.error("Create material error:", err);
    return NextResponse.json(
      { error: "Failed to upload lecture material." },
      { status: 500 }
    );
  }
}
