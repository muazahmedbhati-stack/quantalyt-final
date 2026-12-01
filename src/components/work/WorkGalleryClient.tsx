"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisualPreview } from "@/components/home/ProjectVisualPreview";

const solutionFilters = [
  "All",
  "AI Voice Agents",
  "AI Chatbots",
  "Lead Generation",
  "Custom AI Tools",
] as const;

export function WorkGalleryClient({ projects }: { projects: ProjectItem[] }) {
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
              className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#8B2CFF] text-white"
                  : "border border-[#24242C] bg-[#101014] text-[#A1A1AA] hover:text-white"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group flex flex-col justify-between border border-[#24242C] bg-[#101014] p-6 transition-colors hover:border-[#8B2CFF]"
          >
            <div>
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

            <div className="mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#8B2CFF]">
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
