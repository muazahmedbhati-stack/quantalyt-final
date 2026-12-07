import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraphDocument,
  buildWebPageNode,
  ORG_ID,
} from "@/lib/schema";
import { blogArticles, getBlogArticleBySlug } from "@/data/blog";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FaqSection } from "@/components/seo/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found | Quantalyt",
      description: "The requested Quantalyt engineering article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    keywords: [
      article.category,
      ...article.relatedServices.map((s) => s.label),
      ...article.relatedLocations.map((l) => `web development ${l.label}`),
    ],
    ogType: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const pagePath = `/blog/${article.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: pagePath },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: pagePath,
      name: article.metaTitle,
      description: article.metaDescription,
    }),
    {
      "@type": "BlogPosting",
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      url: `${siteConfig.url}${pagePath}`,
      mainEntityOfPage: `${siteConfig.url}${pagePath}`,
      author: {
        "@type": "Organization",
        "@id": ORG_ID,
        name: siteConfig.name,
      },
      publisher: { "@id": ORG_ID },
      articleSection: article.category,
    },
    buildBreadcrumbNode(breadcrumbs),
    buildFaqNode(article.faqs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <Link
            href="/blog"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Guides</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#24242C] bg-[#101014] px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#C79AFF]">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              <span>{article.category}</span>
            </span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">
              Published {article.publishedLabel}
            </span>
            <span className="font-mono-label text-xs text-[#A1A1AA]">{article.readTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-8">
            <AnswerSummaryBox
              label="Key Takeaway · Answer-First Summary"
              summary={article.answerSummary}
            />
          </div>
        </div>
      </section>

      <article className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#A1A1AA]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {article.comparisonTitle && article.comparisonRows && (
            <div className="pt-4">
              <ComparisonTable
                title={article.comparisonTitle}
                rows={article.comparisonRows}
              />
            </div>
          )}

          <div className="pt-4">
            <FaqSection
              heading="Questions & Implementation Notes"
              faqs={article.faqs}
            />
          </div>

          <div className="border-t border-[#24242C] pt-10">
            <h2 className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
              Related Services &amp; Regional Hubs
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {article.relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex min-h-14 items-center justify-between border border-[#24242C] bg-[#101014] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#8B2CFF]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
                </Link>
              ))}
              {article.relatedLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group flex min-h-14 items-center justify-between border border-[#24242C] bg-[#101014] px-5 py-3 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white"
                >
                  <span>{loc.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
