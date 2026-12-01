import { NextResponse, type NextRequest } from "next/server";
import {
  encryptSecret,
  getAdminAuthConfigStatus,
  isRequestAuthenticated,
  maskApiKey,
} from "@/lib/admin-auth";
import {
  getPersistenceMode,
  readAdminSettings,
  resolveActiveProviderApiKey,
  writeAdminSettings,
} from "@/lib/admin-store";
import {
  getDefaultAdminSettings,
  type AdminStoredSettings,
  type AiProviderId,
  type ChatbotGuardrailsConfig,
  type PopupBannerConfig,
  type PopupFrequency,
  type PopupTargetPages,
  type PopupVariant,
  type SiteFeaturesConfig,
} from "@/lib/admin-types";
import { validateCustomProviderBaseUrl } from "@/lib/ai-gateway";
import { isSafeNavigationHref } from "@/lib/url-safety";

export const dynamic = "force-dynamic";

const VALID_PROVIDERS = new Set<AiProviderId>([
  "openai",
  "gemini",
  "anthropic",
  "openai_compatible",
]);
const VALID_POPUP_VARIANTS = new Set<PopupVariant>(["obsidian_modal", "top_spotlight_bar"]);
const VALID_POPUP_FREQUENCIES = new Set<PopupFrequency>([
  "once_per_session",
  "once_per_day",
  "always_on_refresh",
]);
const VALID_TARGET_PAGES = new Set<PopupTargetPages>(["home_only", "all_pages"]);

function clampNumber(value: unknown, min: number, max: number, fallback: number, int = false): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  const clamped = Math.min(max, Math.max(min, parsed));
  return int ? Math.round(clamped) : Number(clamped.toFixed(2));
}

function cleanText(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, maxLen);
}

function sanitizeSettingsForClient(settings: AdminStoredSettings) {
  return {
    updatedAt: settings.updatedAt,
    popup: settings.popup,
    chatbot: settings.chatbot,
    features: settings.features,
    maskedProviderApiKey: settings.maskedProviderApiKey,
  };
}

function buildAdminAuditSnapshot(settings: AdminStoredSettings) {
  const activeKey = resolveActiveProviderApiKey(settings);
  return {
    auth: getAdminAuthConfigStatus(),
    persistenceMode: getPersistenceMode(),
    keySource: activeKey.source,
    hasActiveAiKey: Boolean(activeKey.apiKey),
    envReadiness: {
      adminPasswordConfigured: Boolean(process.env.ADMIN_PASSWORD?.trim()),
      sessionSecretConfigured: Boolean(process.env.ADMIN_SESSION_SECRET?.trim()),
      upstashConfigured: Boolean(
        process.env.UPSTASH_REDIS_REST_URL?.trim() &&
          process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
      ),
      contactBackendConfigured: Boolean(
        process.env.RESEND_API_KEY?.trim() || process.env.CONTACT_WEBHOOK_URL?.trim()
      ),
      openaiEnvConfigured: Boolean(process.env.OPENAI_API_KEY?.trim()),
      geminiEnvConfigured: Boolean(
        process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim()
      ),
      anthropicEnvConfigured: Boolean(process.env.ANTHROPIC_API_KEY?.trim()),
      openaiCompatibleEnvConfigured: Boolean(
        process.env.OPENAI_COMPATIBLE_API_KEY?.trim() || process.env.GROQ_API_KEY?.trim()
      ),
    },
  };
}

