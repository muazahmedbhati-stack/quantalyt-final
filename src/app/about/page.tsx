import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Quantalyt is an AI automation agency and technology studio building voice agents, chatbots, lead systems, and custom AI software.",
  path: "/about",
});

const studioPillars = [
  {
    index: "01",
    title: "Engineering First",
    body: "Reliable APIs, strict validation schemas, and crisp user interfaces rather than brittle prompt wrappers.",
  },
  {
    index: "02",
    title: "Operational Fit",
    body: "Every workflow integrates directly into your telephony, calendars, documentation, and CRM stack.",
  },
  {
    index: "03",
    title: "Ongoing Toolmaking",
    body: "We continuously build and release practical workflow tools inside the Quantalyt AI Lab.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            About Quantalyt
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            An AI Technology Studio Built Around Measurable Utility.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Quantalyt designs and builds voice agents, intelligent chatbots, lead systems, and
            custom AI tools for businesses ready to modernize core operations.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
            {studioPillars.map((pillar) => (
              <div key={pillar.index} className="bg-[#101014] p-7">
                <span className="font-mono-label text-xs text-[#8B2CFF]">{pillar.index}</span>
                <h2 className="mt-3 text-xl font-semibold text-white">{pillar.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/ai-lab"
              className="inline-flex h-10 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white transition-colors hover:border-[#8B2CFF]"
            >
              <span>Explore AI Lab</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center bg-[#8B2CFF] px-5 text-xs font-medium text-white transition-colors hover:bg-[#5B20FF]"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
