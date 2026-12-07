import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

const ABOUT_TITLE = "About Quantalyt — AI & Web Studio for Global Teams";
const ABOUT_DESCRIPTION =
  "Quantalyt engineers custom Next.js websites, AI voice agents, grounded chatbots, and internal AI tools for clients in Pakistan and global markets.";

export const metadata = buildPageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  keywords: [
    "about Quantalyt",
    "top web development studio",
    "AI engineering agency Pakistan",
    "full-stack Next.js studio",
  ],
});

const studioPillars = [
  {
    index: "01",
    title: "Engineering First",
    body: "Reliable APIs, strict validation schemas, and crisp Next.js interfaces rather than brittle prompt wrappers.",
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
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/about",
      name: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
    }),
    buildBreadcrumbNode(breadcrumbs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <p
            style={{ animationDelay: "40ms" }}
            className="animate-q-enter-up font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]"
          >
            About Quantalyt
          </p>
          <h1
            style={{ animationDelay: "100ms" }}
            className="animate-q-enter-up mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            An AI &amp; Web Technology Studio Built Around Measurable Utility.
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-q-enter-up mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            Quantalyt designs and builds custom Next.js websites, AI voice agents, grounded
            chatbots, lead systems, and custom AI tools for businesses across Pakistan and global
            markets ready to modernize core operations.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
            {studioPillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delayMs={idx * 80} className="flex">
                <SpotlightSurface className="w-full bg-[#101014] p-7 hover:translate-y-0 hover:bg-[#14141A]">
                  <span className="relative font-mono-label text-xs text-[#8B2CFF]">
                    {pillar.index}
                  </span>
                  <h2 className="relative mt-3 text-xl font-semibold text-white">{pillar.title}</h2>
                  <p className="relative mt-2.5 text-base leading-relaxed text-[#A1A1AA]">
                    {pillar.body}
                  </p>
                </SpotlightSurface>
              </Reveal>
            ))}
          </div>

          <div
            style={{ animationDelay: "260ms" }}
            className="animate-q-enter-up mt-10 flex flex-wrap gap-3"
          >
            <Link
              href="/ai-lab"
              className="q-btn-secondary group inline-flex min-h-12 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white hover:border-[#8B2CFF]"
            >
              <span>Explore Quantalyt AI Lab</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#8B2CFF] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/locations/pakistan"
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white hover:border-[#8B2CFF]"
            >
              Explore Pakistan Service Hubs
            </Link>
            <Link
              href="/contact"
              className="q-btn-primary inline-flex min-h-12 items-center justify-center bg-[#8B2CFF] px-5 text-xs font-medium text-white hover:bg-[#5B20FF] active:scale-[0.98]"
            >
              Start a Project Conversation
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
