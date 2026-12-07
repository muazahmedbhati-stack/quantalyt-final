import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, FlaskConical } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbNode,
  buildGraphDocument,
  buildWebPageNode,
  ORG_ID,
} from "@/lib/schema";
import { getProjectBySlug, projectsData } from "@/data/projects";
import type { ServiceSlug } from "@/data/services";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ProjectVisualPreview } from "@/components/home/ProjectVisualPreview";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const dynamicParams = false;

const demoToolMap: Record<ServiceSlug, { slug: string; label: string }> = {
  "ai-voice-agents": {
    slug: "voice-call-flow-builder",
    label: "Launch Voice Call Flow & Escalation Builder Demo",
  },
  "ai-chatbots": {
    slug: "knowledge-guardrail-checker",
    label: "Launch Knowledge Grounding & Guardrail Checker Demo",
  },
  "lead-generation": {
    slug: "lead-qualification-rubric",
    label: "Launch Lead Qualification Rubric Designer Demo",
  },
  "custom-ai-tools": {
    slug: "automation-scope-mapper",
    label: "Launch Automation Scope & Architecture Mapper Demo",
  },
};

const evaluationMetricsMap: Record<ServiceSlug, { metric: string; target: string }[]> = {
  "ai-voice-agents": [
    { metric: "Answer Speed", target: "First-ring automated greeting with zero hold music" },
    { metric: "Routing Safety", target: "Deterministic warm transfer on emergency or exception triggers" },
    { metric: "Booking Integrity", target: "Conflict-checked calendar API write + structured CRM summary" },
  ],
  "ai-chatbots": [
    { metric: "Grounding Fidelity", target: "Strictly document-cited answers with explicit refusal guardrails" },
    { metric: "Conversion Flow", target: "Intent qualification captured after resolving primary buyer question" },
    { metric: "CRM Context", target: "Full conversation context synced to sales or support queue" },
  ],
  "lead-generation": [
    { metric: "Record Hygiene", target: "Domain deduplication before new deal or contact creation" },
    { metric: "Scoring Transparency", target: "Auditable Tier A / Tier B ICP rubric weights" },
    { metric: "Follow-Up Velocity", target: "Immediate structured deal assignment and alert dispatch" },
  ],
  "custom-ai-tools": [
    { metric: "Output Structure", target: "Typed JSON schema enforcement across all generated sections" },
    { metric: "Human Governance", target: "Mandatory assumption review gate prior to client export" },
    { metric: "Maintainability", target: "Full Next.js + TypeScript source code owned by client" },
  ],
};

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Case Study Not Found | Quantalyt",
      description: "The requested Quantalyt case study blueprint could not be found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.name} | Quantalyt`,
    description: project.shortDescription,
    path: `/case-studies/${project.slug}`,
    keywords: [project.industry, project.solutionType, ...project.technicalStack],
    ogType: "article",
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const pagePath = `/case-studies/${project.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
    { name: project.name, path: pagePath },
  ];

  const demo = demoToolMap[project.serviceSlug];
  const evaluationMetrics = evaluationMetricsMap[project.serviceSlug];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: pagePath,
      name: `${project.name} Case Study | Quantalyt`,
      description: project.shortDescription,
    }),
    {
      "@type": "TechArticle",
      headline: project.name,
      description: project.shortDescription,
      url: `${siteConfig.url}${pagePath}`,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      about: project.solutionType,
    },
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

          <Link
            href="/case-studies"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="border border-[#24242C] bg-[#101014] px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider text-[#8B2CFF]">
              {project.statusLabel}
            </span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">{project.industry}</span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">/</span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">{project.solutionType}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/ai-lab/${demo.slug}`}
              className="q-btn-primary inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-sm font-medium text-white hover:bg-[#5B20FF]"
            >
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>{demo.label}</span>
            </Link>
            <Link
              href={`/contact?service=${project.serviceSlug}`}
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-sm font-medium text-white hover:border-[#8B2CFF]"
            >
              <span>Scope a Similar Build</span>
              <ArrowRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <ProjectVisualPreview project={project} />
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="border border-[#24242C] bg-[#101014] p-7">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Operational Challenge
                </p>
                <p className="mt-3 text-base leading-relaxed text-white/95">
                  {project.problemStatement}
                </p>
              </div>

              <div className="border border-[#24242C] bg-[#101014] p-7">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Solution Architecture
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                  {project.architectureSummary}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  Measurable Evaluation Criteria
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {evaluationMetrics.map((m) => (
                    <div key={m.metric} className="border border-[#24242C] bg-[#101014] p-4">
                      <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                        {m.metric}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/95">{m.target}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  Execution Workflow
                </h2>
                <div className="mt-4 divide-y divide-[#24242C] border border-[#24242C] bg-[#101014]">
                  {project.workflowStages.map((stage) => (
                    <div key={stage.step} className="p-5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-label text-xs text-[#8B2CFF]">
                          {stage.step}
                        </span>
                        <h3 className="text-base font-semibold text-white">{stage.title}</h3>
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{stage.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="border border-[#24242C] bg-[#101014] p-7">
                <h2 className="text-lg font-semibold text-white">Technical Stack</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technicalStack.map((item) => (
                    <span
                      key={item}
                      className="border border-[#24242C] bg-[#050505] px-3 py-1.5 font-mono-label text-xs text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <h3 className="mt-8 text-base font-semibold text-white">Verified Deliverables</h3>
                <ul className="mt-3 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-3 border-t border-[#24242C] pt-6">
                  <Link
                    href={`/ai-lab/${demo.slug}`}
                    className="q-btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-sm font-medium text-white hover:bg-[#5B20FF]"
                  >
                    <span>Open Interactive Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/services#${project.serviceSlug}`}
                    className="q-btn-secondary inline-flex min-h-12 w-full items-center justify-center border border-[#24242C] bg-[#050505] px-5 text-xs font-medium text-[#A1A1AA] hover:text-white"
                  >
                    Explore {project.solutionType} Service
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
