"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import type { PublicRuntimeConfig } from "@/lib/admin-types";
import { SiteChatbotWidget } from "./SiteChatbotWidget";
import { WelcomePopupBanner } from "./WelcomePopupBanner";
import { WhatsAppFloatButton } from "./WhatsAppFloatButton";

export function RuntimeSiteOverlays() {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  const [config, setConfig] = useState<PublicRuntimeConfig | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadConfig() {
      try {
        const res = await fetch("/api/public-config", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as PublicRuntimeConfig;
        if (!cancelled) {
          setConfig(data);
        }
      } catch {
        // Keep silent defaults if runtime config cannot be fetched
      }
    }

    void loadConfig();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (isAdminRoute) {
    return null;
  }

  const showWhatsapp = config ? config.features.showFloatingWhatsapp : true;

  return (
    <>
      {config?.features.maintenanceBannerEnabled &&
      config.features.maintenanceBannerText &&
      !bannerDismissed ? (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-[52] flex w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-amber-400/35 bg-[#121014]/95 px-4 py-2.5 text-xs text-amber-100 shadow-2xl backdrop-blur-xl sm:text-sm"
        >
          <div className="flex items-center gap-2.5">
            <Megaphone className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>{config.features.maintenanceBannerText}</span>
          </div>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-amber-200/80 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {config ? <WelcomePopupBanner popup={config.popup} /> : null}
      {showWhatsapp ? <WhatsAppFloatButton /> : null}
      {config ? (
        <SiteChatbotWidget
          chatbot={config.chatbot}
          whatsappButtonVisible={showWhatsapp}
        />
      ) : null}
    </>
  );
}
