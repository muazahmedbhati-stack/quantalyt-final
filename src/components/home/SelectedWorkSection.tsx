import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { Reveal } from "@/components/ui/Reveal";

export function SelectedWorkSection() {
  const featuredThree = projectsData.slice(0, 3);

  return (
    <section className="border-b border-[#24242C] bg-[#101014]/35 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Concept Builds &amp; System Architectures.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
            >
              <span>View all work</span>
              <ArrowUpRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featuredThree.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group flex flex-col justify-between border border-[#24242C] bg-[#050505] p-5 transition-colors hover:border-[#8B2CFF]/70"
            >
              <div>
                <ProjectVisualPreview project={project} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] text-[#A1A1AA]">
                    {project.industry}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#8B2CFF]">
                    {project.statusLabel}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
                  {project.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#8B2CFF]">
                <span>Inspect Architecture</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
