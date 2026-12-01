"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { blogCategories, type BlogArticle, type BlogCategory } from "@/data/blog";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

export function BlogDirectoryClient({ articles }: { articles: BlogArticle[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      const catMatch = selectedCategory === "All" || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(q);
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-10">
      <div className="relative border border-[#24242C] bg-[#101014] p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/50 to-transparent"
        />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="blog-search" className="sr-only">
              Search engineering guides and articles
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cost guides, comparisons, or playbooks..."
              className="h-12 w-full border border-[#24242C] bg-[#050505] pl-10 pr-10 text-sm text-white placeholder:text-[#A1A1AA]/70 transition-colors focus:border-[#8B2CFF]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear article search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap gap-2"
          >
            {blogCategories.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-10 px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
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

      {filtered.length === 0 ? (
        <div className="border border-[#24242C] bg-[#101014] p-12 text-center">
          <p className="text-base font-medium text-white">
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="q-btn-secondary mt-5 inline-flex min-h-12 items-center justify-center border border-[#24242C] bg-[#050505] px-5 text-xs font-medium text-white hover:border-[#8B2CFF] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          key={`${selectedCategory}-${query}`}
          className="animate-q-panel-swap grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filtered.map((article) => (
            <SpotlightSurface
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="flex flex-col justify-between border border-[#24242C] bg-[#101014] p-6 hover:border-[#8B2CFF]"
            >
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#24242C] bg-[#050505] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#C79AFF]">
                    {article.category}
                  </span>
                  <span className="font-mono-label text-[11px] text-[#A1A1AA]">
                    {article.publishedLabel} · {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">
                  {article.excerpt}
                </p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-[#24242C] pt-4 text-xs font-medium text-white group-hover:text-[#C79AFF]">
                <span>
                  Read Guide
                  <span className="sr-only"> — {article.title}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </SpotlightSurface>
          ))}
        </div>
      )}
    </div>
  );
}
