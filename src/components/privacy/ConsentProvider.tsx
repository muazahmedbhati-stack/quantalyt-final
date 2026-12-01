"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface CookieConsentState {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: number;
}

interface ConsentContextValue {
  consent: CookieConsentState | null;
  hasHydrated: boolean;
  isBannerVisible: boolean;
  isPreferencesOpen: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (prefs: { analytics: boolean; marketing: boolean }) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const STORAGE_KEY = "quantalyt_cookie_consent";
const COOKIE_NAME = "quantalyt_consent";
const CONSENT_VERSION = 1;

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

function persistConsent(state: CookieConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }

  try {
    const encoded = encodeURIComponent(
      JSON.stringify({
        v: state.version,
        a: state.analytics ? 1 : 0,
        m: state.marketing ? 1 : 0,
      })
    );
    const maxAge = 60 * 60 * 24 * 180; // 180 days
    const secureFlag =
      typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_NAME}=${encoded}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write restrictions
  }
}

function readStoredConsent(): CookieConsentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
      if (
        parsed &&
        parsed.version === CONSENT_VERSION &&
        typeof parsed.analytics === "boolean" &&
        typeof parsed.marketing === "boolean"
      ) {
        return {
          essential: true,
          analytics: parsed.analytics,
          marketing: parsed.marketing,
          updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
          version: CONSENT_VERSION,
        };
      }
    }
  } catch {
    // Fallback to cookie if localStorage unavailable
  }

  try {
    const cookies = document.cookie.split(";").map((c) => c.trim());
    const match = cookies.find((c) => c.startsWith(`${COOKIE_NAME}=`));
    if (match) {
      const rawVal = decodeURIComponent(match.slice(COOKIE_NAME.length + 1));
      const parsed = JSON.parse(rawVal) as { v?: number; a?: number; m?: number };
      if (parsed && parsed.v === CONSENT_VERSION) {
        return {
          essential: true,
          analytics: parsed.a === 1,
          marketing: parsed.m === 1,
          updatedAt: new Date().toISOString(),
          version: CONSENT_VERSION,
        };
      }
    }
  } catch {
    // Ignore malformed cookies
  }

  return null;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    setConsent(stored);
    setHasHydrated(true);
  }, []);

  const commit = useCallback((analytics: boolean, marketing: boolean) => {
    const next: CookieConsentState = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    setConsent(next);
    persistConsent(next);
    setIsPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => commit(true, true), [commit]);
  const rejectOptional = useCallback(() => commit(false, false), [commit]);
  const savePreferences = useCallback(
    ({ analytics, marketing }: { analytics: boolean; marketing: boolean }) =>
      commit(analytics, marketing),
    [commit]
  );

  const openPreferences = useCallback(() => setIsPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setIsPreferencesOpen(false), []);

  const isBannerVisible = hasHydrated && consent === null && !isPreferencesOpen;

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasHydrated,
        isBannerVisible,
        isPreferencesOpen,
        acceptAll,
        rejectOptional,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within a ConsentProvider");
  }
  return ctx;
}
