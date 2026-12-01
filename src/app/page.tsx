import { buildPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { AiLabPreviewSection } from "@/components/home/AiLabPreviewSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: "Quantalyt — AI Automation Agency & Technology Studio",
  description:
    "Intelligent AI systems that automate conversations, capture opportunities, and accelerate business growth.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesShowcase />
      <SelectedWorkSection />
      <AiLabPreviewSection />
      <FinalCtaSection />
    </>
  );
}
