"use client";

import Script from "next/script";
import { useCookieConsent } from "./ConsentProvider";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

/**
 * Ensures zero optional analytics scripts load or run until the visitor
 * explicitly grants Analytics cookie consent.
 */
export function AnalyticsGate() {
  const { consent, hasHydrated } = useCookieConsent();

  if (!hasHydrated || !consent?.analytics || !GA_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
        strategy="afterInteractive"
      />
      <Script id="quantalyt-ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
