import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical } from "lucide-react";
import { aiLabTools } from "@/data/ai-lab";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

export function AiLabPreviewSection() {
  const latestTools = [...aiLabTools]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, 3);

  return (
    <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI Lab</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Explore What We&apos;re Building.
              </h2>
            </div>

            <Link
              href="/ai-lab"
              className="q-btn-secondary group inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white hover:border-[#8B2CFF]"
            >
              <span>Open AI Lab Directory</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#8B2CFF] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Product gallery tiles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestTools.map((tool, idx) => (
            <Reveal key={tool.slug} delayMs={idx * 90} className="flex">
              <SpotlightSurface
                href={`/ai-lab/${tool.slug}`}
                className="flex w-full flex-col justify-between border border-[#24242C] bg-[#101014] p-6 hover:border-[#8B2CFF]"
              >
                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="border border-[#24242C] bg-[#050505] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                      {tool.category}
                    </span>
                    <span className="font-mono-label text-[11px] text-[#71717A]">
                      {tool.publishedLabel}
                    </span>
                  </div>

                  {/* Animated studio product glyph strip */}
                  <div
                    className="relative mt-5 flex h-20 items-center justify-between overflow-hidden border border-[#24242C] bg-[#050505] px-4 transition-colors duration-300 group-hover:border-[#8B2CFF]/45"
                    aria-hidden="true"
                  >
                    <span className="animate-q-scan pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#8B2CFF]/12 to-transparent" />
                    <div className="relative space-y-2">
                      <div className="h-1.5 w-16 bg-[#8B2CFF] transition-all duration-300 group-hover:w-24 group-hover:bg-[#C79AFF]" />
                      <div className="h-1.5 w-24 bg-[#24242C] transition-all duration-300 group-hover:w-28 group-hover:bg-[#5B20FF]/55" />
                    </div>
                    <span className="relative inline-flex items-center gap-1.5 font-mono-label text-xs text-[#71717A] transition-colors group-hover:text-white">
                      <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" />
                      <span>{tool.version}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white transition-colors group-hover:text-[#C79AFF]">
                  <span>
                    Launch {tool.category} Tool
                    <span className="sr-only"> — {tool.name}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
