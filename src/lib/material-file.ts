import { NextResponse } from "next/server";

export const MAX_MATERIAL_FILE_BYTES = 4 * 1024 * 1024; // 4 MB (fits Vercel serverless payload limit)

export const ALLOWED_MATERIAL_MIMES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

export function sanitizeFileName(name: string): string {
  const cleaned = name
    .replace(/[^\w.\-() ]+/g, "_")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, 120) || "lecture-sheet.pdf";
}

export function buildSafeFileResponse(params: {
  base64: string;
  mime: string;
  fileName: string;
  download?: boolean;
}): NextResponse {
  const safeMime = ALLOWED_MATERIAL_MIMES.has(params.mime)
    ? params.mime
    : "application/octet-stream";
  const safeName = sanitizeFileName(params.fileName);
  const bytes = Buffer.from(params.base64, "base64");
  const disposition = params.download ? "attachment" : "inline";

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": safeMime,
      "Content-Length": String(bytes.length),
      "Content-Disposition": `${disposition}; filename="${safeName}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}

export function parseUploadFile(file: File): Promise<
  | { ok: true; base64: string; fileName: string; fileMime: string; fileSize: number }
  | { ok: false; error: string }
> {
  return (async () => {
    const mime = (file.type || "").toLowerCase();
    const lowerName = (file.name || "").toLowerCase();
    const inferredMime =
      mime ||
      (lowerName.endsWith(".pdf")
        ? "application/pdf"
        : lowerName.endsWith(".png")
        ? "image/png"
        : lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")
        ? "image/jpeg"
        : lowerName.endsWith(".webp")
        ? "image/webp"
        : "");

    if (!ALLOWED_MATERIAL_MIMES.has(inferredMime)) {
      return {
        ok: false,
        error: "Only PDF, PNG, JPG, and WEBP files are allowed.",
      };
    }

    if (file.size <= 0) {
      return { ok: false, error: "Uploaded file is empty." };
    }

    if (file.size > MAX_MATERIAL_FILE_BYTES) {
      return {
        ok: false,
        error:
          "File exceeds 4 MB limit. For larger PDFs, upload to Google Drive and use the External Link option.",
      };
    }

    const buf = Buffer.from(await file.arrayBuffer());
    return {
      ok: true,
      base64: buf.toString("base64"),
      fileName: sanitizeFileName(file.name || "lecture-sheet.pdf"),
      fileMime: inferredMime,
      fileSize: buf.length,
    };
  })();
}
