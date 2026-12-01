import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Start a conversation with Quantalyt about AI voice agents, intelligent chatbots, lead generation systems, or custom AI tools.",
  path: "/contact",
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

  return (
    <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
      <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
              Start a Project
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Have an Idea? Let&apos;s Build It.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A1A1AA]">
              Share what you want to automate or build. We review every inquiry directly to assess
              architecture fit, integration scope, and practical next steps.
            </p>

            <div className="mt-10 divide-y divide-[#24242C] border-y border-[#24242C]">
              <div className="py-4">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  Availability
                </p>
                <p className="mt-1.5 text-sm text-white">{siteConfig.availabilityText}</p>
              </div>
              <div className="py-4">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  Direct Email Channel
                </p>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  {siteConfig.contactEmail ??
                    "Configurable via NEXT_PUBLIC_CONTACT_EMAIL in environment settings."}
                </p>
              </div>
              <div className="py-4">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  Engagement Scope
                </p>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  AI Voice Agents, Web Chatbots, Lead Systems, and Custom Internal Tools.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              initialService={params.service}
              isBackendConfigured={isBackendConfigured}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
