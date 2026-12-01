import { NextRequest, NextResponse } from "next/server";

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateMap = new Map<string, RateEntry>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;

const VALID_SERVICES = new Set([
  "ai-voice-agents",
  "ai-chatbots",
  "lead-generation",
  "custom-ai-tools",
  "multiple",
]);

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateMap.get(ip);

  if (!existing || now > existing.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_MAX_REQUESTS;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Malformed request payload." },
      { status: 400 }
    );
  }

  // Spam protection 1: Honeypot field check
  const honeypot = sanitizeText(body.companyFax, 100);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_REJECTED", message: "Submission rejected by anti-spam protection." },
      { status: 400 }
    );
  }

  // Spam protection 2: Form interaction timing check (must take >= 1.2s)
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (!startedAt || Date.now() - startedAt < 1200) {
    return NextResponse.json(
      {
        ok: false,
        code: "SUBMISSION_TOO_FAST",
        message: "Please review your inquiry fields before submitting.",
      },
      { status: 400 }
    );
  }

  // Spam protection 3: Rate limit per IP
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many inquiry attempts. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  // Input validation
  const fullName = sanitizeText(body.fullName, 100);
  const businessEmail = sanitizeText(body.businessEmail, 160).toLowerCase();
  const companyWebsite = sanitizeText(body.companyWebsite, 160);
  const serviceRequired = sanitizeText(body.serviceRequired, 60);
  const projectDescription = sanitizeText(body.projectDescription, 2500);

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!isValidEmail(businessEmail)) {
    fieldErrors.businessEmail = "Please enter a valid business email address.";
  }
  if (!VALID_SERVICES.has(serviceRequired)) {
    fieldErrors.serviceRequired = "Please select a valid service category.";
  }
  if (projectDescription.length < 20) {
    fieldErrors.projectDescription =
      "Please share at least 20 characters describing your workflow or objectives.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Quantalyt <onboarding@resend.dev>";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();

  const hasResendConfig = Boolean(resendApiKey && recipientEmail);
  const hasWebhookConfig = Boolean(webhookUrl);

  // Never pretend a submission succeeded if no backend destination is configured.
  if (!hasResendConfig && !hasWebhookConfig) {
    console.warn("[Quantalyt Contact] Submission attempted without configured delivery backend.");
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message:
          "Inquiry delivery is not yet configured on this server. Configure RESEND_API_KEY + CONTACT_RECIPIENT_EMAIL or CONTACT_WEBHOOK_URL in environment variables.",
      },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toISOString();
  const payload = {
    fullName,
    businessEmail,
    companyWebsite: companyWebsite || null,
    serviceRequired,
    projectDescription,
    submittedAt,
    source: "quantalyt.com/contact",
  };

  try {
    if (hasWebhookConfig && webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers["X-Quantalyt-Secret"] = webhookSecret;
      }
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      if (!webhookRes.ok) {
        throw new Error(`Webhook delivery returned ${webhookRes.status}`);
      }
    }

    if (hasResendConfig && resendApiKey && recipientEmail) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: businessEmail,
          subject: `[Quantalyt Inquiry] ${fullName} — ${serviceRequired}`,
          text: [
            `New Quantalyt Inquiry`,
            ``,
            `Full Name: ${fullName}`,
            `Business Email: ${businessEmail}`,
            `Company / Website: ${companyWebsite || "Not provided"}`,
            `Service Required: ${serviceRequired}`,
            `Submitted At: ${submittedAt}`,
            ``,
            `Project Description:`,
            projectDescription,
          ].join("\n"),
        }),
      });
      if (!emailRes.ok) {
        throw new Error(`Resend API returned ${emailRes.status}`);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your inquiry has been delivered to the Quantalyt team.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Quantalyt Contact] Delivery failure:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "We could not complete inquiry delivery right now. Please verify your server integration settings or try again shortly.",
      },
      { status: 502 }
    );
  }
}
