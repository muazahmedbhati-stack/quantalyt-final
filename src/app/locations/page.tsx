import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { pakistanCities } from "@/data/locations";
import { serviceHubs } from "@/data/service-hubs";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const LOCATIONS_TITLE = "Pakistan & Global AI Web Agency Locations | Quantalyt";
const LOCATIONS_DESCRIPTION =
  "Explore Quantalyt regional hubs across Lahore, Karachi, Islamabad, Rawalpindi, Sialkot, Gujrat, Faisalabad, Multan, Peshawar, and global markets.";

export const metadata = buildPageMetadata({
  title: LOCATIONS_TITLE,
  description: LOCATIONS_DESCRIPTION,
  path: "/locations",
});

const globalRegions = [
  {
    region: "United Arab Emirates & GCC",
    timezone: "GST (UTC+4) · 1hr overlap difference",
    focus: "Enterprise AI portals, bilingual service chatbots, and headless commerce builds.",
  },
  {
    region: "United Kingdom & Europe",
    timezone: "GMT / CET · Full afternoon live overlap",
    focus: "GDPR-conscious Next.js web platforms, SaaS MVPs, and RAG documentation assistants.",
  },
  {
    region: "United States & Canada",
    timezone: "EST / PST · Evening & async Git syncs",
    focus: "Inbound AI voice qualification, CRM enrichment pipelines, and B2B web engineering.",
  },
  {
    region: "Australia & APAC",
    timezone: "AEST · Morning live sync windows",
    focus: "Custom internal AI tools, field-service voice dispatch, and modern React platforms.",
  },
] as const;

export default function LocationsIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/locations",
      name: LOCATIONS_TITLE,
      description: LOCATIONS_DESCRIPTION,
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
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Regional &amp; Global Delivery Hub</span>
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
          >
            Engineering AI &amp; Web Systems Across Pakistan and Global Markets.
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-5 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            Dedicated local expertise across 9 major Pakistani commercial cities combined with
            seamless engineering collaboration across the US, UK, UAE, Europe, and Australia.
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-q-enter-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/locations/pakistan"
              className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF]"
            >
              <span>Explore Pakistan National Authority Hub</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="q-btn-secondary inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white hover:border-[#A1A1AA]"
            >
              Schedule a Global Scoping Call
            </Link>
          </div>

          <div style={{ animationDelay: "230ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary="Quantalyt serves domestic businesses across Pakistan—including Lahore, Karachi, Islamabad, Rawalpindi, Sialkot, Gujrat, Faisalabad, Multan, and Peshawar—as well as international clients in the United States, United Kingdom, United Arab Emirates, Europe, and Australia. Every deployment pairs custom Next.js web development with reliable AI automation." />
          </div>
        </div>
      </section>

      {/* Pakistan 9-City Spokes */}
      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
                Pakistan Authority Network
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                National Hub &amp; 9 City Engineering Spokes
              </h2>
            </div>
            <Link
              href="/locations/pakistan"
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#C79AFF] transition-colors hover:text-white"
            >
              <span>View Pakistan overview</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pakistanCities.map((city) => (
              <SpotlightSurface
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="flex flex-col justify-between border border-[#24242C] bg-[#101014] p-6 hover:border-[#8B2CFF]"
              >
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#C79AFF]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                    <span>{city.city}</span>
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    AI &amp; Web Agency in {city.city}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{city.lead}</p>
                </div>
                <div className="relative mt-5 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#C79AFF]">
                  <span>Inspect {city.city} Solutions</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Global Commercial Markets */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              International Delivery
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Global Commercial Markets &amp; Timezone Coverage
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {globalRegions.map((item) => (
              <div key={item.region} className="border border-[#24242C] bg-[#050505] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{item.region}</h3>
                  <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                    {item.timezone}
                  </span>
                </div>
                <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">{item.focus}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {serviceHubs.map((hub) => (
              <Link
                key={hub.slug}
                href={`/services/${hub.slug}`}
                className="inline-flex min-h-12 items-center justify-between border border-[#24242C] bg-[#050505] px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white"
              >
                <span>{hub.navLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
