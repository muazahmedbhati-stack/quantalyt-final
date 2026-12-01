import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroInteractiveFlow } from "./HeroInteractiveFlow";

const coreCapabilities = [
  { code: "01", label: "Voice & Chat Agents" },
  { code: "02", label: "Lead & CRM Pipelines" },
  { code: "03", label: "Custom AI Software" },
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505]">
      <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="q-hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div
              style={{ animationDelay: "40ms" }}
              className="animate-q-enter-up inline-flex items-center gap-2.5 border border-[#24242C] bg-[#101014]/90 px-3 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-q-pulse absolute inline-flex h-full w-full bg-[#8B2CFF]" />
                <span className="relative inline-flex h-2 w-2 bg-[#8B2CFF]" />
              </span>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                AI Automation Agency &amp; Technology Studio
              </span>
            </div>

            <h1
              style={{ animationDelay: "110ms" }}
              className="animate-q-enter-up mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[54px]"
            >
              AI Automation &amp;{" "}
              <span className="q-gradient-text">Web Development</span> Agency For Growth.
            </h1>

            <p
              style={{ animationDelay: "180ms" }}
              className="animate-q-enter-up mt-6 max-w-lg text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]"
            >
              Custom Next.js web development, AI voice agents, grounded chatbots, and workflow
              automation engineered for businesses across Pakistan and global markets.
            </p>

            <div
              style={{ animationDelay: "250ms" }}
              className="animate-q-enter-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/services"
                className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF] active:scale-[0.98]"
              >
                <span>Explore AI &amp; Web Solutions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014]/90 px-6 text-sm font-medium text-white hover:border-[#A1A1AA] hover:bg-[#14141A] active:scale-[0.98]"
              >
                Scope Your Project
              </Link>
            </div>

            <div
              style={{ animationDelay: "320ms" }}
              className="animate-q-enter-up mt-10 grid grid-cols-1 divide-y divide-[#24242C] border border-[#24242C] bg-[#101014]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {coreCapabilities.map((item) => (
                <div key={item.code} className="px-3.5 py-3">
                  <div className="font-mono-label text-[10px] text-[#8B2CFF]">{item.code}</div>
                  <div className="mt-1 text-xs font-medium text-white/90">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-q-enter-up lg:col-span-6"
          >
            <HeroInteractiveFlow />
          </div>
        </div>
      </div>
    </section>
  );
}
