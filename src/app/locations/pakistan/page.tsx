import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraphDocument,
  buildServiceNode,
  buildWebPageNode,
} from "@/lib/schema";
import { pakistanCities, pakistanHubData } from "@/data/locations";
import { serviceHubs } from "@/data/service-hubs";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { FaqSection } from "@/components/seo/FaqSection";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: pakistanHubData.metaTitle,
  description: pakistanHubData.metaDescription,
  path: "/locations/pakistan",
  keywords: [
    "top web development agency Pakistan",
    "best web developers in Pakistan",
    "AI automation agency Pakistan",
    "Next.js agency Lahore Karachi Islamabad",
    "custom website development Pakistan",
    "Sialkot Gujranwala Faisalabad export websites",
  ],
});

export default function PakistanLocationsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "Pakistan", path: "/locations/pakistan" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/locations/pakistan",
      name: pakistanHubData.metaTitle,
      description: pakistanHubData.metaDescription,
    }),
    buildServiceNode({
      path: "/locations/pakistan",
      name: "AI Automation & Custom Web Development in Pakistan",
      serviceType: "AI Automation Agency & Web Development Agency",
      description: pakistanHubData.answerSummary,
      areaServedOverride: [
        { "@type": "Country", name: "Pakistan" },
        ...pakistanCities.map((c) => ({ "@type": "City", name: c.city })),
      ],
    }),
    buildBreadcrumbNode(breadcrumbs),
    buildFaqNode(pakistanHubData.faqs),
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
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pakistanHubData.eyebrow}</span>
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
          >
            {pakistanHubData.h1}
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-5 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {pakistanHubData.lead}
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-q-enter-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF]"
            >
              <span>Discuss Your Pakistan or Export Build</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white hover:border-[#A1A1AA]"
            >
              View Core AI &amp; Web Capabilities
            </Link>
          </div>

          <div style={{ animationDelay: "230ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary={pakistanHubData.answerSummary} />
          </div>
        </div>
      </section>

      {/* City Directory */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              City Service Hubs
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Tailored AI &amp; Web Engineering Across {pakistanCities.length} Pakistani Cities
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#A1A1AA]">
              {pakistanHubData.nationalOverview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pakistanCities.map((city) => (
              <SpotlightSurface
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="flex flex-col justify-between border border-[#24242C] bg-[#101014] p-6 hover:border-[#8B2CFF]"
              >
                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#C79AFF]">
                      <MapPin className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                      <span>{city.city}</span>
                    </span>
                    <span className="font-mono-label text-[10px] text-[#A1A1AA]">
                      {city.region}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                    AI &amp; Web Agency in {city.city}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">{city.lead}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {city.localIndustries.slice(0, 2).map((ind) => (
                      <span
                        key={ind}
                        className="border border-[#24242C] bg-[#050505] px-2.5 py-1 font-mono-label text-[10px] text-[#A1A1AA]"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#C79AFF]">
                  <span>Explore {city.city} Solutions</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Core Service Hubs Link Matrix */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Core Engineering Hubs
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Specialized Practices Available Nationwide
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              {pakistanHubData.globalBridgeNote}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {serviceHubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/services/${hub.slug}`}
                className="group flex min-h-16 items-center justify-between border border-[#24242C] bg-[#050505] px-5 py-4 transition-colors hover:border-[#8B2CFF]"
              >
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                    {hub.serviceType}
                  </span>
                  <p className="mt-1 text-base font-semibold text-white">{hub.navLabel}</p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8B2CFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FaqSection
            heading="Pakistan AI & Web Development: Frequently Asked Questions"
            faqs={pakistanHubData.faqs}
          />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
