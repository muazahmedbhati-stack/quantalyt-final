import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Quantalyt Privacy Policy template detailing inquiry data handling, cookie consent, and configurable legal entity information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const { legalPlaceholders } = siteConfig;

  return (
    <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
          Legal &amp; Data Governance
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white">
          Privacy Policy
        </h1>

        <div className="mt-6 border border-[#8B2CFF]/50 bg-[#101014] p-5 text-xs leading-relaxed text-[#A1A1AA]">
          <strong className="text-white">Owner Input &amp; Legal Review Required:</strong>{" "}
          {legalPlaceholders.lastReviewedNote} Placeholder markers below must be updated with your
          registered entity details before launch.
        </div>

        <div className="mt-10 space-y-10 border-t border-[#24242C] pt-10 text-sm leading-relaxed text-[#A1A1AA]">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Data Controller</h2>
            <p className="mt-3">
              This website is operated under the Quantalyt brand by{" "}
              <span className="text-white">{legalPlaceholders.legalEntity}</span>, located at{" "}
              <span className="text-white">{legalPlaceholders.registeredAddress}</span>. For privacy
              inquiries or data rights requests, contact{" "}
              <span className="text-white">{legalPlaceholders.privacyContact}</span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. Information Collected</h2>
            <p className="mt-3">
              When you submit the inquiry form on our Contact page, we collect the fields you
              explicitly provide: your full name, business email address, company or website name,
              requested service category, and project description.
            </p>
            <p className="mt-3">
              Essential technical logs (such as temporary IP-based rate-limiting checks for spam
              protection) are processed strictly to protect system availability.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. How Information Is Used</h2>
            <p className="mt-3">
              Inquiry details are used solely to review your request, prepare technical scoping, and
              communicate regarding potential project engagements. Optional analytics or marketing
              cookies are never activated unless you grant explicit permission via our Cookie
              Preferences controls.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. Retention &amp; Third-Party Processors</h2>
            <p className="mt-3">
              Submitted inquiry data may be routed through configured email or webhook processors
              enabled by the site administrator. Data is retained only as long as necessary for
              communication or legal obligations under{" "}
              <span className="text-white">{legalPlaceholders.jurisdiction}</span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. Your Rights</h2>
            <p className="mt-3">
              Depending on your jurisdiction, you may request access, correction, restriction, or
              deletion of personal data you have submitted by contacting{" "}
              <span className="text-white">{legalPlaceholders.privacyContact}</span>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
