import { getSmsConfig } from "./db";
import type { SmsConfig, TutorApplication } from "./types";

export const LEGACY_SMS_TEMPLATE =
  "আপনার রেজিস্ট্রেশন সফল হয়েছে ({code})। ৬–২৪ ঘণ্টার মধ্যে আমাদের টিম আপনার সাথে যোগাযোগ করবে। ধন্যবাদ, বিদ্যাস্কোপের সাথে থাকুন।";

export const DEFAULT_SMS_TEMPLATE =
  "আপনার রেজিস্ট্রেশন সফল হয়েছে। কোড: {code}, নাম: {name}, সাবজেক্ট: {subject}। ৬–২৪ ঘণ্টার মধ্যে আমাদের টিম যোগাযোগ করবে। বিদ্যাস্কোপের সাথে থাকুন। www.biddyascope.online";

export const DEFAULT_ADMIN_SMS_TEMPLATE =
  "নতুন টিউটর আবেদন ({code})! নাম: {name}, ফোন: {phone}, সাবজেক্ট: {subject}, ধরন: {mode}, এলাকা: {area}। - বিদ্যাস্কোপ";

export const BULKSMSBD_ERROR_CODES: Record<number, string> = {
  202: "SMS Submitted Successfully",
  1002: "Sender ID is not correct or disabled",
  1003: "Required fields missing",
  1005: "BulkSMSBD internal error",
  1006: "Balance validity not available",
  1007: "Balance insufficient",
  1011: "User ID not found",
  1012: "Masking SMS must be sent in Bengali",
  1013: "Sender ID gateway not found for API key",
  1014: "Sender type name not found for API key",
  1015: "No valid gateway found for sender ID",
  1016: "Active price info not found for sender ID",
  1017: "Price info not found for sender ID",
  1018: "Account owner is disabled",
  1019: "Sender price is disabled for this account",
  1020: "Parent account not found",
  1021: "Parent active sender price not found",
  1031: "Account not verified — contact BulkSMSBD administrator",
  1032: "Server IP not whitelisted in BulkSMSBD",
};

const BENGALI_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

const SMS_TIMEOUT_MS = 8000;

/**
 * Normalize a Bangladesh mobile number to 8801XXXXXXXXX or return null if invalid.
 */
export function normalizeBdMobileForSms(raw?: string | null): string | null {
  const input = String(raw || "").trim();
  if (!input) return null;

  const ascii = input.replace(/[০-৯]/g, (ch) => BENGALI_DIGITS[ch] ?? ch);
  const digits = ascii.replace(/\D/g, "");
  if (!digits) return null;

  if (/^01[3-9]\d{8}$/.test(digits)) {
    return `88${digits}`;
  }
  if (/^8801[3-9]\d{8}$/.test(digits)) {
    return digits;
  }
  if (/^1[3-9]\d{8}$/.test(digits)) {
    return `880${digits}`;
  }
  return null;
}

/**
 * Parse a comma/space/slash separated list of Bangladesh mobile numbers into unique 8801XXXXXXXXX numbers.
 */
export function parseBdMobileList(raw?: string | null): string[] {
  const seen = new Set<string>();
  const text = String(raw || "").trim();
  if (!text) return [];

  for (const token of text.split(/[,/;\s]+/)) {
    const normalized = normalizeBdMobileForSms(token);
    if (normalized) {
      seen.add(normalized);
    }
  }
  return Array.from(seen);
}

/**
 * Collect valid, unique Bangladesh mobile recipients from student and guardian phone fields.
 */
export function collectValidSmsRecipients(
  phone?: string | null,
  guardianPhone?: string | null
): string[] {
  const seen = new Set<string>();
  for (const raw of [phone, guardianPhone]) {
    const normalized = normalizeBdMobileForSms(raw);
    if (normalized) {
      seen.add(normalized);
    }
  }
  return Array.from(seen);
}

/**
 * Replace supported template placeholders with registration details.
 */
export function renderSmsTemplate(
  template: string,
  vars: {
    code: string;
    name: string;
    subject: string;
    area: string;
    phone?: string;
    guardianPhone?: string;
    mode?: string;
  }
): string {
  return template
    .replace(/\{code\}/g, vars.code)
    .replace(/\{name\}/g, vars.name)
    .replace(/\{subject\}/g, vars.subject)
    .replace(/\{area\}/g, vars.area)
    .replace(/\{phone\}/g, vars.phone ?? "")
    .replace(/\{guardianPhone\}/g, vars.guardianPhone ?? "")
    .replace(/\{mode\}/g, vars.mode ?? "");
}

/**
 * Mask a secret string keeping only the last 4 characters visible.
 */
