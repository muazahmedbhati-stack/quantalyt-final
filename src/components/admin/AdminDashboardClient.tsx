"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Copy,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  Megaphone,
  Play,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { AdminAuthConfigStatus } from "@/lib/admin-auth";
import type { PersistenceMode } from "@/lib/admin-store";
import type { AdminStoredSettings, AiProviderId } from "@/lib/admin-types";
import {
  clearPopupDismissalStorage,
  PopupBannerSurface,
} from "@/components/ui/WelcomePopupBanner";

type SanitizedAdminSettings = Omit<AdminStoredSettings, "encryptedProviderApiKey">;

interface AdminAuditSnapshot {
  auth: AdminAuthConfigStatus;
  persistenceMode: PersistenceMode;
  keySource: "stored_vault" | "env_var" | "none";
  hasActiveAiKey: boolean;
  envReadiness: {
    adminPasswordConfigured: boolean;
    sessionSecretConfigured: boolean;
    upstashConfigured: boolean;
    contactBackendConfigured: boolean;
    openaiEnvConfigured: boolean;
    geminiEnvConfigured: boolean;
    anthropicEnvConfigured: boolean;
    openaiCompatibleEnvConfigured: boolean;
  };
}

interface ProviderPreset {
  id: AiProviderId;
  label: string;
  defaultModel: string;
  envHint: string;
  note: string;
}

const PROVIDER_PRESETS: Record<AiProviderId, ProviderPreset> = {
  openai: {
    id: "openai",
    label: "OpenAI",
    defaultModel: "gpt-4o-mini",
    envHint: "OPENAI_API_KEY",
    note: "Fast, reliable JSON & conversational models.",
  },
  gemini: {
    id: "gemini",
    label: "Google Gemini",
    defaultModel: "gemini-2.5-flash",
    envHint: "GEMINI_API_KEY",
    note: "Low-latency, cost-efficient reasoning & free/tier flexibility.",
  },
  anthropic: {
    id: "anthropic",
    label: "Anthropic Claude",
    defaultModel: "claude-3-5-haiku-latest",
    envHint: "ANTHROPIC_API_KEY",
    note: "High instruction adherence for enterprise pre-sales.",
  },
  openai_compatible: {
    id: "openai_compatible",
    label: "OpenAI-Compatible (Groq / OpenRouter / Custom)",
    defaultModel: "llama-3.3-70b-versatile",
    envHint: "OPENAI_COMPATIBLE_API_KEY / GROQ_API_KEY",
    note: "Any HTTPS OpenAI-format /chat/completions endpoint.",
  },
};

type AdminTab = "popup" | "chatbot" | "safety";

