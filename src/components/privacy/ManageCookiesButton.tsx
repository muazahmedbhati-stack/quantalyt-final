"use client";

import { SlidersHorizontal } from "lucide-react";
import { useCookieConsent } from "./ConsentProvider";

export function ManageCookiesButton() {
  const { openPreferences } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex h-10 items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-xs font-medium text-white transition-colors hover:bg-[#5B20FF] cursor-pointer"
    >
      <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Manage Cookie Preferences</span>
    </button>
  );
}
