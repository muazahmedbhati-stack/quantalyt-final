import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqNode, buildGraphDocument, buildWebPageNode } from "@/lib/schema";
import { homeFaqs } from "@/data/home-seo";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { AiLabPreviewSection } from "@/components/home/AiLabPreviewSection";
import { HomeSeoSections } from "@/components/home/HomeSeoSections";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const HOME_TITLE = "Top Web Development & AI Automation Agency | Quantalyt";
const HOME_DESCRIPTION =
  "Quantalyt engineers high-performance Next.js websites, custom web applications, AI voice agents, grounded chatbots, and workflow automation for Pakistan and global markets.";

export const metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: [
    "top web development agency",
    "best web developers",
    "custom Next.js web development",
    "AI automation agency",
    "AI voice agents and chatbots",
    "web development agency Pakistan Dubai London New York",
    "full-stack React TypeScript studio",
  ],
});

export default function HomePage() {
  const homeSchema = buildGraphDocument([
    buildWebPageNode({
      path: "/",
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
    }),
    buildFaqNode(homeFaqs),
  ]);

  return (
    <>
      <JsonLdGraph data={homeSchema} />
      <HeroSection />
      <ServicesShowcase />
      <SelectedWorkSection />
      <AiLabPreviewSection />
      <HomeSeoSections />
      <FinalCtaSection />
    </>
  );
}
