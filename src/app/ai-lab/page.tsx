import { FlaskConical } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { aiLabTools } from "@/data/ai-lab";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AiLabDirectoryClient } from "@/components/ai-lab/AiLabDirectoryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const LAB_TITLE = "Interactive AI Lab & Workflow Utilities | Quantalyt";
const LAB_DESCRIPTION =
  "Run browser-based tools by Quantalyt: automation scope mapper, lead qualification rubric designer, and voice call flow builder for engineering teams.";

export const metadata = buildPageMetadata({
  title: LAB_TITLE,
  description: LAB_DESCRIPTION,
  path: "/ai-lab",
  keywords: [
    "free AI automation tools",
    "AI workflow scope planner",
    "lead scoring rubric calculator",
    "CRM webhook JSON normalizer",
    "Quantalyt AI Lab",
  ],
});

export default async function AiLabPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "AI Lab", path: "/ai-lab" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/ai-lab",
      name: LAB_TITLE,
      description: LAB_DESCRIPTION,
    }),
    buildBreadcrumbNode(breadcrumbs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div
            style={{ animationDelay: "40ms" }}
            className="animate-q-enter-up inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quantalyt AI Lab</span>
          </div>
          <h1
            style={{ animationDelay: "100ms" }}
            className="animate-q-enter-up mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            Explore What We&apos;re Building.
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-q-enter-up mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]"
          >
            Practical interactive utilities, diagnostics, and workflow tools published directly by
            our engineering team.
          </p>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AiLabDirectoryClient tools={aiLabTools} initialQuery={params.q ?? ""} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
