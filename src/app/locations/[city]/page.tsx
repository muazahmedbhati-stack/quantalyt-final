import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Clock, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraphDocument,
  buildServiceNode,
  buildWebPageNode,
} from "@/lib/schema";
import {
  allCityLocations,
  getCityBySlug,
  internationalCities,
  pakistanCities,
} from "@/data/locations";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { FaqSection } from "@/components/seo/FaqSection";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return allCityLocations.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);

  if (!city) {
    return buildPageMetadata({
      title: "Location Not Found | Quantalyt",
      description: "The requested Quantalyt location hub could not be found.",
      path: `/locations/${citySlug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: city.metaTitle,
    description: city.metaDescription,
    path: `/locations/${city.slug}`,
    keywords: [
      `top web developer in ${city.city}`,
      `best web development agency ${city.city}`,
      `web developers in ${city.city}`,
      `custom website development ${city.city}`,
      `Next.js developers ${city.city}`,
      `AI automation agency ${city.city}`,
      `AI chatbot development ${city.city}`,
      ...city.localIndustries,
    ],
  });
}

export default async function CityLocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);

  if (!city) {
    notFound();
  }

  const isGlobalHub = city.hubGroup === "global";
  const pagePath = `/locations/${city.slug}`;
  const breadcrumbs = isGlobalHub
    ? [
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
        { name: city.city, path: pagePath },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
        { name: "Pakistan", path: "/locations/pakistan" },
        { name: city.city, path: pagePath },
      ];

  const siblingPool = isGlobalHub ? internationalCities : pakistanCities;
  const otherCities = siblingPool.filter((item) => item.slug !== city.slug).slice(0, 5);

  const areaServedOverride = isGlobalHub
    ? [
        { "@type": "City", name: city.city },
        { "@type": "Place", name: city.region },
        { "@type": "Place", name: "Worldwide" },
      ]
    : [
        { "@type": "City", name: city.city },
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Place", name: "Worldwide" },
      ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: pagePath,
      name: city.metaTitle,
      description: city.metaDescription,
    }),
    buildServiceNode({
      path: pagePath,
      name: `AI Automation & Top Web Development in ${city.city}`,
      serviceType: "Top Web Development Agency & AI Automation Studio",
      description: city.answerSummary,
      areaServedOverride,
    }),
    buildBreadcrumbNode(breadcrumbs),
    buildFaqNode(city.faqs),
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
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{city.eyebrow}</span>
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
          >
            {city.h1}
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-5 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {city.lead}
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-q-enter-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF]"
            >
              <span>Scope a {city.city} Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white hover:border-[#A1A1AA]"
            >
              Explore Capabilities
            </Link>
          </div>

          <div style={{ animationDelay: "230ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary={city.answerSummary} />
          </div>
        </div>
      </section>

      {/* City Economic Landscape */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                {city.localLandscapeHeading}
              </h2>
              {city.localParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#A1A1AA]">
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#24242C] bg-[#101014] p-6">
                <h2 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Priority {city.city} Verticals
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-white/95">
                  {city.localIndustries.map((industry) => (
                    <li
                      key={industry}
                      className="border-b border-[#24242C] pb-2 last:border-b-0 last:pb-0"
                    >
                      {industry}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#24242C] bg-[#101014] p-6">
                <h2 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  Commercial Corridors Served
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {city.commercialClusters}
                </p>

                <div className="mt-5 flex items-start gap-2.5 border-t border-[#24242C] pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {city.timezoneAndDelivery}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* City-Specific Use Cases */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Applied Solutions
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              High-Impact AI &amp; Web Systems for {city.city} Businesses
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {city.localUseCases.map((useCase) => (
              <SpotlightSurface
                key={useCase.title}
                as="article"
                className="border border-[#24242C] bg-[#050505] p-6 hover:border-[#8B2CFF]/65"
              >
                <div className="relative">
                  <span className="border border-[#24242C] bg-[#101014] px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#C79AFF]">
                    {useCase.sector}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                    {useCase.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">
                    {useCase.detail}
                  </p>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Service Hubs & FAQs */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Core Service Hubs
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Recommended Engineering Capabilities for {city.city}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {city.recommendedServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex min-h-14 items-center justify-between border border-[#24242C] bg-[#101014] px-5 py-4 text-sm font-medium text-white transition-colors hover:border-[#8B2CFF]"
                >
                  <span>{item.anchorText}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#8B2CFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <FaqSection
            heading={`AI & Web Development in ${city.city}: Questions Answered`}
            faqs={city.faqs}
          />

          <div className="border-t border-[#24242C] pt-12">
            <h2 className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              {isGlobalHub ? "Other Global City Hubs" : "Other Pakistan Locations"}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={isGlobalHub ? "/locations" : "/locations/pakistan"}
                className="inline-flex min-h-12 items-center border border-[#8B2CFF]/50 bg-[#101014] px-4 text-xs font-medium text-white transition-colors hover:border-[#8B2CFF]"
              >
                {isGlobalHub ? "All Regional & Global Hubs" : "All Pakistan Service Hubs"}
              </Link>
              {otherCities.map((other) => (
                <Link
                  key={other.slug}
                  href={`/locations/${other.slug}`}
                  className="inline-flex min-h-12 items-center border border-[#24242C] bg-[#101014] px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white"
                >
                  Web &amp; AI Agency in {other.city}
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
