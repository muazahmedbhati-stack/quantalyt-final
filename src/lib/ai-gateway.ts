import { siteConfig } from "@/config/site";
import type {
  AdminStoredSettings,
  AiProviderId,
  ChatbotGuardrailsConfig,
} from "./admin-types";

export interface GatewayChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type AiGatewayResult =
  | {
      ok: true;
      reply: string;
      provider: AiProviderId;
      model: string;
      latencyMs: number;
    }
  | {
      ok: false;
      error: string;
      status: number;
      latencyMs: number;
    };

const DEFAULT_TIMEOUT_MS = 15_000;

function isPrivateOrMetadataHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }

  // Block link-local (169.254.0.0/16 cloud metadata) and RFC1918 ranges
  if (/^169\.254\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) {
    return true;
  }
  const match172 = host.match(/^172\.(\d+)\./);
  if (match172) {
    const secondOctet = Number(match172[1]);
    if (secondOctet >= 16 && secondOctet <= 31) return true;
  }
  return false;
}

/**
 * Validates custom OpenAI-compatible base URLs (e.g., Groq, OpenRouter, Together,
 * or local Ollama in dev) while preventing SSRF toward internal metadata endpoints.
 */
export function validateCustomProviderBaseUrl(
  rawUrl: string
): { ok: true; endpointUrl: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  const effective = trimmed || "https://api.groq.com/openai/v1";

  let parsed: URL;
  try {
    parsed = new URL(effective);
  } catch {
    return { ok: false, error: "Custom provider base URL is not a valid URL." };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: "Provider URL must not include embedded credentials." };
  }

  const isLocalDevLoopback =
    process.env.NODE_ENV !== "production" &&
    (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && isLocalDevLoopback)) {
    return {
      ok: false,
      error: "Custom provider base URL must use HTTPS (localhost HTTP allowed only in dev).",
    };
  }

  if (!isLocalDevLoopback && isPrivateOrMetadataHost(parsed.hostname)) {
    return {
      ok: false,
      error: "Private or metadata network hosts are not permitted for provider URLs.",
    };
  }

  const normalizedPath = parsed.pathname.replace(/\/+$/, "");
  const fullEndpoint = normalizedPath.endsWith("/chat/completions")
    ? `${parsed.origin}${normalizedPath}`
    : `${parsed.origin}${normalizedPath}/chat/completions`;

  return { ok: true, endpointUrl: fullEndpoint };
}

function redactSecret(text: string, secret: string): string {
  if (!secret || secret.length < 6) return text;
  return text.split(secret).join("[REDACTED]");
}

function buildSystemInstruction(chatbot: ChatbotGuardrailsConfig): string {
  return [
    `Assistant Name: ${chatbot.botName}`,
    chatbot.systemPrompt.trim(),
    "",
    "Verified Quantalyt Grounding Knowledge:",
    chatbot.knowledgeBase.trim(),
    "",
    "Strict Output Rules:",
    "- Never invent pricing tiers, guaranteed SLA numbers, unreleased features, or internal secrets.",
    "- If the visitor asks to discuss scope, timeline, or quotes, share the verified WhatsApp number (+92 339 7444694) and the /contact page.",
    "- Keep responses concise, structured, and accurate.",
  ].join("\n");
}

