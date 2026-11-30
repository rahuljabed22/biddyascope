import crypto from "crypto";
import { cookies } from "next/headers";
import type { StudentSession } from "./student-corner-types";

export const STUDENT_SESSION_COOKIE_NAME = "bs_student_session";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "biddyascope-dev-session-secret-change-in-prod"
  );
}

export function createStudentSessionToken(
  studentId: string,
  username: string
): string {
  const payload = JSON.stringify({
    role: "student",
    studentId,
    username,
    exp: Date.now() + TOKEN_TTL_MS,
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyStudentSessionToken(
  token: string | undefined
): StudentSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    );
    if (
      parsed.role === "student" &&
      typeof parsed.studentId === "string" &&
      typeof parsed.username === "string" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    ) {
      return {
        studentId: parsed.studentId,
        username: parsed.username,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAuthenticatedStudentSession(): Promise<StudentSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_SESSION_COOKIE_NAME)?.value;
  return verifyStudentSessionToken(token);
}
