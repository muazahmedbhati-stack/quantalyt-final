"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type SocialChannel } from "@/config/site";
import { serviceHubs } from "@/data/service-hubs";
import { pakistanCities } from "@/data/locations";
import { QuantalytLogo } from "@/components/brand/QuantalytLogo";
import { useCookieConsent } from "@/components/privacy/ConsentProvider";

function SocialChannelItem({ channel }: { channel: SocialChannel }) {
  const [showNote, setShowNote] = useState(false);

  if (channel.href) {
    return (
      <a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-8 items-center gap-1 text-[13px] text-[#A1A1AA] transition-colors hover:text-white"
      >
        <span>{channel.label}</span>
        <ArrowUpRight
          className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setShowNote((prev) => !prev)}
        className="inline-flex min-h-8 items-center gap-1.5 text-[13px] text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
        aria-expanded={showNote}
      >
        <span>{channel.label}</span>
      </button>
      {showNote && (
        <p className="animate-q-panel-swap mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
          {channel.placeholderNote}.{" "}
          <Link href="/contact" className="text-white underline underline-offset-2 hover:text-[#C79AFF]">
            Contact
          </Link>
        </p>
      )}
    </div>
  );
}

export function SiteFooter() {
  const { openPreferences } = useCookieConsent();

  return (
    <footer className="border-t border-[#24242C] bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              aria-label="Quantalyt Home"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <QuantalytLogo variant="full" size="sm" />
            </Link>
            <p className="mt-3.5 max-w-xs text-[13px] leading-relaxed text-[#A1A1AA]">
              {siteConfig.positioning}
            </p>
            <p className="mt-4 font-mono-label text-[11px] text-[#A1A1AA]">
              Serving Pakistan (PKT, UTC+5) &amp; Global Teams (US, UK, UAE, EU, AU)
            </p>
          </div>

          {/* Commercial Service Hubs */}
          <div className="col-span-1 md:col-span-3">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
              AI &amp; Web Services
            </h2>
            <ul className="mt-3.5 space-y-1 text-sm">
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                >
                  All AI &amp; Web Services
                </Link>
              </li>
              {serviceHubs.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/services/${hub.slug}`}
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    {hub.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pakistan City Hubs */}
          <div className="col-span-1 md:col-span-3">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
              Pakistan &amp; Regional Hubs
            </h2>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <li className="col-span-2">
                <Link
                  href="/locations"
                  className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                >
                  All Regions Directory
                </Link>
              </li>
              <li className="col-span-2">
                <Link
                  href="/locations/pakistan"
                  className="inline-flex min-h-10 items-center font-medium text-white transition-all duration-200 hover:translate-x-0.5 hover:text-[#C79AFF]"
                >
                  Pakistan Overview
                </Link>
              </li>
              {pakistanCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/locations/${city.slug}`}
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    {city.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio, Social & Legal */}
          <div className="col-span-2 grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-1 md:gap-6">
            <div>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                Proof, Journal &amp; Legal
              </h2>
              <ul className="mt-3.5 space-y-1 text-sm">
                <li>
                  <Link
                    href="/case-studies"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Engineering Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Selected Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-lab"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Quantalyt AI Lab
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    About Quantalyt
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Contact &amp; Booking
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="inline-flex min-h-10 items-center text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openPreferences}
                    className="inline-flex min-h-10 items-center text-left text-[#A1A1AA] transition-all duration-200 hover:translate-x-0.5 hover:text-white cursor-pointer"
                  >
                    Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                Direct &amp; Social
              </h2>
              <ul className="mt-3 space-y-1">
                {siteConfig.whatsappUrl && (
                  <li>
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-8 items-center gap-1.5 text-[13px] font-medium text-white transition-colors hover:text-[#25D366]"
                    >
                      <span>WhatsApp Me ({siteConfig.whatsappLocalNumber})</span>
                      <ArrowUpRight
                        className="h-3 w-3 text-[#25D366] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )}
                {siteConfig.socialChannels.map((channel) => (
                  <li key={channel.id}>
                    <SocialChannelItem channel={channel} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#24242C] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="inline-flex items-center gap-2 font-mono-label text-[11px] text-[#A1A1AA]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-q-pulse absolute inline-flex h-full w-full bg-[#8B2CFF]" />
              <span className="relative inline-flex h-2 w-2 bg-[#8B2CFF]" />
            </span>
            <span>{siteConfig.availabilityText}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
