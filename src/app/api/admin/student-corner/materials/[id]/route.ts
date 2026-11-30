import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { buildSafeFileResponse, parseUploadFile } from "@/lib/material-file";
import {
  deleteMaterial,
  getMaterialById,
  getMaterialFileData,
  updateMaterial,
} from "@/lib/student-corner-db";
import type { MaterialType } from "@/lib/student-corner-types";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const mat = await getMaterialById(id);
    if (!mat || mat.materialType !== "file") {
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
    console.error("Admin download material error:", err);
    return NextResponse.json(
      { error: "Failed to load file" },
      { status: 500 }
    );
  }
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
    const contentType = req.headers.get("content-type") || "";
    const patch: Partial<{
      chapterId: string;
      lectureNo: number;
      title: string;
      description: string;
      materialType: MaterialType;
      externalUrl: string;
      fileName: string;
      fileMime: string;
      fileSize: number;
      noteContent: string;
      active: boolean;
    }> = {};
    let fileBase64: string | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      if (formData.has("chapterId")) {
        patch.chapterId = String(formData.get("chapterId") || "").trim();
      }
      if (formData.has("lectureNo")) {
        patch.lectureNo = Number(formData.get("lectureNo") || 1);
      }
      if (formData.has("title")) {
        patch.title = String(formData.get("title") || "").trim();
      }
      if (formData.has("description")) {
        patch.description = String(formData.get("description") || "").trim();
      }
      if (formData.has("noteContent")) {
        patch.noteContent = String(formData.get("noteContent") || "").trim();
      }
      if (formData.has("externalUrl")) {
        patch.externalUrl = String(formData.get("externalUrl") || "").trim();
      }
      if (formData.has("active")) {
        patch.active = String(formData.get("active")) !== "false";
      }
      const uploaded = formData.get("file");
      if (uploaded instanceof File && uploaded.size > 0) {
        const parsed = await parseUploadFile(uploaded);
        if (!parsed.ok) {
          return NextResponse.json({ error: parsed.error }, { status: 400 });
        }
        patch.materialType = "file";
        patch.fileName = parsed.fileName;
        patch.fileMime = parsed.fileMime;
        patch.fileSize = parsed.fileSize;
        fileBase64 = parsed.base64;
      }
    } else {
      const body = await req.json();
      if (typeof body?.chapterId === "string") patch.chapterId = body.chapterId;
      if (body?.lectureNo !== undefined)
        patch.lectureNo = Number(body.lectureNo);
      if (typeof body?.title === "string") patch.title = body.title.trim();
      if (typeof body?.description === "string")
        patch.description = body.description.trim();
      if (typeof body?.externalUrl === "string")
        patch.externalUrl = body.externalUrl.trim();
      if (typeof body?.noteContent === "string")
        patch.noteContent = body.noteContent.trim();
      if (typeof body?.active === "boolean") patch.active = body.active;
    }

    const material = await updateMaterial(id, patch, fileBase64);
    if (!material) {
      return NextResponse.json({ error: "Material not found" }, { status: 404 });
    }
    return NextResponse.json({ material });
  } catch (err) {
    console.error("Update material error:", err);
    return NextResponse.json(
      { error: "Failed to update material" },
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
    const deleted = await deleteMaterial(id);
    if (!deleted) {
      return NextResponse.json({ error: "Material not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete material error:", err);
    return NextResponse.json(
      { error: "Failed to delete material" },
      { status: 500 }
    );
  }
}
