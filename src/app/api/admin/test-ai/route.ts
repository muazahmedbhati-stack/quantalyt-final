import { NextResponse, type NextRequest } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import {
  readAdminSettings,
  resolveActiveProviderApiKey,
  resolveEnvApiKeyForProvider,
} from "@/lib/admin-store";
import type { AiProviderId, ChatbotGuardrailsConfig } from "@/lib/admin-types";
import { buildGroundedFallbackReply, callConfiguredAiProvider } from "@/lib/ai-gateway";

export const dynamic = "force-dynamic";

const VALID_PROVIDERS = new Set<AiProviderId>([
  "openai",
  "gemini",
  "anthropic",
  "openai_compatible",
]);

export async function POST(req: NextRequest) {
  if (!isRequestAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  let body: {
    prompt?: unknown;
    chatbotOverride?: Partial<ChatbotGuardrailsConfig>;
    testApiKey?: unknown;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const saved = await readAdminSettings();
  const cOv = body.chatbotOverride ?? {};

  const provider: AiProviderId =
    typeof cOv.provider === "string" && VALID_PROVIDERS.has(cOv.provider as AiProviderId)
      ? (cOv.provider as AiProviderId)
      : saved.chatbot.provider;

  const effectiveChatbot: ChatbotGuardrailsConfig = {
    ...saved.chatbot,
    provider,
    model:
      typeof cOv.model === "string" && cOv.model.trim()
        ? cOv.model.trim().slice(0, 120)
        : saved.chatbot.model,
    customBaseUrl:
      typeof cOv.customBaseUrl === "string"
        ? cOv.customBaseUrl.trim().slice(0, 300)
        : saved.chatbot.customBaseUrl,
    systemPrompt:
      typeof cOv.systemPrompt === "string"
        ? cOv.systemPrompt.trim().slice(0, 4000)
        : saved.chatbot.systemPrompt,
    knowledgeBase:
      typeof cOv.knowledgeBase === "string"
        ? cOv.knowledgeBase.trim().slice(0, 6000)
        : saved.chatbot.knowledgeBase,
    temperature:
      typeof cOv.temperature === "number" && Number.isFinite(cOv.temperature)
        ? Math.min(1.5, Math.max(0, cOv.temperature))
        : saved.chatbot.temperature,
    maxOutputTokens:
      typeof cOv.maxOutputTokens === "number" && Number.isFinite(cOv.maxOutputTokens)
        ? Math.min(2048, Math.max(64, Math.round(cOv.maxOutputTokens)))
        : saved.chatbot.maxOutputTokens,
  };

  const rawPrompt =
    typeof body.prompt === "string" && body.prompt.trim()
      ? body.prompt.trim().slice(0, 1000)
      : "Briefly introduce Quantalyt services and tell me how to reach your team on WhatsApp.";

  let apiKey: string | null = null;
  let keySource: "override_input" | "stored_vault" | "env_var" | "none" = "none";

  if (typeof body.testApiKey === "string" && body.testApiKey.trim()) {
    apiKey = body.testApiKey.trim();
    keySource = "override_input";
  } else if (provider === saved.chatbot.provider) {
    const resolved = resolveActiveProviderApiKey(saved);
    apiKey = resolved.apiKey;
    keySource = resolved.source;
  } else {
    const envKey = resolveEnvApiKeyForProvider(provider);
    apiKey = envKey;
    keySource = envKey ? "env_var" : "none";
  }

  const fallbackPreview = buildGroundedFallbackReply(rawPrompt, {
    ...saved,
    chatbot: effectiveChatbot,
  });

  const liveResult = await callConfiguredAiProvider({
    chatbot: effectiveChatbot,
    apiKey,
    messages: [{ role: "user", content: rawPrompt }],
  });

  if (liveResult.ok) {
    return NextResponse.json(
      {
        ok: true,
        mode: "live_ai",
        provider: liveResult.provider,
        model: liveResult.model,
        latencyMs: liveResult.latencyMs,
        keySource,
        reply: liveResult.reply,
        fallbackPreview,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      mode: "provider_error",
      provider: effectiveChatbot.provider,
      model: effectiveChatbot.model,
      latencyMs: liveResult.latencyMs,
      keySource,
      error: liveResult.error,
      fallbackActive: effectiveChatbot.allowLocalFallback,
      fallbackPreview,
    },
    { status: 200, headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
