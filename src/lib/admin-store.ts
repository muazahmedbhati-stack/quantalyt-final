import fs from "fs/promises";
import path from "path";
import { decryptSecret } from "./admin-auth";
import {
  getDefaultAdminSettings,
  type AdminStoredSettings,
  type AiProviderId,
  type PublicRuntimeConfig,
} from "./admin-types";

const LOCAL_STORE_PATH = path.join(process.cwd(), ".quantalyt-admin.json");
const REDIS_KEY = "quantalyt:admin:settings:v1";

export type PersistenceMode = "upstash_redis" | "local_file" | "readonly_defaults";

function getRedisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() || process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || process.env.KV_REST_API_TOKEN?.trim();
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

export function getPersistenceMode(): PersistenceMode {
  if (getRedisCredentials()) return "upstash_redis";
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return "readonly_defaults";
  }
  return "local_file";
}

function mergeWithDefaults(raw: Partial<AdminStoredSettings> | null | undefined): AdminStoredSettings {
  const base = getDefaultAdminSettings();
  if (!raw || typeof raw !== "object") return base;

  return {
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : base.updatedAt,
    popup: { ...base.popup, ...(raw.popup ?? {}) },
    chatbot: { ...base.chatbot, ...(raw.chatbot ?? {}) },
    features: { ...base.features, ...(raw.features ?? {}) },
    encryptedProviderApiKey: raw.encryptedProviderApiKey,
    maskedProviderApiKey: raw.maskedProviderApiKey,
  };
}

export async function readAdminSettings(): Promise<AdminStoredSettings> {
  const redis = getRedisCredentials();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          return mergeWithDefaults(JSON.parse(json.result) as Partial<AdminStoredSettings>);
        }
      }
    } catch (err) {
      console.warn("[Quantalyt AdminStore] Redis read error:", err instanceof Error ? err.message : "unknown");
    }
    return getDefaultAdminSettings();
  }

  try {
    const content = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    return mergeWithDefaults(JSON.parse(content) as Partial<AdminStoredSettings>);
  } catch {
    return getDefaultAdminSettings();
  }
}

export async function writeAdminSettings(
  next: AdminStoredSettings
): Promise<{ ok: boolean; mode: PersistenceMode; error?: string }> {
  const redis = getRedisCredentials();
  const payload = JSON.stringify(next, null, 2);

  if (redis) {
    try {
      const res = await fetch(`${redis.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redis.token}`,
          "Content-Type": "application/json",
        },
        body: payload,
      });
      if (!res.ok) {
        return {
          ok: false,
          mode: "upstash_redis",
          error: `Upstash Redis/KV write failed with HTTP ${res.status}. Verify UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.`,
        };
      }
      return { ok: true, mode: "upstash_redis" };
    } catch (err) {
      return {
        ok: false,
        mode: "upstash_redis",
        error: err instanceof Error ? err.message : "Failed writing to Redis store.",
      };
    }
  }

  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return {
      ok: false,
      mode: "readonly_defaults",
      error:
        "Serverless production filesystems are read-only. Connect free Upstash Redis / Vercel KV (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) to save admin changes live.",
    };
  }

  try {
    await fs.writeFile(LOCAL_STORE_PATH, payload, "utf8");
    return { ok: true, mode: "local_file" };
  } catch (err) {
    return {
      ok: false,
      mode: "local_file",
      error: err instanceof Error ? err.message : "Unable to write local admin config file.",
    };
  }
}

export function resolveEnvApiKeyForProvider(provider: AiProviderId): string | null {
  switch (provider) {
    case "openai":
      return process.env.OPENAI_API_KEY?.trim() || null;
    case "gemini":
      return process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim() || null;
    case "anthropic":
      return process.env.ANTHROPIC_API_KEY?.trim() || null;
    case "openai_compatible":
      return (
        process.env.GROQ_API_KEY?.trim() ||
        process.env.CUSTOM_AI_API_KEY?.trim() ||
        process.env.OPENAI_API_KEY?.trim() ||
        null
      );
  }
}

export function resolveActiveProviderApiKey(settings: AdminStoredSettings): {
  apiKey: string | null;
  source: "stored_vault" | "env_var" | "none";
} {
  const decrypted = decryptSecret(settings.encryptedProviderApiKey);
  if (decrypted) {
    return { apiKey: decrypted, source: "stored_vault" };
  }
  const envKey = resolveEnvApiKeyForProvider(settings.chatbot.provider);
  if (envKey) {
    return { apiKey: envKey, source: "env_var" };
  }
  return { apiKey: null, source: "none" };
}

export function toPublicRuntimeConfig(settings: AdminStoredSettings): PublicRuntimeConfig {
  const { apiKey } = resolveActiveProviderApiKey(settings);

  return {
    updatedAt: settings.updatedAt,
    popup: settings.popup,
    chatbot: {
      enabled: settings.chatbot.enabled,
      botName: settings.chatbot.botName,
      welcomeMessage: settings.chatbot.welcomeMessage,
      placeholderText: settings.chatbot.placeholderText,
      showLeadShortcut: settings.chatbot.showLeadShortcut,
      maxPromptChars: settings.chatbot.maxPromptChars,
      hasAiBackend: Boolean(apiKey) || settings.chatbot.allowLocalFallback,
    },
    features: settings.features,
  };
}
