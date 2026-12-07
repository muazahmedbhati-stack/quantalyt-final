import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { projectsData } from "@/data/projects";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const WORK_TITLE = "AI & Web System Architecture Portfolio | Quantalyt";
const WORK_DESCRIPTION =
  "Inspect Quantalyt reference architectures and concept builds across AI voice dispatch, grounded RAG chatbots, CRM enrichment, and custom AI applications.";

export const metadata = buildPageMetadata({
  title: WORK_TITLE,
  description: WORK_DESCRIPTION,
  path: "/work",
  keywords: [
    "web engineering portfolio",
    "AI system architecture gallery",
    "custom AI tool portfolio",
    "Next.js agency work",
  ],
});

export default function WorkPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/work",
      name: WORK_TITLE,
      description: WORK_DESCRIPTION,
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

          <p
            style={{ animationDelay: "40ms" }}
            className="animate-q-enter-up font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]"
          >
            Work
          </p>
          <h1
            style={{ animationDelay: "100ms" }}
            className="animate-q-enter-up mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            System Architectures Engineered for Production.
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-q-enter-up mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]"
          >
            Reference builds clearly labeled as Concept Architectures until verified client case
            studies are published.
          </p>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <WorkGalleryClient projects={projectsData} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
