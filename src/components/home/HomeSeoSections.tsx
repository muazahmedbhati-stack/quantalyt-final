import Link from "next/link";
import { ArrowUpRight, BookOpen, Globe2, MapPin, ShieldCheck } from "lucide-react";
import { serviceHubs } from "@/data/service-hubs";
import { internationalCities, pakistanCities } from "@/data/locations";
import { blogArticles } from "@/data/blog";
import { homeComparisonRows, homeFaqs, homeGeoSummary } from "@/data/home-seo";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FaqSection } from "@/components/seo/FaqSection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

export function HomeSeoSections() {
  return (
    <>
      {/* GEO Summary + Dedicated Commercial Hubs + Pakistan & Global Delivery */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="space-y-6">
              <div className="max-w-3xl">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
                  {homeGeoSummary.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                  {homeGeoSummary.heading}
                </h2>
              </div>
              <AnswerSummaryBox summary={homeGeoSummary.summary} />
            </div>
          </Reveal>

          {/* 5 Dedicated Commercial Hubs in a balanced 3-col layout (2+1 top, 1+1+1 bottom) */}
          <Reveal delayMs={60}>
            <div>
              <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Dedicated AI, Web &amp; E-Commerce Engineering Hubs
                  </h3>
                  <p className="mt-1.5 text-base text-[#A1A1AA]">
                    Deep capability pages tailored for AI automation, Next.js web development, voice
                    and chat agents, SaaS MVPs, and headless commerce.
                  </p>
                </div>
                <Link
                  href="/services"
                  className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
                >
                  <span>Compare all capabilities</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#8B2CFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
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
                      <h4 className="mt-2.5 text-lg font-semibold text-white">{hub.navLabel}</h4>
                      <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">{hub.lead}</p>
                    </div>
                    <div className="relative mt-5 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#C79AFF]">
                      <span>Explore {hub.navLabel} Services</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </SpotlightSurface>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Pakistan City Network + Global Markets */}
          <Reveal delayMs={100}>
            <div className="border border-[#24242C] bg-[#050505] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#24242C] pb-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Regional &amp; International Presence</span>
                  </p>
                  <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-white">
                    Local Industry Depth Across Pakistan. Global Delivery Standards.
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">
                    Collaborating in PKT (UTC+5) across Pakistan&apos;s major commercial centers
                    and overlapping daily with clients in the United States, United Kingdom, United
                    Arab Emirates, Europe, and Australia.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/locations"
                    className="q-btn-secondary inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-4 text-xs font-medium text-white hover:border-[#8B2CFF]"
                  >
                    <span>All Regions</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/locations/pakistan"
                    className="q-btn-secondary inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-[#8B2CFF]/60 bg-[#101014] px-5 text-xs font-medium text-white hover:border-[#8B2CFF]"
                  >
                    <span>Pakistan Agency Hub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {pakistanCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/${city.slug}`}
                    className="group flex min-h-12 items-center justify-between border border-[#24242C] bg-[#101014] px-3.5 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                      <span>{city.city}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
                {internationalCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/${city.slug}`}
                    className="group flex min-h-12 items-center justify-between border border-[#24242C] bg-[#101014] px-3.5 py-2.5 text-xs font-medium text-[#C79AFF] transition-colors hover:border-[#8B2CFF] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                      <span>{city.city}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Proof & Engineering Journal Links */}
          <Reveal delayMs={120}>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="border border-[#24242C] bg-[#050505] p-6">
                <p className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Proof &amp; Live Demos</span>
                </p>
                <h3 className="mt-2.5 text-xl font-semibold text-white">
                  Architecture Case Studies &amp; Evaluation Criteria
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#A1A1AA]">
                  Inspect Quantalyt reference builds, operational metrics tracked in production, and
                  interactive live sandboxes in our AI Lab.
                </p>
                <Link
                  href="/case-studies"
                  className="mt-5 inline-flex min-h-12 items-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white transition-colors hover:border-[#8B2CFF]"
                >
                  <span>Explore Case Studies &amp; Live Demos</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-[#24242C] bg-[#050505] p-6">
                <p className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#8B2CFF]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Engineering Journal</span>
                </p>
                <h3 className="mt-2.5 text-xl font-semibold text-white">
                  Cost Guides, Comparisons &amp; Tooling Playbooks
                </h3>
                <ul className="mt-3 space-y-2">
                  {blogArticles.slice(0, 3).map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex min-h-8 items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8B2CFF]" aria-hidden="true" />
                        <span>{post.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/blog"
                  className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#C79AFF] hover:text-white"
                >
                  <span>Browse all engineering guides</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering Comparison Table */}
      <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ComparisonTable
              title="Why Teams Choose Quantalyt Over Generic Agencies"
              subtitle="A direct architectural comparison between custom Next.js and AI engineering versus off-the-shelf templates and brittle prompt wrappers."
              rows={homeComparisonRows}
            />
          </Reveal>
        </div>
      </section>

      {/* Homepage FAQs */}
      <section className="border-b border-[#24242C] bg-[#101014]/35 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <FaqSection
              heading="AI Automation & Web Development: Frequently Asked Questions"
              faqs={homeFaqs}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
