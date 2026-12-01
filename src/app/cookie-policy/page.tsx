import { buildPageMetadata } from "@/lib/metadata";
import { ManageCookiesButton } from "@/components/privacy/ManageCookiesButton";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Understand how Quantalyt uses essential cookies and optional analytics or marketing cookies, and manage your consent preferences.",
  path: "/cookie-policy",
});

const cookieCategories = [
  {
    name: "1. Essential Cookies",
    status: "Always Active",
    description:
      "Required for core website operation, security protections, and remembering your selected cookie consent preferences between visits.",
  },
  {
    name: "2. Analytics Cookies",
    status: "Optional — Off by Default",
    description:
      "Used strictly after explicit consent (and only if analytics tracking is configured) to measure aggregated traffic patterns and improve page speed and usability.",
  },
  {
    name: "3. Marketing Cookies",
    status: "Optional — Off by Default",
    description:
      "Used strictly after explicit consent if campaign attribution tools are enabled by the site administrator.",
  },
];

export default function CookiePolicyPage() {
  return (
    <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
          Privacy &amp; Consent
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white">
          Cookie Policy
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Quantalyt respects visitor privacy. Optional tracking technologies never load until you
          explicitly accept them.
        </p>

        <div className="mt-8">
          <ManageCookiesButton />
        </div>

        <div className="mt-12 divide-y divide-[#24242C] border border-[#24242C] bg-[#101014]">
          {cookieCategories.map((cat) => (
            <div key={cat.name} className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-white">{cat.name}</h2>
                <span className="border border-[#24242C] bg-[#050505] px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                  {cat.status}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{cat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
