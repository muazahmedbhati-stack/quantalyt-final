import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "quantalyt_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 12; // 12 hours

// In development only, derive a consistent local-workspace secret so Turbopack/HMR
// route bundles verify the same session cookie across SSR pages and API handlers.
function getDevFallbackSecret(): string {
  return crypto
    .createHash("sha256")
    .update(`quantalyt-dev-session:${process.cwd()}`)
    .digest("hex");
}

export interface AdminAuthConfigStatus {
  isProduction: boolean;
  hasAdminPassword: boolean;
  hasExplicitSessionSecret: boolean;
  canAuthenticate: boolean;
  usingDevFallback: boolean;
}

export function getAdminAuthConfigStatus(): AdminAuthConfigStatus {
  const isProduction = process.env.NODE_ENV === "production";
  const hasAdminPassword = Boolean(process.env.ADMIN_PASSWORD?.trim());
  const hasExplicitSessionSecret = Boolean(process.env.ADMIN_SESSION_SECRET?.trim());
  const usingDevFallback = !isProduction && !hasAdminPassword;

  return {
    isProduction,
    hasAdminPassword,
    hasExplicitSessionSecret,
    canAuthenticate: isProduction ? hasAdminPassword : true,
    usingDevFallback,
  };
}

function getSigningSecret(): string | null {
  const configured =
    process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_PASSWORD?.trim();
  if (configured) {
    return crypto.createHash("sha256").update(`quantalyt-key:${configured}`).digest("hex");
  }
  if (process.env.NODE_ENV !== "production") {
    return getDevFallbackSecret();
  }
  return null;
}

export function verifyAdminPassword(candidate: string): {
  ok: boolean;
  reason?: string;
} {
  const status = getAdminAuthConfigStatus();
  if (!status.canAuthenticate) {
    return {
      ok: false,
      reason:
        "ADMIN_PASSWORD is not configured in server environment variables. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET before using /admin in production.",
    };
  }

  // Local development convenience only when ADMIN_PASSWORD is not yet set in .env.local
  if (status.usingDevFallback) {
    if (candidate === "quantalyt-local-dev") {
      return { ok: true };
    }
    return { ok: false, reason: "Invalid local development password." };
  }

  const expected = process.env.ADMIN_PASSWORD?.trim() ?? "";
  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  if (crypto.timingSafeEqual(a, b)) {
    return { ok: true };
  }
  return { ok: false, reason: "Invalid administrator password." };
}

export function createSessionToken(): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;

  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = Buffer.from(JSON.stringify({ exp, nonce })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      exp?: number;
    };
    if (typeof parsed.exp !== "number") return false;
    return parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function isRequestAuthenticated(req: NextRequest): boolean {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function isServerComponentAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function encryptSecret(plaintext: string): string | null {
  const secretHex = getSigningSecret();
  if (!secretHex) return null;

  const key = Buffer.from(secretHex.slice(0, 64), "hex");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function decryptSecret(ciphertext: string | undefined): string | null {
  if (!ciphertext) return null;
  const secretHex = getSigningSecret();
  if (!secretHex) return null;

  const parts = ciphertext.split(".");
  if (parts.length !== 3) return null;

  try {
    const key = Buffer.from(secretHex.slice(0, 64), "hex");
    const iv = Buffer.from(parts[0], "base64url");
    const tag = Buffer.from(parts[1], "base64url");
    const data = Buffer.from(parts[2], "base64url");
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

export function maskApiKey(key: string): string {
  const trimmed = key.trim();
  if (trimmed.length <= 8) return "••••••••";
  return `${trimmed.slice(0, 4)}••••${trimmed.slice(-4)}`;
}
