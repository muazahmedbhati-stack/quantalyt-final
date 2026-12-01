import Link from "next/link";
import { ArrowRight, Bot, Check, Cpu, Database, PhoneCall } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { servicesData, type ServiceSlug } from "@/data/services";
import { ServicesInteractivePreview } from "@/components/services/ServicesInteractivePreview";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "AI Voice Agents, AI Chatbots, Lead Generation, and Custom AI Tools engineered by Quantalyt.",
  path: "/services",
});

const iconMap: Record<ServiceSlug, typeof PhoneCall> = {
  "ai-voice-agents": PhoneCall,
  "ai-chatbots": Bot,
  "lead-generation": Database,
  "custom-ai-tools": Cpu,
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            Services
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Intelligence, Built Into Your Business.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            Four focused capabilities engineered to automate customer conversations, capture
            opportunities, and unify operational workflows.
          </p>

          <div className="mt-10">
            <ServicesInteractivePreview />
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl divide-y divide-[#24242C] border-y border-[#24242C] px-4 sm:px-6 lg:px-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.slug];
            return (
              <article
                id={service.slug}
                key={service.slug}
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
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.conciseLead}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex h-10 items-center justify-center gap-2 bg-[#8B2CFF] px-5 text-xs font-medium text-white transition-colors hover:bg-[#5B20FF]"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="border border-[#24242C] bg-[#101014] p-6">
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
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

                  <div className="border border-[#24242C] bg-[#101014] p-6">
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Connected Stack
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.integrations.map((item) => (
                        <span
                          key={item}
                          className="border border-[#24242C] bg-[#050505] px-3 py-1.5 font-mono-label text-xs text-[#A1A1AA]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
