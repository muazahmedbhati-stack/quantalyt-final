"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type SocialChannel } from "@/config/site";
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
        className="inline-flex items-center gap-1 text-[13px] text-[#A1A1AA] transition-colors hover:text-white"
      >
        <span>{channel.label}</span>
        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
      </a>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setShowNote((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-[13px] text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
        aria-expanded={showNote}
      >
        <span>{channel.label}</span>
      </button>
      {showNote && (
        <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
          {channel.placeholderNote}.{" "}
          <Link href="/contact" className="text-[#A1A1AA] underline underline-offset-2 hover:text-white">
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
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link href="/" aria-label="Quantalyt Home" className="inline-flex items-center">
              <QuantalytLogo variant="full" size="sm" />
            </Link>
            <p className="mt-3.5 max-w-xs text-[13px] leading-relaxed text-[#A1A1AA]">
              {siteConfig.positioning}
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Navigation
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13px]">
              <li>
                <Link href="/services" className="text-[#A1A1AA] transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#A1A1AA] transition-colors hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/ai-lab" className="text-[#A1A1AA] transition-colors hover:text-white">
                  AI Lab
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#A1A1AA] transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#A1A1AA] transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Services
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13px]">
              <li>
                <Link
                  href="/services#ai-voice-agents"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  AI Voice Agents
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ai-chatbots"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  AI Chatbots
                </Link>
              </li>
              <li>
                <Link
                  href="/services#lead-generation"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Lead Generation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#custom-ai-tools"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Custom AI Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Social
            </h3>
            <ul className="mt-3.5 space-y-2">
              {siteConfig.socialChannels.map((channel) => (
                <li key={channel.id}>
                  <SocialChannelItem channel={channel} />
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Legal
            </h3>
            <ul className="mt-3.5 space-y-2 text-[13px]">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="text-left text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#24242C] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="font-mono-label text-[11px]">{siteConfig.availabilityText}</p>
        </div>
      </div>
    </footer>
  );
}
