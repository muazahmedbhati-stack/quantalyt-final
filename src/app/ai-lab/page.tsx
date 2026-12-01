import { FlaskConical } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { aiLabTools } from "@/data/ai-lab";
import { AiLabDirectoryClient } from "@/components/ai-lab/AiLabDirectoryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: "AI Lab",
  description:
    "Explore Quantalyt AI Lab: a searchable directory of interactive AI utilities, architecture planners, qualification rubrics, and workflow tools.",
  path: "/ai-lab",
});

export default function AiLabPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quantalyt AI Lab</span>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Explore What We&apos;re Building.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            Practical interactive utilities, diagnostics, and workflow tools published directly by
            our engineering team.
          </p>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AiLabDirectoryClient tools={aiLabTools} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
