import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { aiLabTools, getLabToolBySlug } from "@/data/ai-lab";
import { LabToolWorkspace } from "@/components/ai-lab/LabToolWorkspace";

export function generateStaticParams() {
  return aiLabTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getLabToolBySlug(slug);
  if (!tool) {
    return buildPageMetadata({
      title: "Tool Not Found",
      description: "The requested AI Lab tool does not exist.",
      path: `/ai-lab/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${tool.name} — AI Lab`,
    description: tool.shortDescription,
    path: `/ai-lab/${tool.slug}`,
  });
}

export default async function LabToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getLabToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-14 sm:py-20">
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/ai-lab"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to AI Lab</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#24242C] bg-[#101014] px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              {tool.category}
            </span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">
              Published {tool.publishedLabel}
            </span>
            <span className="font-mono-label text-xs text-[#71717A]">{tool.version}</span>
            <span className="font-mono-label text-xs text-[#71717A]">{tool.status}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {tool.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            {tool.longDescription}
          </p>
        </div>
      </section>

      {/* Interactive Tool Workspace */}
      <section className="border-b border-[#24242C] bg-[#050505] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#24242C] bg-[#101014] p-5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] pb-4">
              <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-white">
                Interactive Workspace
              </span>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#71717A]">
                Runs Locally in Browser
              </span>
            </div>
            <LabToolWorkspace slug={tool.slug} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="border border-[#24242C] bg-[#101014] p-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                Why We Built This
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{tool.problemSolved}</p>
            </div>
            <div className="border border-[#24242C] bg-[#101014] p-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Inputs
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                {tool.inputsSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#8B2CFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-[#24242C] bg-[#101014] p-6">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Outputs
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                {tool.outputsSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#8B2CFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#24242C] bg-[#101014] p-6">
            <div>
              <h2 className="text-base font-semibold text-white">
                Want this integrated into your business stack?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Quantalyt builds custom internal tools and production APIs tailored to your team.
              </p>
            </div>
            <Link
              href="/contact?service=custom-ai-tools"
              className="inline-flex h-10 items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-xs font-medium text-white transition-colors hover:bg-[#5B20FF]"
            >
              <span>Discuss a Custom Build</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
