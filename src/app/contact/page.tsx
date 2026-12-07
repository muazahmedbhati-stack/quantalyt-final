import { ArrowUpRight, Calendar, Clock, MessageCircle } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

const CONTACT_TITLE = "Start an AI or Web Development Project | Quantalyt";
const CONTACT_DESCRIPTION =
  "Contact Quantalyt in Pakistan or globally to scope custom Next.js websites, AI voice agents, RAG chatbots, lead automation systems, and SaaS MVPs.";

export const metadata = buildPageMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  keywords: [
    "hire top web developer",
    "hire AI automation agency",
    "Next.js agency contact Pakistan",
    "WhatsApp web development inquiry",
  ],
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const isBackendConfigured = Boolean(
    (process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_RECIPIENT_EMAIL?.trim()) ||
      process.env.CONTACT_WEBHOOK_URL?.trim()
  );

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/contact",
      name: CONTACT_TITLE,
      description: CONTACT_DESCRIPTION,
    }),
    buildBreadcrumbNode(breadcrumbs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p
                style={{ animationDelay: "40ms" }}
                className="animate-q-enter-up font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]"
              >
                Global Booking &amp; WhatsApp
              </p>
              <h1
                style={{ animationDelay: "100ms" }}
                className="animate-q-enter-up mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
              >
                Have an Idea? Let&apos;s Build It.
              </h1>
              <p
                style={{ animationDelay: "160ms" }}
                className="animate-q-enter-up mt-5 text-base leading-relaxed text-[#A1A1AA]"
              >
                Share what you want to automate or build. We review every inquiry directly to assess
                architecture fit, integration scope, and practical next steps across Pakistan and
                global timezones.
              </p>

              {/* Direct Booking & WhatsApp Conversion Actions */}
              <div
                style={{ animationDelay: "200ms" }}
                className="animate-q-enter-up mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1"
              >
                {siteConfig.bookingUrl ? (
                  <a
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="q-btn-primary inline-flex min-h-12 items-center justify-between bg-[#8B2CFF] px-5 text-sm font-medium text-white hover:bg-[#5B20FF]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Book a Global Discovery Call</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="border border-[#24242C] bg-[#101014] p-4">
                    <p className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B2CFF]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Global Discovery Booking</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      Set <code className="text-white">NEXT_PUBLIC_BOOKING_URL</code> (Cal.com /
                      Calendly) in environment settings to enable instant calendar scheduling.
                    </p>
                  </div>
                )}

                {siteConfig.whatsappUrl ? (
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="q-btn-secondary inline-flex min-h-12 items-center justify-between border border-[#25D366]/55 bg-[#101014] px-5 text-sm font-medium text-white transition-colors hover:border-[#25D366]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                      <span>WhatsApp Me · {siteConfig.whatsappNumber}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="border border-[#24242C] bg-[#101014] p-4">
                    <p className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B2CFF]">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Direct WhatsApp Channel</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      Set <code className="text-white">NEXT_PUBLIC_WHATSAPP_NUMBER</code> in
                      environment settings to activate one-click WhatsApp scoping.
                    </p>
                  </div>
                )}
              </div>

              <div
                style={{ animationDelay: "240ms" }}
                className="animate-q-enter-up mt-8 divide-y divide-[#24242C] border-y border-[#24242C]"
              >
                <div className="py-4">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Availability &amp; Timezone Coverage
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-white">
                    <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" aria-hidden="true" />
                    <span>{siteConfig.availabilityText}</span>
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <Clock className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                    <span>PKT (UTC+5) · Live overlap with UAE, UK &amp; EU + US/AU windows</span>
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Direct WhatsApp &amp; Email
                  </p>
                  {siteConfig.whatsappNumber && (
                    <p className="mt-1.5 text-sm text-white">
                      WhatsApp: {siteConfig.whatsappNumber} ({siteConfig.whatsappLocalNumber})
                    </p>
                  )}
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {siteConfig.contactEmail ??
                      "Email configurable via NEXT_PUBLIC_CONTACT_EMAIL in environment settings."}
                  </p>
                </div>
                <div className="py-4">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Engagement Scope
                  </p>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    Custom Next.js Web Platforms, E-Commerce, AI Voice Agents, RAG Chatbots, Lead
                    Systems, and SaaS MVPs.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ animationDelay: "160ms" }} className="animate-q-enter-up lg:col-span-7">
              <ContactForm
                initialService={params.service}
                isBackendConfigured={isBackendConfigured}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