export function maskSecret(secret: string): string {
  const trimmed = secret.trim();
  if (!trimmed) return "";
  if (trimmed.length <= 4) return "••••";
  return `${"•".repeat(Math.min(8, trimmed.length - 4))}${trimmed.slice(-4)}`;
}

/**
 * Resolve active SMS configuration from DB first, falling back to Vercel environment variables.
 */
export async function getEffectiveSmsConfig(): Promise<
  SmsConfig & {
    adminAlertEnabled: boolean;
    adminPhone: string;
    adminMessageTemplate: string;
    usingEnvApiKey: boolean;
    usingEnvSenderId: boolean;
  }
> {
  const dbCfg = await getSmsConfig();
  const dbApiKey = (dbCfg?.apiKey || "").trim();
  const dbSenderId = (dbCfg?.senderId || "").trim();
  const envApiKey = (process.env.BULKSMSBD_API_KEY || "").trim();
  const envSenderId = (process.env.BULKSMSBD_SENDER_ID || "").trim();

  const apiKey = dbApiKey || envApiKey;
  const senderId = dbSenderId || envSenderId;
  const enabled =
    typeof dbCfg?.enabled === "boolean"
      ? dbCfg.enabled
      : Boolean(apiKey && senderId);

  const savedStudentTemplate = (dbCfg?.messageTemplate || "").trim();
  const messageTemplate =
    !savedStudentTemplate || savedStudentTemplate === LEGACY_SMS_TEMPLATE
      ? DEFAULT_SMS_TEMPLATE
      : savedStudentTemplate;

  const adminPhone = (
    dbCfg?.adminPhone ||
    process.env.BULKSMSBD_ADMIN_PHONE ||
    ""
  ).trim();
  const adminAlertEnabled =
    typeof dbCfg?.adminAlertEnabled === "boolean"
      ? dbCfg.adminAlertEnabled
      : Boolean(adminPhone);
  const adminMessageTemplate =
    (dbCfg?.adminMessageTemplate || DEFAULT_ADMIN_SMS_TEMPLATE).trim() ||
    DEFAULT_ADMIN_SMS_TEMPLATE;

  return {
    enabled,
    apiKey,
    senderId,
    messageTemplate,
    adminAlertEnabled,
    adminPhone,
    adminMessageTemplate,
    updatedAt: dbCfg?.updatedAt,
    usingEnvApiKey: !dbApiKey && Boolean(envApiKey),
    usingEnvSenderId: !dbSenderId && Boolean(envSenderId),
  };
}

function describeBulkSmsCode(code?: number, fallback?: string): string {
  if (typeof code === "number" && BULKSMSBD_ERROR_CODES[code]) {
    return `${BULKSMSBD_ERROR_CODES[code]} (code ${code})`;
  }
  return fallback || "Unexpected BulkSMSBD response";
}

function parseBulkSmsResponse(rawText: string): {
  responseCode?: number;
  successMessage?: string;
  errorMessage?: string;
  balance?: string;
} {
  try {
    const json = JSON.parse(rawText) as Record<string, unknown>;
    const rawCode = json.response_code;
    const responseCode =
      typeof rawCode === "number"
        ? rawCode
        : typeof rawCode === "string" && rawCode.trim()
        ? Number(rawCode)
        : undefined;
    return {
      responseCode: Number.isFinite(responseCode) ? responseCode : undefined,
      successMessage:
        typeof json.success_message === "string"
          ? json.success_message
          : undefined,
      errorMessage:
        typeof json.error_message === "string" ? json.error_message : undefined,
      balance:
        json.balance !== undefined && json.balance !== null
          ? String(json.balance)
          : undefined,
    };
  } catch {
    return { errorMessage: rawText.slice(0, 200) };
  }
}

/**
 * Send SMS via BulkSMSBD one-to-many POST endpoint.
 */
