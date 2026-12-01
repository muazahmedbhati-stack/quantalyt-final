import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroInteractiveFlow } from "./HeroInteractiveFlow";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505]">
      <div aria-hidden="true" className="q-hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
              Make <span className="q-gradient-text">Intelligence</span> Work For Your Business.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              Intelligent AI systems that automate conversations, capture opportunities, and
              accelerate business growth.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="inline-flex h-11 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white transition-all hover:bg-[#5B20FF] active:scale-[0.98]"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white transition-colors hover:border-[#A1A1AA]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroInteractiveFlow />
          </div>
        </div>
      </div>
    </section>
  );
}
