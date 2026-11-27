import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSmsConfig, saveSmsConfig } from "@/lib/db";
import {
  checkBulkSmsBdBalance,
  DEFAULT_ADMIN_SMS_TEMPLATE,
  DEFAULT_SMS_TEMPLATE,
  getEffectiveSmsConfig,
  maskSecret,
  normalizeBdMobileForSms,
  parseBdMobileList,
  renderSmsTemplate,
  sendBulkSmsBd,
} from "@/lib/sms";

export const dynamic = "force-dynamic";

function toAdminSmsSummary(
  cfg: Awaited<ReturnType<typeof getEffectiveSmsConfig>>
) {
  return {
    enabled: cfg.enabled,
    senderId: cfg.senderId,
    messageTemplate: cfg.messageTemplate,
    adminAlertEnabled: cfg.adminAlertEnabled,
    adminPhone: cfg.adminPhone,
    adminMessageTemplate: cfg.adminMessageTemplate,
    hasApiKey: Boolean(cfg.apiKey),
    apiKeyMasked: maskSecret(cfg.apiKey),
    usingEnvApiKey: cfg.usingEnvApiKey,
    usingEnvSenderId: cfg.usingEnvSenderId,
    defaultTemplate: DEFAULT_SMS_TEMPLATE,
    defaultAdminTemplate: DEFAULT_ADMIN_SMS_TEMPLATE,
  };
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const cfg = await getEffectiveSmsConfig();
    return NextResponse.json(toAdminSmsSummary(cfg));
  } catch (err) {
    console.error("Load SMS config error:", err);
    return NextResponse.json(
      { error: "Failed to load SMS configuration" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const existing = await getSmsConfig();

    const clearApiKey = Boolean(body?.clearApiKey);
    const incomingApiKey =
      typeof body?.apiKey === "string" ? body.apiKey.trim() : "";

    const apiKey = clearApiKey
      ? ""
      : incomingApiKey || (existing?.apiKey || "").trim();
    const senderId =
      typeof body?.senderId === "string"
        ? body.senderId.trim()
        : (existing?.senderId || "").trim();
    const enabled =
      typeof body?.enabled === "boolean"
        ? body.enabled
        : existing?.enabled ?? false;
    const messageTemplate =
      typeof body?.messageTemplate === "string" && body.messageTemplate.trim()
        ? body.messageTemplate.trim()
        : (existing?.messageTemplate || DEFAULT_SMS_TEMPLATE).trim() ||
          DEFAULT_SMS_TEMPLATE;

    const adminAlertEnabled =
      typeof body?.adminAlertEnabled === "boolean"
        ? body.adminAlertEnabled
        : existing?.adminAlertEnabled ?? false;
    const adminPhone =
      typeof body?.adminPhone === "string"
        ? body.adminPhone.trim()
        : (existing?.adminPhone || "").trim();
    const adminMessageTemplate =
      typeof body?.adminMessageTemplate === "string" &&
      body.adminMessageTemplate.trim()
        ? body.adminMessageTemplate.trim()
        : (
            existing?.adminMessageTemplate || DEFAULT_ADMIN_SMS_TEMPLATE
          ).trim() || DEFAULT_ADMIN_SMS_TEMPLATE;

    await saveSmsConfig({
      enabled,
      apiKey,
      senderId,
      messageTemplate,
      adminAlertEnabled,
      adminPhone,
      adminMessageTemplate,
      updatedAt: new Date().toISOString(),
    });

    const effective = await getEffectiveSmsConfig();
    return NextResponse.json(toAdminSmsSummary(effective));
  } catch (err) {
    console.error("Save SMS config error:", err);
    return NextResponse.json(
      { error: "Failed to save SMS configuration" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = String(body?.action || "");
    const effective = await getEffectiveSmsConfig();

    const apiKey =
      typeof body?.apiKey === "string" && body.apiKey.trim()
        ? body.apiKey.trim()
        : effective.apiKey;
    const senderId =
      typeof body?.senderId === "string" && body.senderId.trim()
        ? body.senderId.trim()
        : effective.senderId;

    if (action === "balance") {
      if (!apiKey) {
        return NextResponse.json(
          { ok: false, message: "Please enter or save a BulkSMSBD API key first." },
          { status: 400 }
        );
      }
      const bal = await checkBulkSmsBdBalance(apiKey);
      return NextResponse.json(bal, { status: bal.ok ? 200 : 400 });
    }

    if (action === "test") {
      if (!apiKey || !senderId) {
        return NextResponse.json(
          {
            ok: false,
            message: "Both BulkSMSBD API Key and Sender ID are required.",
          },
          { status: 400 }
        );
      }

      const recipient = normalizeBdMobileForSms(body?.testPhone);
      if (!recipient) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enter a valid Bangladesh mobile number (e.g., 017XXXXXXXX).",
          },
          { status: 400 }
        );
      }

      const template =
        typeof body?.messageTemplate === "string" && body.messageTemplate.trim()
          ? body.messageTemplate.trim()
          : effective.messageTemplate;

      const message = renderSmsTemplate(template, {
        code: "BS-TEST",
        name: "Test Student",
        subject: "Physics",
        area: "Khulna",
        phone: "01712345678",
        guardianPhone: "01812345678",
        mode: "Solo",
      });

      const res = await sendBulkSmsBd({
        apiKey,
        senderId,
        numbers: [recipient],
        message,
      });

      return NextResponse.json(
        { ...res, recipient },
        { status: res.ok ? 200 : 400 }
      );
    }

    if (action === "test_admin") {
      if (!apiKey || !senderId) {
        return NextResponse.json(
          {
            ok: false,
            message: "Both BulkSMSBD API Key and Sender ID are required.",
          },
          { status: 400 }
        );
      }

      const rawAdminPhone =
        typeof body?.adminPhone === "string" && body.adminPhone.trim()
          ? body.adminPhone
          : effective.adminPhone;
      const recipients = parseBdMobileList(rawAdminPhone);
      if (recipients.length === 0) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enter a valid Bangladesh admin mobile number (e.g., 019XXXXXXXX).",
          },
          { status: 400 }
        );
      }

      const adminTemplate =
        typeof body?.adminMessageTemplate === "string" &&
        body.adminMessageTemplate.trim()
          ? body.adminMessageTemplate.trim()
          : effective.adminMessageTemplate;

      const message = renderSmsTemplate(adminTemplate, {
        code: "BS-TEST",
        name: "Sadman Sakib",
        phone: "01712345678",
        guardianPhone: "01812345678",
        subject: "Physics + Higher Math",
        mode: "Solo",
        area: "Sonadanga",
      });

      const res = await sendBulkSmsBd({
        apiKey,
        senderId,
        numbers: recipients,
        message,
      });

      return NextResponse.json(
        { ...res, recipients },
        { status: res.ok ? 200 : 400 }
      );
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    console.error("SMS admin action error:", err);
    return NextResponse.json(
      { ok: false, message: "Failed to run SMS action" },
      { status: 500 }
    );
  }
}
