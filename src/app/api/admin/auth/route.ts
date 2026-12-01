import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminAuthConfigStatus,
  isRequestAuthenticated,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { checkSlidingRateLimit, extractClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const status = getAdminAuthConfigStatus();
  const authenticated = isRequestAuthenticated(req);

  return NextResponse.json(
    {
      authenticated,
      status,
    },
    {
      headers: { "Cache-Control": "no-store, max-age=0" },
    }
  );
}

export async function POST(req: NextRequest) {
  const ip = extractClientIp(req);
  const limit = checkSlidingRateLimit({
    namespace: "admin_auth",
    key: ip,
    maxRequests: 12,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many login attempts. Wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  }

  let body: { password?: unknown } = {};
  try {
    body = (await req.json()) as { password?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const candidate = typeof body.password === "string" ? body.password : "";
  const status = getAdminAuthConfigStatus();
  if (!status.canAuthenticate) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Production admin authentication is locked until ADMIN_PASSWORD is configured in your environment variables.",
      },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const verification = verifyAdminPassword(candidate);
  if (!verification.ok) {
    return NextResponse.json(
      { ok: false, error: verification.reason || "Invalid passphrase." },
      { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Unable to create admin session token." },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const res = NextResponse.json(
    { ok: true, authenticated: true },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json(
    { ok: true, authenticated: false },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
  return res;
}
