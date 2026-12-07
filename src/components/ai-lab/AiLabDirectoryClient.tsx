"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Sparkles, X } from "lucide-react";
import { labCategories, type AiLabTool, type LabCategory } from "@/data/ai-lab";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

export function AiLabDirectoryClient({
  tools,
  initialQuery = "",
}: {
  tools: AiLabTool[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<"All" | LabCategory>("All");

  const sortedByDate = useMemo(
    () => [...tools].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)),
    [tools]
  );

  const featuredTools = useMemo(
    () => sortedByDate.filter((tool) => tool.featured),
    [sortedByDate]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedByDate.filter((tool) => {
      const categoryMatch =
        selectedCategory === "All" || tool.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.category,
        ...tool.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, sortedByDate]);

  const isFiltering = query.trim().length > 0 || selectedCategory !== "All";

  return (
    <div className="space-y-16">
      {/* Search & Category Filter Controls */}
      <div className="relative border border-[#24242C] bg-[#101014] p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/50 to-transparent"
        />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="ai-lab-search" className="sr-only">
              Search AI Lab tools
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              id="ai-lab-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, topics, or workflows..."
              className="h-10 w-full border border-[#24242C] bg-[#050505] pl-10 pr-9 text-sm text-white placeholder:text-[#71717A] transition-colors focus:border-[#8B2CFF]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] transition-colors hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter AI Lab tools by category"
            className="flex flex-wrap gap-2"
          >
            {labCategories.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#8B2CFF] text-white shadow-[0_0_18px_-4px_rgba(139,44,255,0.6)]"
                      : "border border-[#24242C] bg-[#050505] text-[#A1A1AA] hover:border-[#A1A1AA]/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Featured Tools (shown when not filtering) */}
      {!isFiltering && featuredTools.length > 0 && (
        <div className="animate-q-panel-swap">
          <div className="mb-6 flex items-center justify-between border-b border-[#24242C] pb-4">
            <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B2CFF]">
              <Sparkles className="h-3.5 w-3.5 animate-q-pulse" aria-hidden="true" />
              <span>Featured Tools</span>
            </div>
            <span className="font-mono-label text-[11px] text-[#71717A]">
              {featuredTools.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredTools.map((tool, idx) => (
              <div
                key={tool.slug}
                style={{ animationDelay: `${idx * 75}ms` }}
                className="animate-q-enter-up flex"
              >
                <SpotlightSurface
                  as="article"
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

                    <h2 className="mt-4 text-xl font-semibold tracking-tight text-white">
                      {tool.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="relative mt-6 flex items-center justify-between border-t border-[#24242C] pt-4">
                    <span className="font-mono-label text-[11px] text-[#71717A]">
                      {tool.version} • {tool.status}
                    </span>
                    <Link
                      href={`/ai-lab/${tool.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors group-hover:text-[#C79AFF]"
                    >
                      <span>Open Tool</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </SpotlightSurface>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Latest / Directory Listing */}
      <div>
        <div className="mb-6 flex items-center justify-between border-b border-[#24242C] pb-4">
          <h2 className="font-mono-label text-xs uppercase tracking-[0.16em] text-white">
            {isFiltering ? "Matching Tools" : "Latest Published Tools"}
          </h2>
          <span className="font-mono-label text-[11px] text-[#71717A]">
            {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
          </span>
        </div>

        {filteredTools.length === 0 ? (
          <div className="animate-q-panel-swap border border-[#24242C] bg-[#101014] p-12 text-center">
            <p className="text-base font-medium text-white">
              No AI Lab tools matched &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="q-btn-secondary mt-5 inline-flex h-9 items-center justify-center border border-[#24242C] bg-[#050505] px-4 text-xs font-medium text-white hover:border-[#8B2CFF] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${query}`}
            className="animate-q-panel-swap divide-y divide-[#24242C] border border-[#24242C] bg-[#101014]"
          >
            {filteredTools.map((tool) => (
              <article
                key={tool.slug}
                className="group flex flex-col justify-between gap-6 p-6 transition-colors duration-200 hover:bg-[#15151B] sm:p-7 lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-[#24242C] bg-[#050505] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B2CFF]">
                      {tool.category}
                    </span>
                    <span className="font-mono-label text-[11px] text-[#71717A]">
                      {tool.publishedLabel}
                    </span>
                    <span className="font-mono-label text-[11px] text-[#71717A]">
                      {tool.version}
                    </span>
                    <span className="font-mono-label text-[11px] text-[#A1A1AA]">
                      {tool.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {tool.shortDescription}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tool.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#24242C] bg-[#050505] px-2 py-0.5 font-mono-label text-[10px] text-[#71717A] transition-colors group-hover:border-[#8B2CFF]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    href={`/ai-lab/${tool.slug}`}
                    className="inline-flex h-10 items-center justify-center gap-2 border border-[#24242C] bg-[#050505] px-5 text-sm font-medium text-white transition-all duration-200 group-hover:border-[#8B2CFF] group-hover:bg-[#8B2CFF] group-hover:shadow-[0_0_20px_-4px_rgba(139,44,255,0.55)]"
                  >
                    <span>Open Tool</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
