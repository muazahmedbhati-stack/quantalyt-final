"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { useCookieConsent } from "./ConsentProvider";

export function CookieConsentBanner() {
  const {
    consent,
    isBannerVisible,
    isPreferencesOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useCookieConsent();

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    if (isPreferencesOpen) {
      setAnalyticsEnabled(consent?.analytics ?? false);
      setMarketingEnabled(consent?.marketing ?? false);
    }
  }, [isPreferencesOpen, consent]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isBannerVisible && !isPreferencesOpen) {
    return null;
  }

  return (
    <>
      {isBannerVisible && (
        <aside
          aria-label="Cookie consent"
          role="dialog"
          aria-live="polite"
          className="animate-q-banner-in fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl border border-[#24242C] bg-[#101014]/95 p-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:p-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/70 to-transparent"
          />
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#24242C] bg-[#050505] text-[#8B2CFF]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-sm font-semibold tracking-tight text-white">
                  We value your privacy.
                </h2>
                <Link
                  href="/cookie-policy"
                  className="text-xs text-[#A1A1AA] underline decoration-[#24242C] underline-offset-4 transition-colors hover:text-white"
                >
                  Cookie Policy
                </Link>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                Quantalyt uses essential cookies to keep this website working. With your permission,
                we may also use optional cookies to improve your experience.
              </p>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="q-btn-primary inline-flex min-h-12 items-center justify-center bg-[#8B2CFF] px-4 text-xs font-medium text-white hover:bg-[#5B20FF] active:scale-[0.98] sm:min-h-10 cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#050505] px-4 text-xs font-medium text-white hover:border-[#A1A1AA] sm:min-h-10 cursor-pointer"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 border border-[#24242C] bg-transparent px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF]/50 hover:text-white sm:min-h-10 cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Customize Preferences
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <div className="animate-q-banner-in relative w-full max-w-lg border border-[#24242C] bg-[#101014] p-6 shadow-2xl shadow-black/80">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/70 to-transparent"
            />
            <div className="flex items-start justify-between gap-4 border-b border-[#24242C] pb-4">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Privacy Controls
                </p>
                <h2
                  id="cookie-preferences-title"
                  className="mt-1 text-lg font-semibold tracking-tight text-white"
                >
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
                className="flex h-8 w-8 items-center justify-center border border-[#24242C] text-[#A1A1AA] transition-colors hover:border-[#A1A1AA] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
              Manage which cookie categories Quantalyt may store on your browser. Optional cookies
              remain inactive unless explicitly enabled below.
            </p>

            <div className="mt-5 divide-y divide-[#24242C] border border-[#24242C] bg-[#050505]">
              {/* 1. Essential */}
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">1. Essential Cookies</span>
                    <span className="border border-[#24242C] bg-[#101014] px-2 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      Always active
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Required for navigation, security, form protection, and storing your consent
                    choice.
                  </p>
                </div>
                <div
                  aria-label="Essential cookies always active"
                  className="mt-1 flex h-5 w-9 shrink-0 items-center justify-end border border-[#5B20FF] bg-[#5B20FF]/30 px-0.5"
                >
                  <span className="h-3.5 w-3.5 bg-white" />
                </div>
              </div>

              {/* 2. Analytics */}
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <label htmlFor="toggle-analytics" className="text-sm font-medium text-white">
                    2. Analytics Cookies
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Optional telemetry to understand aggregated page performance and improve
                    navigation.
                  </p>
                </div>
                <button
                  id="toggle-analytics"
                  type="button"
                  role="switch"
                  aria-checked={analyticsEnabled}
                  onClick={() => setAnalyticsEnabled((prev) => !prev)}
                  className={`relative mt-1 flex h-5 w-9 shrink-0 items-center border px-0.5 transition-colors duration-200 cursor-pointer ${
                    analyticsEnabled
                      ? "border-[#8B2CFF] bg-[#8B2CFF]"
                      : "border-[#24242C] bg-[#101014]"
                  }`}
                >
                  <span
                    className={`h-3.5 w-3.5 bg-white transition-transform duration-200 ${
                      analyticsEnabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* 3. Marketing */}
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <label htmlFor="toggle-marketing" className="text-sm font-medium text-white">
                    3. Marketing Cookies
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Optional attribution cookies used only if campaign measurement tools are
                    configured.
                  </p>
                </div>
                <button
                  id="toggle-marketing"
                  type="button"
                  role="switch"
                  aria-checked={marketingEnabled}
                  onClick={() => setMarketingEnabled((prev) => !prev)}
                  className={`relative mt-1 flex h-5 w-9 shrink-0 items-center border px-0.5 transition-colors duration-200 cursor-pointer ${
                    marketingEnabled
                      ? "border-[#8B2CFF] bg-[#8B2CFF]"
                      : "border-[#24242C] bg-[#101014]"
                  }`}
                >
                  <span
                    className={`h-3.5 w-3.5 bg-white transition-transform duration-200 ${
                      marketingEnabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="q-btn-secondary inline-flex h-9 items-center justify-center border border-[#24242C] bg-[#050505] px-4 text-xs font-medium text-white hover:border-[#A1A1AA] cursor-pointer"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="q-btn-secondary inline-flex h-9 items-center justify-center border border-[#24242C] bg-[#050505] px-4 text-xs font-medium text-white hover:border-[#A1A1AA] cursor-pointer"
                >
                  Accept All
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  savePreferences({
                    analytics: analyticsEnabled,
                    marketing: marketingEnabled,
                  })
                }
                className="q-btn-primary inline-flex h-9 items-center justify-center bg-[#8B2CFF] px-5 text-xs font-medium text-white hover:bg-[#5B20FF] cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
