"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { QuantalytLogo } from "@/components/brand/QuantalytLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#24242C]/90 bg-[#050505]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-[#050505]/30 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Quantalyt Home"
          className="flex shrink-0 items-center transition-opacity hover:opacity-85"
        >
          <QuantalytLogo variant="full" size="md" priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  active ? "text-white" : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#8B2CFF]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden h-9 items-center justify-center bg-[#8B2CFF] px-4 text-[13px] font-medium text-white transition-all hover:bg-[#5B20FF] active:scale-[0.98] md:inline-flex"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#24242C] bg-[#101014] text-white transition-colors hover:border-[#A1A1AA] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#24242C] bg-[#050505] md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-h-[calc(100dvh-4rem)] max-w-6xl overflow-y-auto px-4 py-6 sm:px-6"
          >
            <div className="divide-y divide-[#24242C] border-y border-[#24242C]">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between py-3.5 text-base font-medium ${
                    isActive(item.href) ? "text-white" : "text-[#A1A1AA]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive(item.href) && (
                    <span className="h-1.5 w-1.5 bg-[#8B2CFF]" aria-hidden="true" />
                  )}
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex h-11 w-full items-center justify-center bg-[#8B2CFF] px-5 text-sm font-medium text-white transition-colors hover:bg-[#5B20FF]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
