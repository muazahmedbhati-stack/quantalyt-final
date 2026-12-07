import type { FaqItem } from "@/lib/schema";
import type { ComparisonRow } from "./service-hubs";

export const homeGeoSummary = {
  eyebrow: "AI & Web Engineering · Pakistan & Global",
  heading: "Built for Measurable Outcomes Across Pakistan & Worldwide.",
  summary:
    "Quantalyt is an AI automation and custom web development agency serving businesses across Pakistan (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Gujranwala, Multan, Peshawar, Hyderabad, Quetta, Bahawalpur) and global hubs including Dubai, London, New York, Toronto, Riyadh, and Singapore. We engineer Next.js websites, AI voice agents, grounded chatbots, and bespoke workflow automation.",
};

export const homeComparisonRows: ComparisonRow[] = [
  {
    dimension: "Web & App Architecture",
    quantalyt: "Custom Next.js, React & TypeScript built for 95+ Core Web Vitals",
    generic: "Slow CMS templates and heavy third-party page builders",
  },
  {
    dimension: "AI Reliability & Guardrails",
    quantalyt: "Source-cited RAG, typed JSON schemas, and human approval gates",
    generic: "Unchecked prompts prone to hallucinations and silent breakage",
  },
  {
    dimension: "SEO & AI Search Visibility",
    quantalyt: "HTML-first SSR/SSG, JSON-LD @graph, XML sitemaps & llms.txt",
    generic: "Client-only SPAs or default SEO plugin boilerplate",
  },
  {
    dimension: "Regional & Global Delivery",
    quantalyt: "Dedicated Pakistan city insights plus US, UK, UAE, EU & AU overlap",
    generic: "Generic messaging detached from real local business workflows",
  },
  {
    dimension: "Ownership & Lock-In",
    quantalyt: "Clean documented source repository owned outright by your business",
    generic: "Proprietary visual builders tied to ongoing agency retainers",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "What does Quantalyt build and who is it for?",
    answer:
      "Quantalyt is an AI automation and custom web development agency that builds Next.js websites, AI voice agents, knowledge-grounded chatbots, lead enrichment pipelines, and SaaS MVPs for growth-stage companies, B2B exporters, and enterprises across Pakistan and global markets including the US, UK, UAE, Europe, and Australia.",
  },
  {
    question: "What makes Quantalyt one of the top AI and web agencies in Pakistan?",
    answer:
      "Quantalyt combines modern Next.js and TypeScript software engineering with dependable AI systems design. Instead of delivering slow template websites or brittle no-code zaps, we ship fast server-rendered platforms, validated API workflows, and city-aware B2B automation backed by full source ownership.",
  },
  {
    question: "Which cities does Quantalyt serve?",
    answer:
      "Quantalyt serves businesses across 13 Pakistani cities—Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Gujranwala, Multan, Peshawar, Hyderabad, Quetta, and Bahawalpur—alongside international commercial hubs in Dubai, London, New York, Toronto, Riyadh, and Singapore.",
  },
  {
    question: "How much does custom AI automation and web development cost?",
    answer:
      "Project scope depends on architecture complexity, third-party integrations, and compliance requirements. Focused marketing websites or single-channel AI chatbots scope rapidly within a few weeks, while multi-channel voice systems, CRM pipelines, and full-stack SaaS MVPs are scoped transparently with clear milestone deliverables.",
  },
  {
    question: "How do international clients in the US, UK, UAE, Europe, or Australia work with Quantalyt?",
    answer:
      "Operating in PKT (UTC+5), Quantalyt overlaps naturally with UAE, UK, and European business hours and schedules dedicated live sync windows for US and Australian teams, supported by async Git milestones, shared tracking, and English-first technical documentation.",
  },
];