export async function sendBulkSmsBd(params: {
  apiKey: string;
  senderId: string;
  numbers: string[];
  message: string;
}): Promise<{ ok: boolean; responseCode?: number; message: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SMS_TIMEOUT_MS);

  try {
    const body = new URLSearchParams({
      api_key: params.apiKey,
      type: "text",
      senderid: params.senderId,
      number: params.numbers.join(","),
      message: params.message,
    });

    const res = await fetch("https://bulksmsbd.net/api/smsapi", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
      },
      body: body.toString(),
      signal: controller.signal,
    });

    const text = await res.text();
    const parsed = parseBulkSmsResponse(text);
    const ok = parsed.responseCode === 202;
    const msg = ok
      ? parsed.successMessage || "SMS Submitted Successfully"
      : describeBulkSmsCode(parsed.responseCode, parsed.errorMessage);

    return {
      ok,
      responseCode: parsed.responseCode,
      message: msg,
    };
  } catch (err) {
    const errMsg =
      err instanceof Error && err.name === "AbortError"
        ? "BulkSMSBD request timed out"
        : err instanceof Error
        ? err.message
        : "BulkSMSBD network error";
    return { ok: false, message: errMsg };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Check remaining BulkSMSBD credit balance.
 */
export async function checkBulkSmsBdBalance(apiKey: string): Promise<{
  ok: boolean;
  balance?: string;
  responseCode?: number;
  message: string;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SMS_TIMEOUT_MS);

  try {
    const url = `https://bulksmsbd.net/api/getBalanceApi?api_key=${encodeURIComponent(
      apiKey
    )}`;
    const res = await fetch(url, { method: "GET", signal: controller.signal });
    const text = await res.text();
    const parsed = parseBulkSmsResponse(text);

    if (parsed.balance !== undefined) {
      return {
        ok: true,
        balance: parsed.balance,
        responseCode: parsed.responseCode,
        message: `Current Balance: ${parsed.balance}`,
      };
    }

    return {
      ok: false,
      responseCode: parsed.responseCode,
      message: describeBulkSmsCode(parsed.responseCode, parsed.errorMessage),
    };
  } catch (err) {
    const errMsg =
      err instanceof Error && err.name === "AbortError"
        ? "Balance request timed out"
        : err instanceof Error
        ? err.message
        : "Balance network error";
    return { ok: false, message: errMsg };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Best-effort confirmation SMS to student/guardian and alert SMS to admin right after registration.
 * Never throws so SMS gateway failures never block registration saving.
 */
export async function sendRegistrationSms(application: TutorApplication): Promise<{
  attempted: boolean;
  sent: boolean;
  recipients: string[];
  responseCode?: number;
  reason?: string;
  adminAttempted: boolean;
  adminSent: boolean;
  adminRecipients: string[];
}> {
  try {
    const cfg = await getEffectiveSmsConfig();
    if (!cfg.apiKey || !cfg.senderId) {
      return {
        attempted: false,
        sent: false,
        recipients: [],
        reason: "BulkSMSBD credentials not configured",
        adminAttempted: false,
        adminSent: false,
        adminRecipients: [],
      };
    }

    const vars = {
      code: application.trackingCode,
      name: application.studentName,
      subject: application.subjectName,
      area: application.area,
      phone: application.phone,
      guardianPhone: application.guardianPhone || "-",
      mode: application.studyMode === "group" ? "Group (2-3)" : "Solo",
    };

    const studentRecipients = cfg.enabled
      ? collectValidSmsRecipients(application.phone, application.guardianPhone)
      : [];
    const adminRecipients = cfg.adminAlertEnabled
      ? parseBdMobileList(cfg.adminPhone)
      : [];

    const studentTask =
      studentRecipients.length > 0
        ? sendBulkSmsBd({
            apiKey: cfg.apiKey,
            senderId: cfg.senderId,
            numbers: studentRecipients,
            message: renderSmsTemplate(cfg.messageTemplate, vars),
          })
        : Promise.resolve(null);

    const adminTask =
      adminRecipients.length > 0
        ? sendBulkSmsBd({
            apiKey: cfg.apiKey,
            senderId: cfg.senderId,
            numbers: adminRecipients,
            message: renderSmsTemplate(cfg.adminMessageTemplate, vars),
          })
        : Promise.resolve(null);

    const [studentRes, adminRes] = await Promise.all([studentTask, adminTask]);

    if (studentRes && !studentRes.ok) {
      console.error(
        `BulkSMSBD student SMS failed for ${application.trackingCode}:`,
        studentRes.message
      );
    }
    if (adminRes && !adminRes.ok) {
      console.error(
        `BulkSMSBD admin SMS failed for ${application.trackingCode}:`,
        adminRes.message
      );
    }

    return {
      attempted: Boolean(studentRes),
      sent: Boolean(studentRes?.ok),
      recipients: studentRecipients,
      responseCode: studentRes?.responseCode,
      reason: studentRes && !studentRes.ok ? studentRes.message : undefined,
      adminAttempted: Boolean(adminRes),
      adminSent: Boolean(adminRes?.ok),
      adminRecipients,
    };
  } catch (err) {
    console.error("Unexpected sendRegistrationSms error:", err);
    return {
      attempted: false,
      sent: false,
      recipients: [],
      reason: "Unexpected SMS error",
      adminAttempted: false,
      adminSent: false,
      adminRecipients: [],
    };
  }
}
