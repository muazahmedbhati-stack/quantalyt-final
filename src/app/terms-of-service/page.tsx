import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Quantalyt Terms of Service template covering website usage, AI Lab utilities, intellectual property, and configurable legal jurisdiction.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  const { legalPlaceholders } = siteConfig;

  return (
    <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
          Legal Framework
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white">
          Terms of Service
        </h1>

        <div className="mt-6 border border-[#8B2CFF]/50 bg-[#101014] p-5 text-xs leading-relaxed text-[#A1A1AA]">
          <strong className="text-white">Owner Input &amp; Legal Review Required:</strong>{" "}
          {legalPlaceholders.lastReviewedNote} Insert your registered entity name and governing
          jurisdiction prior to commercial deployment.
        </div>

        <div className="mt-10 space-y-10 border-t border-[#24242C] pt-10 text-sm leading-relaxed text-[#A1A1AA]">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing the Quantalyt website operated by{" "}
              <span className="text-white">{legalPlaceholders.legalEntity}</span>, you agree to
              comply with these Terms of Service and all applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. Informational &amp; AI Lab Use</h2>
            <p className="mt-3">
              Concept builds, interactive demonstrations, and AI Lab utilities published on this
              site are provided for informational and workflow-planning purposes. Production AI
              deployments are governed by separate written statements of work or master service
              agreements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. Intellectual Property</h2>
            <p className="mt-3">
              The Quantalyt name, Q symbol, visual design system, copy, and source software
              published on this website remain the intellectual property of{" "}
              <span className="text-white">{legalPlaceholders.legalEntity}</span> unless explicitly
              licensed otherwise.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. Limitation of Liability</h2>
            <p className="mt-3">
              To the extent permitted by applicable law in{" "}
              <span className="text-white">{legalPlaceholders.jurisdiction}</span>, Quantalyt
              provides website content and free interactive utilities &ldquo;as is&rdquo; without
              warranties of uninterrupted availability or fitness for a specific commercial purpose.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. Governing Law &amp; Contact</h2>
            <p className="mt-3">
              These terms are governed by the laws of{" "}
              <span className="text-white">{legalPlaceholders.jurisdiction}</span>. Direct legal
              notices to <span className="text-white">{legalPlaceholders.privacyContact}</span> at{" "}
              <span className="text-white">{legalPlaceholders.registeredAddress}</span>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
