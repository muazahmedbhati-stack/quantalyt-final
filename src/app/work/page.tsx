import { buildPageMetadata } from "@/lib/metadata";
import { projectsData } from "@/data/projects";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: "Work",
  description:
    "Explore Quantalyt concept builds and reference system architectures across AI Voice Agents, AI Chatbots, Lead Generation, and Custom AI Tools.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div aria-hidden="true" className="q-radial-stage pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
            Work
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            System Architectures Engineered for Production.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            Reference builds clearly labeled as Concept Architectures until verified client case
            studies are published.
          </p>
        </div>
      </section>

      <section className="border-b border-[#24242C] bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <WorkGalleryClient projects={projectsData} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