async function fetchJsonWithTimeout(
  url: string,
  init: RequestInit,
  secretToRedact: string
): Promise<
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; status: number; error: string }
> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
    const text = await res.text();
    let parsed: Record<string, unknown> = {};
    try {
      parsed = text ? (JSON.parse(text) as Record<string, unknown>) : {};
    } catch {
      parsed = {};
    }

    if (!res.ok) {
      const apiErrObj = parsed.error as Record<string, unknown> | undefined;
      const rawMessage =
        (typeof apiErrObj?.message === "string" && apiErrObj.message) ||
        (typeof parsed.message === "string" && parsed.message) ||
        `Upstream provider returned HTTP ${res.status}.`;
      return {
        ok: false,
        status: res.status >= 400 && res.status < 600 ? res.status : 502,
        error: redactSecret(rawMessage.slice(0, 260), secretToRedact),
      };
    }

    return { ok: true, data: parsed };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return {
        ok: false,
        status: 504,
        error: "AI provider request timed out after 15 seconds.",
      };
    }
    const msg = err instanceof Error ? err.message : "Network request failed.";
    return {
      ok: false,
      status: 502,
      error: redactSecret(msg.slice(0, 220), secretToRedact),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAiFormatEndpoint(params: {
  endpointUrl: string;
  apiKey: string;
  model: string;
  systemInstruction: string;
  messages: GatewayChatMessage[];
  temperature: number;
  maxOutputTokens: number;
}): Promise<{ ok: true; reply: string } | { ok: false; status: number; error: string }> {
  const result = await fetchJsonWithTimeout(
    params.endpointUrl,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${params.apiKey}`,
      },
      body: JSON.stringify({
        model: params.model,
        temperature: params.temperature,
        max_tokens: params.maxOutputTokens,
        messages: [
          { role: "system", content: params.systemInstruction },
          ...params.messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    },
    params.apiKey
  );

  if (!result.ok) return result;
  const choices = result.data.choices as Array<{ message?: { content?: unknown } }> | undefined;
  const content = choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    return { ok: false, status: 502, error: "Provider returned an empty completion." };
  }
  return { ok: true, reply: content.trim() };
}

async function callGeminiEndpoint(params: {
  apiKey: string;
  model: string;
  systemInstruction: string;
  messages: GatewayChatMessage[];
  temperature: number;
  maxOutputTokens: number;
}): Promise<{ ok: true; reply: string } | { ok: false; status: number; error: string }> {
  const cleanModel = params.model.trim().replace(/^models\//, "");
  if (!/^[a-zA-Z0-9._-]+$/.test(cleanModel)) {
    return { ok: false, status: 400, error: "Invalid Gemini model identifier." };
  }

  const endpointUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cleanModel
  )}:generateContent`;

  const result = await fetchJsonWithTimeout(
    endpointUrl,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": params.apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: params.systemInstruction }],
        },
        contents: params.messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        generationConfig: {
          temperature: params.temperature,
          maxOutputTokens: params.maxOutputTokens,
        },
      }),
    },
    params.apiKey
  );

  if (!result.ok) return result;
  const candidates = result.data.candidates as
    | Array<{ content?: { parts?: Array<{ text?: unknown }> } }>
    | undefined;
  const parts = candidates?.[0]?.content?.parts;
  const replyText = Array.isArray(parts)
    ? parts
        .map((p) => (typeof p.text === "string" ? p.text : ""))
        .join("")
        .trim()
    : "";

  if (!replyText) {
    return { ok: false, status: 502, error: "Gemini returned an empty response." };
  }
  return { ok: true, reply: replyText };
}

async function callAnthropicEndpoint(params: {
  apiKey: string;
  model: string;
  systemInstruction: string;
  messages: GatewayChatMessage[];
  temperature: number;
  maxOutputTokens: number;
}): Promise<{ ok: true; reply: string } | { ok: false; status: number; error: string }> {
  const result = await fetchJsonWithTimeout(
    "https://api.anthropic.com/v1/messages",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": params.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: params.model.trim(),
        max_tokens: params.maxOutputTokens,
        temperature: params.temperature,
        system: params.systemInstruction,
        messages: params.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    },
    params.apiKey
  );

  if (!result.ok) return result;
  const contentBlocks = result.data.content as
    | Array<{ type?: unknown; text?: unknown }>
    | undefined;
  const replyText = Array.isArray(contentBlocks)
    ? contentBlocks
        .filter((b) => b.type === "text" && typeof b.text === "string")
        .map((b) => String(b.text))
        .join("\n")
        .trim()
    : "";

  if (!replyText) {
    return { ok: false, status: 502, error: "Anthropic returned an empty response." };
  }
  return { ok: true, reply: replyText };
}

/**
 * Shared upstream LLM gateway used by both `/api/chat` and `/api/admin/test-ai`.
 */
