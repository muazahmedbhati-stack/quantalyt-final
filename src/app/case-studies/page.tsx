import Link from "next/link";
import { ArrowUpRight, FlaskConical, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { projectsData } from "@/data/projects";
import { aiLabTools } from "@/data/ai-lab";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const CASE_STUDIES_TITLE = "AI & Web Engineering Case Studies & Demos | Quantalyt";
const CASE_STUDIES_DESCRIPTION =
  "Explore Quantalyt engineering blueprints, interactive AI Lab live demos, and evaluation criteria across voice agents, RAG chatbots, and custom web builds.";

export const metadata = buildPageMetadata({
  title: CASE_STUDIES_TITLE,
  description: CASE_STUDIES_DESCRIPTION,
  path: "/case-studies",
  keywords: [
    "web development case studies",
    "AI automation blueprints",
    "voice AI case study",
    "RAG chatbot architecture",
    "CRM pipeline demo",
  ],
});

const verificationStandards = [
  {
    title: "Transparent Proof Labeling",
    detail:
      "Reference architectures are explicitly marked Concept Architecture until verified client deployments are cleared for publication.",
  },
  {
    title: "Interactive Live Sandboxes",
    detail:
      "Every core capability links to an interactive browser demo inside Quantalyt AI Lab so buyers inspect logic directly.",
  },
  {
    title: "Measurable Evaluation Targets",
    detail:
      "Each blueprint defines exact engineering benchmarks—turn latency, source citation grounding, dedupe accuracy, and Core Web Vitals.",
  },
] as const;

export default function CaseStudiesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/case-studies",
      name: CASE_STUDIES_TITLE,
      description: CASE_STUDIES_DESCRIPTION,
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

          <p className="animate-q-enter-up inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Proof &amp; E-E-A-T Architecture Hub</span>
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            Engineering Case Studies, Benchmarks &amp; Live Demos.
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]"
          >
            Inspect how Quantalyt designs production AI voice systems, grounded RAG assistants,
            CRM lead pipelines, and custom Next.js workspaces—paired with interactive browser demos.
          </p>

          <div style={{ animationDelay: "190ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary="Quantalyt's Case Studies hub documents technical system architectures, target operational metrics, and interactive live tool demos across AI voice agents, RAG chatbots, CRM automation, and custom web applications. All reference builds are transparently labeled Concept Architecture unless backed by published client deployment metrics." />
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <WorkGalleryClient
            projects={projectsData}
            basePath="/case-studies"
            ctaLabel="Inspect Case Study & Live Demo"
          />
        </div>
      </section>

      {/* E-E-A-T Verification Standards + Live Demos */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Verification Methodology
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              How Quantalyt Proves System Reliability Without Inflated Claims
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {verificationStandards.map((item) => (
                <div key={item.title} className="border border-[#24242C] bg-[#050505] p-6">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#24242C] bg-[#050505] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#24242C] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Interactive Live Demos</span>
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  Test Quantalyt&apos;s Engineering Frameworks Directly in Browser
                </h3>
              </div>
              <Link
                href="/ai-lab"
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#C79AFF] hover:text-white"
              >
                <span>Open Full AI Lab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              {aiLabTools.slice(0, 3).map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/ai-lab/${tool.slug}`}
                  className="group flex min-h-14 items-center justify-between border border-[#24242C] bg-[#101014] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#8B2CFF]"
                >
                  <span>{tool.name}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
