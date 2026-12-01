import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical } from "lucide-react";
import { aiLabTools } from "@/data/ai-lab";
import { Reveal } from "@/components/ui/Reveal";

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
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-5 text-xs font-medium text-white transition-colors hover:border-[#8B2CFF]"
            >
              <span>Open AI Lab Directory</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Product gallery tiles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/ai-lab/${tool.slug}`}
              className="group flex flex-col justify-between border border-[#24242C] bg-[#101014] p-6 transition-colors hover:border-[#8B2CFF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="border border-[#24242C] bg-[#050505] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                    {tool.category}
                  </span>
                  <span className="font-mono-label text-[11px] text-[#71717A]">
                    {tool.publishedLabel}
                  </span>
                </div>

                {/* Minimalist studio product glyph strip */}
                <div className="mt-5 flex h-20 items-center justify-between border border-[#24242C] bg-[#050505] px-4" aria-hidden="true">
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-16 bg-[#8B2CFF]" />
                    <div className="h-1.5 w-24 bg-[#24242C]" />
                  </div>
                  <span className="font-mono-label text-xs text-[#71717A] transition-colors group-hover:text-white">
                    {tool.version}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  {tool.name}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                  {tool.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#8B2CFF]">
                <span>Open Tool</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