export async function callConfiguredAiProvider(params: {
  chatbot: ChatbotGuardrailsConfig;
  apiKey: string | null;
  messages: GatewayChatMessage[];
}): Promise<AiGatewayResult> {
  const startedAt = Date.now();
  const { chatbot, apiKey, messages } = params;

  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error: `No API key configured for provider "${chatbot.provider}". Add a key in the Admin Vault or deployment environment.`,
      latencyMs: Date.now() - startedAt,
    };
  }

  const trimmedMessages = messages.slice(-10);
  const systemInstruction = buildSystemInstruction(chatbot);
  const model = chatbot.model.trim();

  if (!model) {
    return {
      ok: false,
      status: 400,
      error: "No model name is configured for the selected AI provider.",
      latencyMs: Date.now() - startedAt,
    };
  }

  let response:
    | { ok: true; reply: string }
    | { ok: false; status: number; error: string };

  if (chatbot.provider === "openai") {
    response = await callOpenAiFormatEndpoint({
      endpointUrl: "https://api.openai.com/v1/chat/completions",
      apiKey,
      model,
      systemInstruction,
      messages: trimmedMessages,
      temperature: chatbot.temperature,
      maxOutputTokens: chatbot.maxOutputTokens,
    });
  } else if (chatbot.provider === "openai_compatible") {
    const validatedUrl = validateCustomProviderBaseUrl(chatbot.customBaseUrl);
    if (!validatedUrl.ok) {
      return {
        ok: false,
        status: 400,
        error: validatedUrl.error,
        latencyMs: Date.now() - startedAt,
      };
    }
    response = await callOpenAiFormatEndpoint({
      endpointUrl: validatedUrl.endpointUrl,
      apiKey,
      model,
      systemInstruction,
      messages: trimmedMessages,
      temperature: chatbot.temperature,
      maxOutputTokens: chatbot.maxOutputTokens,
    });
  } else if (chatbot.provider === "gemini") {
    response = await callGeminiEndpoint({
      apiKey,
      model,
      systemInstruction,
      messages: trimmedMessages,
      temperature: chatbot.temperature,
      maxOutputTokens: chatbot.maxOutputTokens,
    });
  } else {
    response = await callAnthropicEndpoint({
      apiKey,
      model,
      systemInstruction,
      messages: trimmedMessages,
      temperature: chatbot.temperature,
      maxOutputTokens: chatbot.maxOutputTokens,
    });
  }

  const latencyMs = Date.now() - startedAt;
  if (!response.ok) {
    return { ok: false, error: response.error, status: response.status, latencyMs };
  }

  return {
    ok: true,
    reply: response.reply,
    provider: chatbot.provider,
    model,
    latencyMs,
  };
}

/**
 * Deterministic verified-facts responder used when no live LLM key is configured
 * or when upstream LLM calls are temporarily unavailable and local fallback is enabled.
 */
export function buildGroundedFallbackReply(
  userMessage: string,
  settings: AdminStoredSettings
): string {
  const q = userMessage.toLowerCase();
  const whatsapp = `${siteConfig.whatsappNumber} (${siteConfig.whatsappLocalNumber})`;

  if (
    /\b(whatsapp|phone|call|number|contact|quote|price|pricing|cost|budget|book|meeting)\b/.test(
      q
    )
  ) {
    return `You can reach Quantalyt directly on WhatsApp at ${whatsapp}, email ${siteConfig.contactEmail}, or submit your project scope at /contact (${siteConfig.bookingUrl}). Every build is scoped transparently around deliverables, timeline, and stack after a short discovery call.`;
  }

  if (/\b(voice|chatbot|whatsapp bot|rag|support bot|conversational)\b/.test(q)) {
    return `Quantalyt engineers knowledge-grounded AI chatbots, RAG support assistants, WhatsApp Business automation bots, and AI voice agents with strict schema and hallucination guardrails. See /services/ai-chatbots-voice-agents or message us on WhatsApp at ${whatsapp} to map your workflow.`;
  }

  if (/\b(automation|workflow|crm|zapier|make|n8n|agentic|lead)\b/.test(q)) {
    return `Our AI Automation systems connect CRMs, inboxes, lead enrichment pipelines, and internal ops tools with deterministic validation and human-in-the-loop controls. Explore /services/ai-automation-agency or book a workflow audit at /contact.`;
  }

  if (/\b(web|website|next|nextjs|react|saas|mvp|ecommerce|shopify|store|portal)\b/.test(q)) {
    return `Quantalyt builds fast, SEO-first Next.js & React websites (/services/web-development-agency), scalable SaaS MVPs (/services/saas-mvp-development), and custom headless/Shopify storefronts (/services/ecommerce-development) with full source-code ownership.`;
  }

  if (
    /\b(pakistan|lahore|karachi|islamabad|rawalpindi|sialkot|gujrat|faisalabad|multan|peshawar|dubai|uae|uk|us|usa|europe|australia)\b/.test(
      q
    )
  ) {
    return `Quantalyt serves businesses across Pakistan—including Lahore, Karachi, Islamabad, Rawalpindi, Sialkot, Gujrat, Faisalabad, Multan, and Peshawar (/locations/pakistan)—as well as international clients in the US, UK, UAE, Europe, and Australia. Message us on WhatsApp at ${whatsapp} to discuss your region and timeline.`;
  }

  if (/^(hi|hello|hey|salam|assalam|aoa)\b/.test(q.trim())) {
    return `Hello! Welcome to Quantalyt. I can help you explore our AI automation workflows, knowledge-grounded chatbots & voice agents, or custom Next.js/SaaS web development. What are you looking to build, or would you like to chat directly on WhatsApp (${whatsapp})?`;
  }

  const kbPreview = settings.chatbot.knowledgeBase
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(" ");

  return `${kbPreview} For custom scoping or live engineering guidance, reach us on WhatsApp at ${whatsapp} or visit /contact.`;
}