export async function GET(req: NextRequest) {
  if (!isRequestAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const settings = await readAdminSettings();
  return NextResponse.json(
    {
      ok: true,
      settings: sanitizeSettingsForClient(settings),
      audit: buildAdminAuditSnapshot(settings),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

export async function POST(req: NextRequest) {
  if (!isRequestAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  let body: {
    popup?: Partial<PopupBannerConfig>;
    chatbot?: Partial<ChatbotGuardrailsConfig>;
    features?: Partial<SiteFeaturesConfig>;
    newApiKey?: unknown;
    clearApiKey?: unknown;
    resetDefaults?: unknown;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const current = await readAdminSettings();
  if (body.resetDefaults === true) {
    const reset = getDefaultAdminSettings();
    const writeRes = await writeAdminSettings(reset);
    if (!writeRes.ok) {
      return NextResponse.json(
        { ok: false, error: writeRes.error || "Storage backend is read-only.", mode: writeRes.mode },
        { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    return NextResponse.json(
      {
        ok: true,
        settings: sanitizeSettingsForClient(reset),
        audit: buildAdminAuditSnapshot(reset),
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const pIn = body.popup ?? {};
  const cIn = body.chatbot ?? {};
  const fIn = body.features ?? {};

  const ctaHref = cleanText(pIn.primaryCtaHref, current.popup.primaryCtaHref, 300);
  if (!isSafeNavigationHref(ctaHref)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Popup CTA URL must be a relative route starting with `/` or a valid https:// URL.",
      },
      { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const provider: AiProviderId =
    typeof cIn.provider === "string" && VALID_PROVIDERS.has(cIn.provider as AiProviderId)
      ? (cIn.provider as AiProviderId)
      : current.chatbot.provider;

  const customBaseUrl = cleanText(cIn.customBaseUrl, current.chatbot.customBaseUrl, 300);
  if (provider === "openai_compatible" && customBaseUrl) {
    const check = validateCustomProviderBaseUrl(customBaseUrl);
    if (!check.ok) {
      return NextResponse.json(
        { ok: false, error: check.error },
        { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
  }

  const next: AdminStoredSettings = {
    updatedAt: new Date().toISOString(),
    popup: {
      enabled:
        typeof pIn.enabled === "boolean" ? pIn.enabled : current.popup.enabled,
      variant:
        typeof pIn.variant === "string" && VALID_POPUP_VARIANTS.has(pIn.variant as PopupVariant)
          ? (pIn.variant as PopupVariant)
          : current.popup.variant,
      badge: cleanText(pIn.badge, current.popup.badge, 60),
      headline: cleanText(pIn.headline, current.popup.headline, 140) || current.popup.headline,
      description:
        cleanText(pIn.description, current.popup.description, 400) ||
        current.popup.description,
      primaryCtaLabel:
        cleanText(pIn.primaryCtaLabel, current.popup.primaryCtaLabel, 50) ||
        current.popup.primaryCtaLabel,
      primaryCtaHref: ctaHref,
      showWhatsappButton:
        typeof pIn.showWhatsappButton === "boolean"
          ? pIn.showWhatsappButton
          : current.popup.showWhatsappButton,
      delayMs: clampNumber(pIn.delayMs, 0, 15_000, current.popup.delayMs, true),
      frequency:
        typeof pIn.frequency === "string" &&
        VALID_POPUP_FREQUENCIES.has(pIn.frequency as PopupFrequency)
          ? (pIn.frequency as PopupFrequency)
          : current.popup.frequency,
      targetPages:
        typeof pIn.targetPages === "string" &&
        VALID_TARGET_PAGES.has(pIn.targetPages as PopupTargetPages)
          ? (pIn.targetPages as PopupTargetPages)
          : current.popup.targetPages,
    },
    chatbot: {
      enabled:
        typeof cIn.enabled === "boolean" ? cIn.enabled : current.chatbot.enabled,
      botName:
        cleanText(cIn.botName, current.chatbot.botName, 40) || current.chatbot.botName,
      welcomeMessage:
        cleanText(cIn.welcomeMessage, current.chatbot.welcomeMessage, 400) ||
        current.chatbot.welcomeMessage,
      placeholderText:
        cleanText(cIn.placeholderText, current.chatbot.placeholderText, 100) ||
        current.chatbot.placeholderText,
      provider,
      model: cleanText(cIn.model, current.chatbot.model, 120) || current.chatbot.model,
      customBaseUrl,
      systemPrompt: cleanText(cIn.systemPrompt, current.chatbot.systemPrompt, 4000),
      knowledgeBase: cleanText(cIn.knowledgeBase, current.chatbot.knowledgeBase, 6000),
      temperature: clampNumber(cIn.temperature, 0, 1.5, current.chatbot.temperature, false),
      maxOutputTokens: clampNumber(
        cIn.maxOutputTokens,
        64,
        2048,
        current.chatbot.maxOutputTokens,
        true
      ),
      maxPromptChars: clampNumber(
        cIn.maxPromptChars,
        100,
        4000,
        current.chatbot.maxPromptChars,
        true
      ),
      rateLimitPer10Min: clampNumber(
        cIn.rateLimitPer10Min,
        1,
        120,
        current.chatbot.rateLimitPer10Min,
        true
      ),
      showLeadShortcut:
        typeof cIn.showLeadShortcut === "boolean"
          ? cIn.showLeadShortcut
          : current.chatbot.showLeadShortcut,
      allowLocalFallback:
        typeof cIn.allowLocalFallback === "boolean"
          ? cIn.allowLocalFallback
          : current.chatbot.allowLocalFallback,
    },
    features: {
      showFloatingWhatsapp:
        typeof fIn.showFloatingWhatsapp === "boolean"
          ? fIn.showFloatingWhatsapp
          : current.features.showFloatingWhatsapp,
      maintenanceBannerEnabled:
        typeof fIn.maintenanceBannerEnabled === "boolean"
          ? fIn.maintenanceBannerEnabled
          : current.features.maintenanceBannerEnabled,
      maintenanceBannerText: cleanText(
        fIn.maintenanceBannerText,
        current.features.maintenanceBannerText,
        240
      ),
    },
    encryptedProviderApiKey: current.encryptedProviderApiKey,
    maskedProviderApiKey: current.maskedProviderApiKey,
  };

  if (body.clearApiKey === true) {
    delete next.encryptedProviderApiKey;
    delete next.maskedProviderApiKey;
  } else if (typeof body.newApiKey === "string" && body.newApiKey.trim().length > 0) {
    const rawKey = body.newApiKey.trim();
    if (rawKey.length < 8 || rawKey.length > 512) {
      return NextResponse.json(
        { ok: false, error: "Provided API key length looks invalid." },
        { status: 400, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    const encrypted = encryptSecret(rawKey);
    if (!encrypted) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not encrypt API key with current server secret configuration.",
        },
        { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    next.encryptedProviderApiKey = encrypted;
    next.maskedProviderApiKey = maskApiKey(rawKey);
  }

  const writeRes = await writeAdminSettings(next);
  if (!writeRes.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: writeRes.error || "Unable to persist settings.",
        mode: writeRes.mode,
      },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: writeRes.mode,
      settings: sanitizeSettingsForClient(next),
      audit: buildAdminAuditSnapshot(next),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
