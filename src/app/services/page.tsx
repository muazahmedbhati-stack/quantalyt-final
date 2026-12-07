import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Check, Cpu, Database, PhoneCall } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbNode,
  buildGraphDocument,
  buildServiceNode,
  buildWebPageNode,
} from "@/lib/schema";
import { servicesData, type ServiceSlug } from "@/data/services";
import { serviceHubs } from "@/data/service-hubs";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ServicesInteractivePreview } from "@/components/services/ServicesInteractivePreview";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

const SERVICES_TITLE = "Top Web Development & AI Automation Services | Quantalyt";
const SERVICES_DESCRIPTION =
  "Explore Quantalyt services: custom Next.js web development, AI voice agents, grounded chatbots, lead automation, headless e-commerce, and SaaS MVPs globally.";

export const metadata = buildPageMetadata({
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  path: "/services",
  keywords: [
    "custom web development services",
    "Next.js web development agency",
    "AI voice agent development",
    "grounded RAG chatbot development",
    "CRM lead generation automation",
    "SaaS MVP development",
    "headless ecommerce development",
  ],
});

const iconMap: Record<ServiceSlug, typeof PhoneCall> = {
  "ai-voice-agents": PhoneCall,
  "ai-chatbots": Bot,
  "lead-generation": Database,
  "custom-ai-tools": Cpu,
};

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/services",
      name: SERVICES_TITLE,
      description: SERVICES_DESCRIPTION,
    }),
    buildServiceNode({
      path: "/services",
      name: "AI Automation & Custom Web Development Services",
      serviceType: "AI Agency & Web Development Agency",
      description: SERVICES_DESCRIPTION,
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
            Services · Pakistan &amp; Global
          </p>
          <h1
            style={{ animationDelay: "100ms" }}
            className="animate-q-enter-up mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            Intelligence &amp; Web Engineering, Built Into Your Business.
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-q-enter-up mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]"
          >
            Four focused capabilities engineered to automate customer conversations, capture
            opportunities, and unify operational workflows across Next.js web platforms and custom
            AI systems.
          </p>

          <div style={{ animationDelay: "220ms" }} className="animate-q-enter-up mt-10">
            <ServicesInteractivePreview />
          </div>
        </div>
      </section>

      {/* Dedicated Commercial Service Hubs */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Specialized Practices
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Explore Our Core Commercial Engineering Hubs
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
            {serviceHubs.map((hub, idx) => (
              <SpotlightSurface
                key={hub.slug}
                href={`/services/${hub.slug}`}
                className={`flex flex-col justify-between border border-[#24242C] bg-[#050505] p-6 hover:border-[#8B2CFF] ${
                  idx < 2 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className="relative">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B2CFF]">
                    {hub.serviceType}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{hub.navLabel}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{hub.lead}</p>
                </div>
                <div className="relative mt-5 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#C79AFF]">
                  <span>Explore {hub.navLabel} Architecture</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl divide-y divide-[#24242C] border-y border-[#24242C] px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.slug];
            return (
              <Reveal key={service.slug} delayMs={idx * 50}>
                <article
                  id={service.slug}
                  className="scroll-mt-24 grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-14"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center border border-[#24242C] bg-[#101014] text-[#8B2CFF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono-label text-xs text-[#8B2CFF]">
                        {service.index}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                      {service.conciseLead}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="q-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-xs font-medium text-white hover:bg-[#5B20FF] active:scale-[0.98]"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="border border-[#24242C] bg-[#101014] p-6 transition-colors duration-200 hover:border-[#8B2CFF]/40">
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                        Capabilities
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {service.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm text-white/90">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border border-[#24242C] bg-[#101014] p-6 transition-colors duration-200 hover:border-[#8B2CFF]/40">
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                        Connected Stack
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.integrations.map((item) => (
                          <span
                            key={item}
                            className="border border-[#24242C] bg-[#050505] px-3 py-1.5 font-mono-label text-xs text-[#A1A1AA] transition-colors hover:border-[#8B2CFF]/40 hover:text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
