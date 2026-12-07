import { BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbNode,
  buildGraphDocument,
  buildWebPageNode,
  ORG_ID,
} from "@/lib/schema";
import { blogArticles } from "@/data/blog";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnswerSummaryBox } from "@/components/seo/AnswerSummaryBox";
import { BlogDirectoryClient } from "@/components/blog/BlogDirectoryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const BLOG_TITLE = "AI & Web Engineering Guides, Costs & Playbooks | Quantalyt";
const BLOG_DESCRIPTION =
  "Read Quantalyt cost guides, Next.js vs. WordPress comparisons, and AI voice/chatbot engineering playbooks built for Pakistan and global teams.";

export const metadata = buildPageMetadata({
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  path: "/blog",
  keywords: [
    "custom web development cost Pakistan",
    "Next.js vs WordPress agency",
    "AI automation implementation guide",
    "AI voice agents vs chatbots",
  ],
});

export default function BlogIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  const schemaGraph = buildGraphDocument([
    buildWebPageNode({
      path: "/blog",
      name: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
    }),
    {
      "@type": "Blog",
      "@id": `${siteConfig.url}/blog#blog`,
      url: `${siteConfig.url}/blog`,
      name: "Quantalyt Engineering & AI Automation Journal",
      description: BLOG_DESCRIPTION,
      publisher: { "@id": ORG_ID },
    },
    buildBreadcrumbNode(breadcrumbs),
  ]);

  return (
    <>
      <JsonLdGraph data={schemaGraph} />

      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-grid-backdrop pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <p className="animate-q-enter-up inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Engineering Journal · Cost Guides &amp; Playbooks</span>
          </p>
          <h1
            style={{ animationDelay: "70ms" }}
            className="animate-q-enter-up mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            Technical Guides for Buyers Building Real AI &amp; Web Systems.
          </h1>
          <p
            style={{ animationDelay: "130ms" }}
            className="animate-q-enter-up mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]"
          >
            In-depth cost breakdowns, architecture comparisons, and deployment playbooks written by
            Quantalyt engineers for founders and operational leaders.
          </p>

          <div style={{ animationDelay: "190ms" }} className="animate-q-enter-up mt-10">
            <AnswerSummaryBox summary="The Quantalyt Engineering Journal publishes transparent cost guides, framework comparisons (Next.js vs. WordPress, custom TypeScript AI vs. no-code wrappers), and regional digitization playbooks tailored for commercial teams in Pakistan and global markets." />
          </div>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BlogDirectoryClient articles={blogArticles} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
