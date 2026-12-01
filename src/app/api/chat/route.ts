import { NextResponse, type NextRequest } from "next/server";
import { readAdminSettings, resolveActiveProviderApiKey } from "@/lib/admin-store";
import {
  buildGroundedFallbackReply,
  callConfiguredAiProvider,
  type GatewayChatMessage,
} from "@/lib/ai-gateway";
import { checkSlidingRateLimit, extractClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const settings = await readAdminSettings();

  if (!settings.chatbot.enabled) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Website chat assistant is currently offline. Message us on WhatsApp at +92 339 7444694 or visit /contact.",
      },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const ip = extractClientIp(req);
  const limit = checkSlidingRateLimit({
    namespace: "public_chat",
    key: ip,
    maxRequests: settings.chatbot.rateLimitPer10Min,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Rate limit reached to protect API quota. Please wait a few minutes or message us directly on WhatsApp (+92 339 7444694).",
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

  let body: {
    message?: unknown;
    messages?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const normalizedMessages: GatewayChatMessage[] = [];
  if (Array.isArray(body.messages)) {
    for (const item of body.messages.slice(-10)) {
      if (
        item &&
        typeof item === "object" &&
        ("role" in item && (item.role === "user" || item.role === "assistant")) &&
        "content" in item &&
        typeof item.content === "string"
      ) {
        const cleaned = item.content.trim();
        if (cleaned) {
          normalizedMessages.push({
            role: item.role,
            content: cleaned.slice(0, settings.chatbot.maxPromptChars),
          });
        }
      }
    }
  } else if (typeof body.message === "string" && body.message.trim()) {
    normalizedMessages.push({
      role: "user",
      content: body.message.trim().slice(0, settings.chatbot.maxPromptChars),
    });
  }

  const lastMessage = normalizedMessages[normalizedMessages.length - 1];
  if (!lastMessage || lastMessage.role !== "user") {
    return NextResponse.json(
      { ok: false, error: "Please enter a message before sending." },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  if (lastMessage.content.length > settings.chatbot.maxPromptChars) {
    return NextResponse.json(
      {
        ok: false,
        error: `Message exceeds maximum length of ${settings.chatbot.maxPromptChars} characters.`,
      },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const resolvedKey = resolveActiveProviderApiKey(settings);

  if (resolvedKey.apiKey) {
    const liveResult = await callConfiguredAiProvider({
      chatbot: settings.chatbot,
      apiKey: resolvedKey.apiKey,
      messages: normalizedMessages,
    });

    if (liveResult.ok) {
      return NextResponse.json(
        {
          ok: true,
          reply: liveResult.reply,
          mode: "live_ai",
          botName: settings.chatbot.botName,
          provider: liveResult.provider,
          model: liveResult.model,
        },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
  }

  if (settings.chatbot.allowLocalFallback) {
    const reply = buildGroundedFallbackReply(lastMessage.content, settings);
    return NextResponse.json(
      {
        ok: true,
        reply,
        mode: "grounded_fallback",
        botName: settings.chatbot.botName,
        provider: "quantalyt-grounded",
        model: "verified-knowledge-base",
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        "AI provider is currently unavailable. Please message us on WhatsApp at +92 339 7444694.",
    },
    { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
