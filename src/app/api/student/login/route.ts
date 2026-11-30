import { NextRequest, NextResponse } from "next/server";
import {
  createStudentSessionToken,
  STUDENT_SESSION_COOKIE_NAME,
} from "@/lib/student-auth";
import { verifyStudentCredentials } from "@/lib/student-corner-db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username = String(body?.username || "").trim();
    const password = String(body?.password || "");

    if (!username || !password) {
      return NextResponse.json(
        { error: "User ID and password are required." },
        { status: 400 }
      );
    }

    const verified = await verifyStudentCredentials(username, password);
    if (!verified) {
      return NextResponse.json(
        { error: "Invalid User ID or password." },
        { status: 401 }
      );
    }

    if (!verified.active) {
      return NextResponse.json(
        {
          error:
            "Your student account is currently inactive. Please contact the coordinator.",
        },
        { status: 403 }
      );
    }

    const token = createStudentSessionToken(
      verified.student.id,
      verified.student.username
    );
    const res = NextResponse.json({ ok: true, student: verified.student });
    res.cookies.set(STUDENT_SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error("Student login error:", err);
    return NextResponse.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
