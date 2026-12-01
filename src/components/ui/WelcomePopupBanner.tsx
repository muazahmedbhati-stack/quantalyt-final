"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { PopupBannerConfig } from "@/lib/admin-types";
import { sanitizeNavigationHref } from "@/lib/url-safety";

const SESSION_KEY = "quantalyt_welcome_popup_session";
const DAY_KEY = "quantalyt_welcome_popup_day_until";

export function clearPopupDismissalStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(DAY_KEY);
  } catch {
    // Ignore storage errors in hardened/private contexts
  }
}

function recordDismissal(frequency: PopupBannerConfig["frequency"]): void {
  if (typeof window === "undefined") return;
  try {
    if (frequency === "once_per_session") {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } else if (frequency === "once_per_day") {
      const tomorrow = Date.now() + 24 * 60 * 60 * 1000;
      window.localStorage.setItem(DAY_KEY, String(tomorrow));
    }
  } catch {
    // Ignore storage errors
  }
}

function shouldSuppressForFrequency(frequency: PopupBannerConfig["frequency"]): boolean {
  if (typeof window === "undefined") return true;
  if (frequency === "always_on_refresh") return false;
  try {
    if (frequency === "once_per_session") {
      return window.sessionStorage.getItem(SESSION_KEY) === "1";
    }
    if (frequency === "once_per_day") {
      const raw = window.localStorage.getItem(DAY_KEY);
      if (!raw) return false;
      const until = Number(raw);
      return Number.isFinite(until) && until > Date.now();
    }
  } catch {
    return false;
  }
  return false;
}

function CtaActionLink({
  href,
  label,
  onNavigate,
}: {
  href: string;
  label: string;
  onNavigate?: () => void;
}) {
  const safeHref = sanitizeNavigationHref(href, "/contact");
  const isExternal = /^https?:\/\//i.test(safeHref);
  const className =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B2CFF] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,44,255,0.45)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]";

  if (isExternal) {
    return (
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={safeHref} onClick={onNavigate} className={className}>
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

function WhatsappCtaLink({ label, compact = false }: { label: string; compact?: boolean }) {
  if (!siteConfig.whatsappUrl) return null;
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 font-medium text-emerald-200 transition hover:bg-emerald-500/25 ${
        compact ? "gap-1.5 px-4 py-2 text-sm" : "gap-2 px-5 py-2.5 text-sm"
      }`}
    >
      <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/**
 * Shared visual surface used both for live visitor display and inside the Admin preview.
 */
export function PopupBannerSurface({
  popup,
  onClose,
  isPreview = false,
}: {
  popup: PopupBannerConfig;
  onClose: () => void;
  isPreview?: boolean;
}) {
  if (popup.variant === "top_spotlight_bar") {
    return (
      <div
        role={isPreview ? undefined : "dialog"}
        aria-label={popup.headline}
        className="relative overflow-hidden rounded-2xl border border-[#8B2CFF]/40 bg-[#0B0B10]/95 p-4 text-white shadow-[0_20px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:px-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A855F7] to-transparent"
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 pr-8 sm:pr-0">
            {popup.badge ? (
              <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-[#8B2CFF]/40 bg-[#8B2CFF]/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#D8B4FE]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {popup.badge}
              </span>
            ) : null}
            <p className="text-sm font-semibold text-white sm:text-base">{popup.headline}</p>
            <p className="mt-0.5 text-xs text-zinc-300 sm:text-sm">{popup.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <CtaActionLink
              href={popup.primaryCtaHref}
              label={popup.primaryCtaLabel}
              onNavigate={isPreview ? undefined : onClose}
            />
            {popup.showWhatsappButton ? (
              <WhatsappCtaLink label="WhatsApp" compact />
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close promotional banner"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role={isPreview ? undefined : "dialog"}
      aria-modal={isPreview ? undefined : "true"}
      aria-label={popup.headline}
      className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0F]/95 p-6 text-white shadow-[0_30px_110px_rgba(139,44,255,0.28)] backdrop-blur-2xl sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#8B2CFF]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A855F7]/80 to-transparent"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Close popup"
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      {popup.badge ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B2CFF]/40 bg-[#8B2CFF]/15 px-3 py-1 text-xs font-medium tracking-wide text-[#E9D5FF]">
          <Sparkles className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
          {popup.badge}
        </span>
      ) : null}

      <h2 className="mt-4 pr-8 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem] sm:leading-tight">
        {popup.headline}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
        {popup.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <CtaActionLink
          href={popup.primaryCtaHref}
          label={popup.primaryCtaLabel}
          onNavigate={isPreview ? undefined : onClose}
        />
        {popup.showWhatsappButton ? (
          <WhatsappCtaLink label={`WhatsApp ${siteConfig.whatsappLocalNumber}`} />
        ) : null}
      </div>

      <p className="mt-5 border-t border-white/10 pt-3 text-xs text-zinc-400">
        Direct engineering consulting across Pakistan (Lahore, Karachi, Islamabad, Sialkot) & global markets.
      </p>
    </div>
  );
}

export function WelcomePopupBanner({ popup }: { popup: PopupBannerConfig }) {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    recordDismissal(popup.frequency);
  }, [popup.frequency]);

  useEffect(() => {
    if (!popup.enabled) {
      setVisible(false);
      return;
    }
    if (pathname.startsWith("/admin")) {
      setVisible(false);
      return;
    }
    if (popup.targetPages === "home_only" && pathname !== "/") {
      setVisible(false);
      return;
    }
    if (shouldSuppressForFrequency(popup.frequency)) {
      return;
    }

    const delay = Math.max(0, Math.min(15_000, popup.delayMs));
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [popup.enabled, popup.delayMs, popup.frequency, popup.targetPages, pathname]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  if (!visible) return null;

  if (popup.variant === "top_spotlight_bar") {
    return (
      <div className="fixed inset-x-4 top-20 z-[55] mx-auto max-w-4xl animate-in fade-in slide-in-from-top-3 duration-300">
        <PopupBannerSurface popup={popup} onClose={dismiss} />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <PopupBannerSurface popup={popup} onClose={dismiss} />
    </div>
  );
}
