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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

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
          ? "border-b border-[#24242C]/90 bg-[#050505]/88 backdrop-blur-xl"
          : "border-b border-transparent bg-[#050505]/40 backdrop-blur-[3px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Quantalyt Home"
          className="flex min-h-12 shrink-0 items-center transition-opacity duration-200 hover:opacity-85"
        >
          <QuantalytLogo variant="full" size="md" priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#8B2CFF] after:transition-transform after:duration-250 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "text-white after:scale-x-100"
                    : "text-[#A1A1AA] hover:text-white after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="q-btn-primary hidden min-h-10 items-center justify-center bg-[#8B2CFF] px-4 text-[13px] font-medium text-white hover:bg-[#5B20FF] active:scale-[0.98] md:inline-flex"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 items-center justify-center border border-[#24242C] bg-[#101014] text-white transition-colors hover:border-[#A1A1AA] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 transition-transform duration-200" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 transition-transform duration-200" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#5B20FF] via-[#8B2CFF] to-[#C79AFF] transition-opacity duration-200"
        />
      </div>

      {/* Mobile navigation drawer kept directly in DOM for Googlebot Smartphone */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden border-t border-[#24242C] bg-[#050505]">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-h-[calc(100dvh-4rem)] max-w-6xl overflow-y-auto px-4 py-6 sm:px-6"
          >
            <div className="divide-y divide-[#24242C] border-y border-[#24242C]">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-12 items-center justify-between py-3 text-base font-medium transition-colors ${
                    isActive(item.href) ? "text-white" : "text-[#A1A1AA] hover:text-white"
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
                className="q-btn-primary inline-flex min-h-12 w-full items-center justify-center bg-[#8B2CFF] px-5 text-sm font-medium text-white hover:bg-[#5B20FF]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
