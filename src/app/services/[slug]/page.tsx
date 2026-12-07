import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraphDocument,
  buildServiceNode,
  buildWebPageNode,
} from "@/lib/schema";
import { getServiceHubBySlug, serviceHubs } from "@/data/service-hubs";
import { getCityBySlug } from "@/data/locations";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FaqSection } from "@/components/seo/FaqSection";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceHubs.map((hub) => ({ slug: hub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = getServiceHubBySlug(slug);
  if (!hub) {
    return buildPageMetadata({
      title: "Service Not Found | Quantalyt",
      description: "The requested Quantalyt service hub could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: hub.metaTitle,
    description: hub.metaDescription,
    path: `/services/${hub.slug}`,
    keywords: [...hub.targetKeywords, hub.serviceType, hub.navLabel],
  });
}

export default async function ServiceHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hub = getServiceHubBySlug(slug);

  if (!hub) {
    notFound();
  }

  const pagePath = `/services/${hub.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: hub.navLabel, path: pagePath },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: pagePath,
      name: hub.metaTitle,
      description: hub.metaDescription,
    }),
    buildServiceNode({
      path: pagePath,
      name: hub.navLabel,
      serviceType: hub.serviceType,
      description: hub.answerSummary,
    }),
    buildBreadcrumbNode(breadcrumbs),
    buildFaqNode(hub.faqs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <p className="animate-q-enter-up font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            {hub.eyebrow}
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
          >
            {hub.h1}
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-5 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {hub.lead}
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-q-enter-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={`/contact?service=${hub.ctaServiceParam}`}
              className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF]"
            >
              <span>Scope Your {hub.navLabel} Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/work"
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white hover:border-[#A1A1AA]"
            >
              Inspect Reference Architectures
            </Link>
          </div>

          <div style={{ animationDelay: "230ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary={hub.answerSummary} />
          </div>
        </div>
      </section>

      {/* Deep Architecture & Commercial Rationale */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {hub.sections.map((section) => (
                <article key={section.heading} className="space-y-4">
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-base leading-relaxed text-[#A1A1AA]">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#24242C] bg-[#101014] p-6">
                <h2 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Core Stack &amp; Tooling
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hub.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#24242C] bg-[#050505] px-3 py-1.5 font-mono-label text-xs text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-[#24242C] bg-[#101014] p-6">
                <h2 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Pakistan &amp; Global Coverage
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  Delivered in PKT (UTC+5) across Pakistan with live overlap for US, UK, UAE,
                  European, and Australian teams.
                </p>
                <ul className="mt-4 space-y-2">
                  {hub.relatedCities.map((item) => {
                    const cityData = getCityBySlug(item.slug);
                    const label = item.anchorText;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/locations/${item.slug}`}
                          className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#C79AFF]"
                        >
                          <span>{label || cityData?.city}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-[#8B2CFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Capabilities
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              What Quantalyt Engineers Under {hub.navLabel}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hub.capabilities.map((cap) => (
              <SpotlightSurface
                key={cap.title}
                as="article"
                className="border border-[#24242C] bg-[#050505] p-6 hover:border-[#8B2CFF]/60"
              >
                <div className="relative flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-semibold text-white">{cap.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{cap.detail}</p>
                  </div>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Workflow */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Engineering Process
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              How We Take Your System From Scope to Production
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-2 lg:grid-cols-4">
            {hub.processStages.map((stage) => (
              <div key={stage.step} className="bg-[#101014] p-6">
                <span className="font-mono-label text-xs text-[#8B2CFF]">{stage.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{stage.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ComparisonTable title={hub.comparisonTitle} rows={hub.comparisonRows} />
        </div>
      </section>

      {/* Related Services + FAQs */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          <FaqSection
            heading={`${hub.navLabel}: Frequently Asked Questions`}
            faqs={hub.faqs}
          />

          <div className="border-t border-[#24242C] pt-12">
            <h2 className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Continue Exploring Quantalyt
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {hub.relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex min-h-14 items-center justify-between border border-[#24242C] bg-[#101014] px-5 py-4 text-sm font-medium text-white transition-colors hover:border-[#8B2CFF]"
                >
                  <span>{rel.anchorText}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#8B2CFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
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
