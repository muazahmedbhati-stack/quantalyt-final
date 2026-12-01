import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuantalytLogo } from "@/components/brand/QuantalytLogo";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
      >
        <QuantalytLogo variant="symbol" size="lg" className="h-[320px] w-[320px] sm:h-[380px] sm:w-[380px]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(139,44,255,0.14),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 flex h-11 w-11 items-center justify-center border border-[#24242C] bg-[#101014]">
          <QuantalytLogo variant="symbol" size="sm" />
        </div>

        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          Have Something Ambitious in Mind?
        </h2>

        <p className="mt-4 text-base text-[#A1A1AA] sm:text-lg">
          Let&apos;s turn your next idea into something intelligent.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-7 text-sm font-medium text-white transition-all hover:bg-[#5B20FF] active:scale-[0.98]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