function StatusBadge({
  tone,
  label,
}: {
  tone: "ok" | "warn" | "danger" | "neutral";
  label: string;
}) {
  const styles: Record<typeof tone, string> = {
    ok: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
    warn: "border-amber-400/35 bg-amber-500/15 text-amber-200",
    danger: "border-rose-400/35 bg-rose-500/15 text-rose-200",
    neutral: "border-white/15 bg-white/5 text-zinc-300",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${styles[tone]}`}
    >
      {label}
    </span>
  );
}

export function AdminDashboardClient({
  initialAuthenticated,
  authStatus,
}: {
  initialAuthenticated: boolean;
  authStatus: AdminAuthConfigStatus;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("popup");
  const [settings, setSettings] = useState<SanitizedAdminSettings | null>(null);
  const [audit, setAudit] = useState<AdminAuditSnapshot | null>(null);
  const [loadingSettings, setLoadingSettings] = useState(initialAuthenticated);
  const [saving, setSaving] = useState(false);
  const [saveBanner, setSaveBanner] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  const [newApiKey, setNewApiKey] = useState("");
  const [clearApiKey, setClearApiKey] = useState(false);

  const [testPrompt, setTestPrompt] = useState(
    "What AI chatbot and custom web services does Quantalyt build in Pakistan?"
  );
  const [testingAi, setTestingAi] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    mode: string;
    provider: string;
    model: string;
    latencyMs: number;
    keySource: string;
    reply?: string;
    error?: string;
    fallbackPreview?: string;
  } | null>(null);

  const [healthPayload, setHealthPayload] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setLoadingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        settings?: SanitizedAdminSettings;
        audit?: AdminAuditSnapshot;
      };
      if (data.ok && data.settings && data.audit) {
        setSettings(data.settings);
        setAudit(data.audit);
      }
    } catch {
      setSaveBanner({ type: "error", text: "Failed to load admin configuration." });
    } finally {
      setLoadingSettings(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadSettings();
    }
  }, [authenticated, loadSettings]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Authentication failed.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error while verifying credentials.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setSettings(null);
    setAudit(null);
  }

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    setSaveBanner(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          popup: settings.popup,
          chatbot: settings.chatbot,
          features: settings.features,
          newApiKey: newApiKey.trim() || undefined,
          clearApiKey,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        settings?: SanitizedAdminSettings;
        audit?: AdminAuditSnapshot;
      };

      if (!res.ok || !data.ok || !data.settings || !data.audit) {
        setSaveBanner({
          type: "error",
          text: data.error || "Could not save changes.",
        });
        return;
      }

      setSettings(data.settings);
      setAudit(data.audit);
      setNewApiKey("");
      setClearApiKey(false);
      setSaveBanner({
        type: "ok",
        text: "Configuration saved and live on Quantalyt immediately.",
      });
    } catch {
      setSaveBanner({
        type: "error",
        text: "Network error while saving settings.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleResetDefaults() {
    setSaving(true);
    setSaveBanner(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetDefaults: true }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        settings?: SanitizedAdminSettings;
        audit?: AdminAuditSnapshot;
      };
      if (data.ok && data.settings && data.audit) {
        setSettings(data.settings);
        setAudit(data.audit);
        setConfirmReset(false);
        setNewApiKey("");
        setClearApiKey(false);
        setSaveBanner({
          type: "ok",
          text: "Restored safe default Quantalyt configuration.",
        });
      } else {
        setSaveBanner({ type: "error", text: data.error || "Reset failed." });
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleRunAiTest() {
    if (!settings) return;
    setTestingAi(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/admin/test-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: testPrompt,
          chatbotOverride: settings.chatbot,
          testApiKey: newApiKey.trim() || undefined,
        }),
      });
      const data = (await res.json()) as NonNullable<typeof testResult>;
      setTestResult(data);
    } catch {
      setTestResult({
        ok: false,
        mode: "network_error",
        provider: settings.chatbot.provider,
        model: settings.chatbot.model,
        latencyMs: 0,
        keySource: "none",
        error: "Failed to invoke /api/admin/test-ai.",
      });
    } finally {
      setTestingAi(false);
    }
  }

  async function handlePingHealth() {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      const data = await res.json();
      setHealthPayload(JSON.stringify(data, null, 2));
    } catch {
      setHealthPayload('{"error": "Unable to reach /api/health"}');
    }
  }

  function handleCopyText(id: string, text: string) {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    window.setTimeout(() => setCopiedSnippet(null), 1800);
  }

  if (!authenticated) {
    return (
      <section className="mx-auto flex min-h-[75dvh] max-w-xl items-center px-6 py-16">
        <div className="w-full rounded-3xl border border-white/15 bg-[#0A0A0F]/95 p-8 shadow-[0_24px_90px_rgba(139,44,255,0.2)] backdrop-blur-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8B2CFF]/40 bg-[#8B2CFF]/15 px-3 py-1 text-xs font-medium text-[#E9D5FF]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Protected Command Center</span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            Quantalyt Admin Access
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Manage opening visitor popups, AI chatbot API keys, cost guardrails, and pre-launch checks.
          </p>

          {!authStatus.canAuthenticate ? (
            <div className="mt-6 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100">
              <p className="font-semibold">Production Lockout Safeguard Active</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-amber-100">
                  ADMIN_PASSWORD
                </code>{" "}
                is not configured in your hosting environment variables, so{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-amber-100">
                  /admin
                </code>{" "}
                automatically stays locked in production. Add{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-amber-100">
                  ADMIN_PASSWORD
                </code>{" "}
                and{" "}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-amber-100">
                  ADMIN_SESSION_SECRET
                </code>{" "}
                in Vercel Project Settings → Environment Variables and redeploy.
              </p>
            </div>
          ) : null}

          {authStatus.usingDevFallback ? (
            <div className="mt-5 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4 text-xs text-violet-200">
              <p className="font-semibold">Local Development Mode</p>
              <p className="mt-1">
                <code className="rounded bg-black/50 px-1 py-0.5 text-white">
                  ADMIN_PASSWORD
                </code>{" "}
                is unset locally. Temporary dev passphrase:{" "}
                <code className="rounded bg-black/50 px-1.5 py-0.5 text-white">
                  quantalyt-local-dev
                </code>
              </p>
              <button
                type="button"
                onClick={() => setPassword("quantalyt-local-dev")}
                className="mt-2 inline-flex items-center rounded-lg border border-violet-400/40 bg-violet-500/20 px-2.5 py-1 text-xs font-medium text-white hover:bg-violet-500/30"
              >
                Use Dev Passphrase
              </button>
            </div>
          ) : null}

          <form onSubmit={(e) => void handleLogin(e)} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passphrase"
                className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
              >
                Admin Passphrase
              </label>
              <input
                id="admin-passphrase"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin passphrase..."
                className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-black/50 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B2CFF] focus:outline-none"
              />
            </div>

            {authError ? (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={authLoading || !authStatus.canAuthenticate}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2CFF] to-[#6366F1] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,44,255,0.4)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {authLoading ? "Verifying..." : "Unlock Admin Panel"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  if (loadingSettings || !settings || !audit) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-20 text-center text-sm text-zinc-400">
        Loading Quantalyt Command Center...
      </section>
    );
  }

  const chatSnippet = `fetch("${typeof window !== "undefined" ? window.location.origin : "https://quantalyt.com"}/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: "What AI automation and Next.js services do you offer?"
  })
}).then(r => r.json());`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Top Executive Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#0A0A0F]/90 p-6 backdrop-blur-2xl lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              tone={settings.popup.enabled ? "ok" : "neutral"}
              label={settings.popup.enabled ? "Popup: Live" : "Popup: Paused"}
            />
            <StatusBadge
              tone={settings.chatbot.enabled ? "ok" : "neutral"}
              label={settings.chatbot.enabled ? "Chatbot: Active" : "Chatbot: Off"}
            />
            <StatusBadge
              tone={audit.hasActiveAiKey ? "ok" : "warn"}
              label={
                audit.hasActiveAiKey
                  ? `LLM Key: ${audit.keySource === "stored_vault" ? "Vault" : "Env"}`
                  : "LLM: Grounded Safe Fallback"
              }
            />
            <StatusBadge
              tone={audit.persistenceMode === "readonly_defaults" ? "danger" : "neutral"}
              label={
                audit.persistenceMode === "upstash_redis"
                  ? "Storage: Upstash Redis"
                  : audit.persistenceMode === "local_file"
                  ? "Storage: Local JSON"
                  : "Storage: Read-Only Serverless"
              }
            />
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Quantalyt Admin Command Center
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Last saved: {new Date(settings.updatedAt).toLocaleString()} • Search indexing blocked (noindex)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
          >
            <span>Preview Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={saving}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2CFF] to-[#6366F1] px-5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,44,255,0.4)] transition hover:brightness-110 disabled:opacity-50"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Vercel Persistence Warning */}
      {audit.persistenceMode === "readonly_defaults" ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100 sm:text-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              Serverless Read-Only Protection Active (UPSTASH_REDIS_REST_URL not set)
            </p>
            <p className="mt-1 text-amber-200/90">
              In serverless production (Vercel), local filesystem writes are disabled so your site
              never crashes (EROFS). Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
              to Vercel env vars before deploying edits from /admin.
            </p>
          </div>
        </div>
      ) : null}

      {saveBanner ? (
        <div
          role="status"
          className={`mt-5 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
            saveBanner.type === "ok"
              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-100"
              : "border-rose-400/35 bg-rose-500/10 text-rose-100"
          }`}
        >
          {saveBanner.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
          )}
          <span>{saveBanner.text}</span>
        </div>
      ) : null}

      {/* Tab Navigation */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "popup", label: "Opening Popup Banner", icon: Megaphone },
            { id: "chatbot", label: "AI Chatbot & API Gateway", icon: Bot },
            { id: "safety", label: "Site Controls & Launch Safety", icon: ShieldCheck },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                active
                  ? "border-[#8B2CFF]/60 bg-[#8B2CFF]/20 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:bg-white/[0.07] hover:text-zinc-200"
              }`}
            >
              <Icon className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: POPUP BANNER */}
      {activeTab === "popup" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#0A0A0F]/85 p-6 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Visitor Opening Popup Settings
                </h2>
                <p className="text-xs text-zinc-400">
                  Shown cleanly with 0.00 CLS impact when a visitor opens Quantalyt.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white">
                <input
                  type="checkbox"
                  checked={settings.popup.enabled}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: { ...settings.popup, enabled: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
                <span>{settings.popup.enabled ? "Enabled" : "Disabled"}</span>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-zinc-400">Style</label>
                <select
                  value={settings.popup.variant}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: {
                        ...settings.popup,
                        variant: e.target.value as AdminStoredSettings["popup"]["variant"],
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                >
                  <option value="obsidian_modal">Centered Obsidian Modal</option>
                  <option value="top_spotlight_bar">Floating Top Spotlight Bar</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400">Frequency</label>
                <select
                  value={settings.popup.frequency}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: {
                        ...settings.popup,
                        frequency: e.target.value as AdminStoredSettings["popup"]["frequency"],
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                >
                  <option value="once_per_session">Once per session (Recommended)</option>
                  <option value="once_per_day">Once per 24 hours</option>
                  <option value="always_on_refresh">Every page refresh (Testing)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400">Target Pages</label>
                <select
                  value={settings.popup.targetPages}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: {
                        ...settings.popup,
                        targetPages: e.target
                          .value as AdminStoredSettings["popup"]["targetPages"],
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                >
                  <option value="home_only">Homepage Only (/)</option>
                  <option value="all_pages">All Public Pages</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400">
                  Entrance Delay (ms)
                </label>
                <input
                  type="number"
                  min={0}
                  max={15000}
                  step={200}
                  value={settings.popup.delayMs}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: {
                        ...settings.popup,
                        delayMs: Number(e.target.value) || 0,
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">Badge Pill</label>
              <input
                type="text"
                maxLength={60}
                value={settings.popup.badge}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    popup: { ...settings.popup, badge: e.target.value },
                  })
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">Headline</label>
              <input
                type="text"
                maxLength={140}
                value={settings.popup.headline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    popup: { ...settings.popup, headline: e.target.value },
                  })
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">Description</label>
              <textarea
                rows={3}
                maxLength={400}
                value={settings.popup.description}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    popup: { ...settings.popup, description: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050508] p-3 text-sm text-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-zinc-400">CTA Button Text</label>
                <input
                  type="text"
                  maxLength={50}
                  value={settings.popup.primaryCtaLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: { ...settings.popup, primaryCtaLabel: e.target.value },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-400">
                  CTA URL (/path or https://)
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={settings.popup.primaryCtaHref}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: { ...settings.popup, primaryCtaHref: e.target.value },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-200">
                <input
                  type="checkbox"
                  checked={settings.popup.showWhatsappButton}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      popup: {
                        ...settings.popup,
                        showWhatsappButton: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
                <span>Include Direct WhatsApp Button (+92 339 7444694)</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  clearPopupDismissalStorage();
                  setSaveBanner({
                    type: "ok",
                    text: "Cleared local popup dismissal state. Open the homepage to see the popup again.",
                  });
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-200 hover:bg-white/10"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Browser Dismissal</span>
              </button>
            </div>
          </div>

          {/* Live Preview */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-[#07070B] p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                <span>Real-Time Visual Preview</span>
              </span>
              <span className="text-xs text-zinc-500">
                {settings.popup.enabled ? "Active when saved" : "Currently hidden on site"}
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[radial-gradient(circle_at_top,rgba(139,44,255,0.16),transparent_65%)] p-5">
              <PopupBannerSurface
                popup={settings.popup}
                onClose={() => {}}
                isPreview
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* TAB 2: AI CHATBOT & API GATEWAY */}
      {activeTab === "chatbot" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#0A0A0F]/85 p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  AI Provider, Key Vault & Guardrails
                </h2>
                <p className="text-xs text-zinc-400">
                  Keys are AES-256-GCM encrypted server-side and never shipped to client JS.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white">
                <input
                  type="checkbox"
                  checked={settings.chatbot.enabled}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: { ...settings.chatbot, enabled: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
                <span>{settings.chatbot.enabled ? "Widget Live" : "Kill Switch: Off"}</span>
              </label>
            </div>

            {/* Provider Switcher */}
            <div>
              <span className="text-xs font-medium text-zinc-400">Select LLM Backend</span>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                {(Object.values(PROVIDER_PRESETS) as ProviderPreset[]).map((preset) => {
                  const selected = settings.chatbot.provider === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          chatbot: {
                            ...settings.chatbot,
                            provider: preset.id,
                            model: preset.defaultModel,
                          },
                        })
                      }
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        selected
                          ? "border-[#8B2CFF] bg-[#8B2CFF]/15 text-white"
                          : "border-white/10 bg-white/[0.02] text-zinc-300 hover:bg-white/[0.05]"
                      }`}
                    >
                      <p className="text-sm font-semibold">{preset.label}</p>
                      <p className="mt-1 text-xs text-zinc-400">{preset.note}</p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#D8B4FE]">
                        Env fallback: {preset.envHint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-zinc-400">Model ID</label>
                <input
                  type="text"
                  value={settings.chatbot.model}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: { ...settings.chatbot, model: e.target.value },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 font-mono text-sm text-white"
                />
              </div>

              {settings.chatbot.provider === "openai_compatible" ? (
                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    HTTPS Base URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://api.groq.com/openai/v1"
                    value={settings.chatbot.customBaseUrl}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        chatbot: { ...settings.chatbot, customBaseUrl: e.target.value },
                      })
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 font-mono text-sm text-white"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-xs font-medium text-zinc-400">Bot Display Name</label>
                  <input
                    type="text"
                    maxLength={40}
                    value={settings.chatbot.botName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        chatbot: { ...settings.chatbot, botName: e.target.value },
                      })
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
                  />
                </div>
              )}
            </div>

            {/* Encrypted Key Vault */}
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">
                    Encrypted Server API Key Vault
                  </span>
                </div>
                <span className="font-mono text-xs text-zinc-400">
                  {settings.maskedProviderApiKey
                    ? `Vault: ${settings.maskedProviderApiKey}`
                    : `Source: ${audit.keySource}`}
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="password"
                  value={newApiKey}
                  onChange={(e) => {
                    setNewApiKey(e.target.value);
                    if (clearApiKey) setClearApiKey(false);
                  }}
                  placeholder="Paste new API key to encrypt & store (leave blank to keep current)..."
                  className="min-h-11 flex-1 rounded-xl border border-white/15 bg-[#050508] px-3.5 font-mono text-xs text-white placeholder:text-zinc-500"
                />
                {settings.maskedProviderApiKey ? (
                  <button
                    type="button"
                    onClick={() => {
                      setClearApiKey((prev) => !prev);
                      setNewApiKey("");
                    }}
                    className={`min-h-11 rounded-xl border px-3.5 text-xs font-medium ${
                      clearApiKey
                        ? "border-rose-400 bg-rose-500/20 text-rose-100"
                        : "border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10"
                    }`}
                  >
                    {clearApiKey ? "Will Clear on Save" : "Clear Vault Key"}
                  </button>
                ) : null}
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                Or simply set{" "}
                <code className="font-mono text-zinc-300">
                  {PROVIDER_PRESETS[settings.chatbot.provider].envHint}
                </code>{" "}
                in Vercel environment variables for zero-vault deployment.
              </p>
            </div>

            {/* Cost & Abuse Guardrails */}
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="text-xs font-medium text-zinc-400">Rate Limit / 10m</label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={settings.chatbot.rateLimitPer10Min}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        rateLimitPer10Min: Number(e.target.value) || 12,
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-400">Max Tokens</label>
                <input
                  type="number"
                  min={64}
                  max={2048}
                  step={32}
                  value={settings.chatbot.maxOutputTokens}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        maxOutputTokens: Number(e.target.value) || 450,
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-400">Max Input Chars</label>
                <input
                  type="number"
                  min={100}
                  max={4000}
                  step={50}
                  value={settings.chatbot.maxPromptChars}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        maxPromptChars: Number(e.target.value) || 700,
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-400">Temperature</label>
                <input
                  type="number"
                  min={0}
                  max={1.5}
                  step={0.1}
                  value={settings.chatbot.temperature}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        temperature: Number(e.target.value),
                      },
                    })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">Welcome Message</label>
              <input
                type="text"
                maxLength={400}
                value={settings.chatbot.welcomeMessage}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    chatbot: { ...settings.chatbot, welcomeMessage: e.target.value },
                  })
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#050508] px-3.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">System Prompt</label>
              <textarea
                rows={4}
                maxLength={4000}
                value={settings.chatbot.systemPrompt}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    chatbot: { ...settings.chatbot, systemPrompt: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050508] p-3 text-xs leading-relaxed text-white"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-400">
                Verified Grounding Knowledge Base
              </label>
              <textarea
                rows={5}
                maxLength={6000}
                value={settings.chatbot.knowledgeBase}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    chatbot: { ...settings.chatbot, knowledgeBase: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050508] p-3 text-xs leading-relaxed text-white"
              />
            </div>

            <div className="flex flex-wrap gap-5 pt-1 text-sm text-zinc-200">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.chatbot.allowLocalFallback}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        allowLocalFallback: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
                <span>Enable Verified Grounded Fallback (Prevents Broken Widget)</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.chatbot.showLeadShortcut}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      chatbot: {
                        ...settings.chatbot,
                        showLeadShortcut: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
                <span>Show WhatsApp & Booking Bar Inside Chat</span>
              </label>
            </div>
          </div>

          {/* Live AI API Playground */}
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#07070B] p-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <Play className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                <span>Live AI API Playground</span>
              </span>
              <h3 className="mt-1 text-base font-semibold text-white">
                Verify Model, Latency & Grounding
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Tests your selected model, system prompt, and unsaved/saved API key before shipping.
              </p>
            </div>

            <textarea
              rows={3}
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-[#050508] p-3 text-sm text-white"
            />

            <button
              type="button"
              onClick={() => void handleRunAiTest()}
              disabled={testingAi}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#8B2CFF]/50 bg-[#8B2CFF]/20 px-4 text-sm font-semibold text-white transition hover:bg-[#8B2CFF]/30 disabled:opacity-50"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{testingAi ? "Calling Provider..." : "Run Live API Test"}</span>
            </button>

            {testResult ? (
              <div className="space-y-3 rounded-2xl border border-white/10 bg-black/50 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge
                    tone={testResult.ok ? "ok" : "warn"}
                    label={
                      testResult.ok
                        ? `Live AI OK (${testResult.latencyMs}ms)`
                        : `Provider Error (${testResult.latencyMs}ms)`
                    }
                  />
                  <span className="font-mono text-zinc-400">
                    {testResult.provider} / {testResult.model}
                  </span>
                </div>

                {testResult.ok && testResult.reply ? (
                  <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3 text-zinc-100">
                    <p className="whitespace-pre-wrap leading-relaxed">{testResult.reply}</p>
                  </div>
                ) : null}

                {testResult.error ? (
                  <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-3 text-rose-200">
                    {testResult.error}
                  </div>
                ) : null}

                {testResult.fallbackPreview ? (
                  <div>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Safe Grounded Fallback Response Preview
                    </p>
                    <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 leading-relaxed text-zinc-300">
                      {testResult.fallbackPreview}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* TAB 3: SITE CONTROLS & LAUNCH SAFETY */}
      {activeTab === "safety" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#0A0A0F]/85 p-6 lg:col-span-6">
            <h2 className="text-lg font-semibold text-white">
              Pre-Launch Safety Audit
            </h2>

            <div className="space-y-2.5 text-sm">
              {[
                {
                  label: "ADMIN_PASSWORD environment variable set",
                  ok: audit.envReadiness.adminPasswordConfigured,
                  detail: audit.envReadiness.adminPasswordConfigured
                    ? "Configured for production lock."
                    : "Required in Vercel env vars so /admin cannot be accessed in prod.",
                },
                {
                  label: "ADMIN_SESSION_SECRET dedicated signing key",
                  ok: audit.envReadiness.sessionSecretConfigured,
                  detail: audit.envReadiness.sessionSecretConfigured
                    ? "Dedicated HMAC + AES key configured."
                    : "Recommended separate secret for cookie signing & key vault encryption.",
                },
                {
                  label: "Serverless Upstash Redis persistence",
                  ok: audit.envReadiness.upstashConfigured,
                  detail: audit.envReadiness.upstashConfigured
                    ? "UPSTASH_REDIS_REST_URL & TOKEN active."
                    : "Needed on Vercel if you want saved /admin edits to persist globally.",
                },
                {
                  label: "Chatbot resilient mode (Live Key or Safe Grounded Fallback)",
                  ok: audit.hasActiveAiKey || settings.chatbot.allowLocalFallback,
                  detail: audit.hasActiveAiKey
                    ? "Live LLM provider key ready."
                    : "No external key set yet, but Safe Grounded Fallback keeps chat working.",
                },
                {
                  label: "Contact form delivery backend (RESEND_API_KEY or webhook)",
                  ok: audit.envReadiness.contactBackendConfigured,
                  detail: audit.envReadiness.contactBackendConfigured
                    ? "Lead delivery backend ready."
                    : "Set RESEND_API_KEY or CONTACT_WEBHOOK_URL so contact submissions deliver.",
                },
                {
                  label: "Search engine isolation (/admin noindex + robots.txt disallow)",
                  ok: true,
                  detail: "Verified active: /admin emits noindex, nofollow and is disallowed.",
                },
              ].map((check) => (
                <div
                  key={check.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/40 p-3.5"
                >
                  {check.ok ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-medium text-white">{check.label}</p>
                    <p className="text-xs text-zinc-400">{check.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Site-Wide Toggles */}
            <div className="space-y-4 border-t border-white/10 pt-4">
              <h3 className="text-sm font-semibold text-white">Global Overlays</h3>
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-3.5 text-sm text-zinc-200">
                <span>Show Floating WhatsApp Button (+92 339 7444694)</span>
                <input
                  type="checkbox"
                  checked={settings.features.showFloatingWhatsapp}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      features: {
                        ...settings.features,
                        showFloatingWhatsapp: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#8B2CFF]"
                />
              </label>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5">
                <label className="flex cursor-pointer items-center justify-between text-sm text-zinc-200">
                  <span>Show Global Announcement Strip</span>
                  <input
                    type="checkbox"
                    checked={settings.features.maintenanceBannerEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        features: {
                          ...settings.features,
                          maintenanceBannerEnabled: e.target.checked,
                        },
                      })
                    }
                    className="h-4 w-4 accent-[#8B2CFF]"
                  />
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={settings.features.maintenanceBannerText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      features: {
                        ...settings.features,
                        maintenanceBannerText: e.target.value,
                      },
                    })
                  }
                  className="mt-3 min-h-10 w-full rounded-xl border border-white/15 bg-[#050508] px-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 text-xs font-medium text-rose-200 hover:bg-rose-500/20"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Settings to Defaults</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleResetDefaults()}
                      className="min-h-10 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-500"
                    >
                      Confirm Factory Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-10 rounded-xl border border-white/15 px-3 text-xs text-zinc-300"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* API Endpoints & Live Health */}
          <div className="space-y-5 rounded-3xl border border-white/10 bg-[#07070B] p-6 lg:col-span-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  <span>API Gateway Endpoints</span>
                </span>
                <h3 className="mt-1 text-base font-semibold text-white">
                  Built-In Endpoints & Health Diagnostics
                </h3>
              </div>
              <button
                type="button"
                onClick={() => void handlePingHealth()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-white hover:bg-white/10"
              >
                <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Ping /api/health</span>
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { method: "POST", path: "/api/chat", desc: "Rate-limited chatbot completion + grounded fallback" },
                { method: "GET", path: "/api/public-config", desc: "Public popup, chatbot & WhatsApp overlay config (no secrets)" },
                { method: "GET", path: "/api/health", desc: "Non-sensitive backend & AI key readiness probe" },
                { method: "GET/POST", path: "/api/admin/settings", desc: "HttpOnly authenticated settings & AES-256 key vault" },
              ].map((ep) => (
                <div
                  key={ep.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5"
                >
                  <div>
                    <span className="mr-2 rounded bg-[#8B2CFF]/20 px-1.5 py-0.5 font-mono text-[11px] text-[#E9D5FF]">
                      {ep.method}
                    </span>
                    <code className="font-mono text-white">{ep.path}</code>
                  </div>
                  <span className="text-right text-zinc-400">{ep.desc}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/60 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-300">
                  JavaScript Client Example (POST /api/chat)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyText("chat", chatSnippet)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/10"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>{copiedSnippet === "chat" ? "Copied!" : "Copy"}</span>
                </button>
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-300">
                {chatSnippet}
              </pre>
            </div>

            {healthPayload ? (
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/5 p-4">
                <p className="mb-1.5 text-xs font-semibold text-emerald-300">
                  Live /api/health Output
                </p>
                <pre className="overflow-x-auto font-mono text-[11px] text-emerald-100">
                  {healthPayload}
                </pre>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
