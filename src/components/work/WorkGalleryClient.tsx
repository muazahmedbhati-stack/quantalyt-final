"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisualPreview } from "@/components/home/ProjectVisualPreview";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

const solutionFilters = [
  "All",
  "AI Voice Agents",
  "AI Chatbots",
  "Lead Generation",
  "Custom AI Tools",
] as const;

export function WorkGalleryClient({
  projects,
  basePath = "/work",
  ctaLabel = "View Project",
}: {
  projects: ProjectItem[];
  basePath?: "/work" | "/case-studies";
  ctaLabel?: string;
}) {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.solutionType === activeFilter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by solution type"
        className="flex flex-wrap gap-2 border-b border-[#24242C] pb-6"
      >
        {solutionFilters.map((filter) => {
          const active = filter === activeFilter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter)}
              className={`px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-[#8B2CFF] text-white shadow-[0_0_18px_-4px_rgba(139,44,255,0.6)]"
                  : "border border-[#24242C] bg-[#101014] text-[#A1A1AA] hover:border-[#A1A1AA]/40 hover:text-white"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div key={activeFilter} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, idx) => (
          <div
            key={project.slug}
            style={{ animationDelay: `${idx * 70}ms` }}
            className="animate-q-enter-up flex"
          >
            <SpotlightSurface
              href={`${basePath}/${project.slug}`}
              className="flex w-full flex-col justify-between border border-[#24242C] bg-[#101014] p-6 hover:border-[#8B2CFF]"
            >
              <div className="relative">
                <ProjectVisualPreview project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] text-[#A1A1AA]">
                    {project.industry}
                  </span>
                  <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
                    {project.statusLabel}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white transition-colors group-hover:text-[#C79AFF]">
                <span>
                  {ctaLabel}
                  <span className="sr-only"> — {project.name}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </SpotlightSurface>
          </div>
        ))}
      </div>
    </div>
  );
}
