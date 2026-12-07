import type { FaqItem } from "@/lib/schema";
import type { ServiceHubSlug } from "./service-hubs";
import { citiesPart1 } from "./cities-part1";
import { citiesPart2 } from "./cities-part2";
import { citiesPart3 } from "./cities-part3";
import { internationalCities } from "./cities-global";

export interface CityUseCase {
  title: string;
  sector: string;
  detail: string;
}

export interface CityLocation {
  slug: string;
  city: string;
  region: string;
  hubGroup?: "pakistan" | "global";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  answerSummary: string;
  localIndustries: string[];
  commercialClusters: string;
  localLandscapeHeading: string;
  localParagraphs: string[];
  localUseCases: CityUseCase[];
  timezoneAndDelivery: string;
  recommendedServices: { slug: ServiceHubSlug; anchorText: string }[];
  faqs: FaqItem[];
}

export const pakistanCities: CityLocation[] = [
  ...citiesPart1,
  ...citiesPart2,
  ...citiesPart3,
];

export { internationalCities };

export const allCityLocations: CityLocation[] = [
  ...pakistanCities,
  ...internationalCities,
];

export function getCityBySlug(slug: string): CityLocation | undefined {
  return allCityLocations.find((item) => item.slug === slug);
}

export const pakistanHubData = {
  metaTitle: "Top AI & Web Development Agency in Pakistan | Quantalyt",
  metaDescription:
    "Quantalyt delivers custom Next.js websites, AI voice agents, chatbots, and workflow automation across Lahore, Karachi, Islamabad, Gujranwala, Sialkot, Hyderabad & more.",
  eyebrow: "Pakistan National Hub · 13 Commercial Cities",
  h1: "AI Automation & Custom Web Development Agency in Pakistan.",
  lead: "Engineering Next.js digital platforms, 24/7 AI voice and chat systems, and B2B workflow automation tailored to Pakistan's major commercial and industrial hubs.",
  answerSummary:
    "Quantalyt is an AI automation and custom web development agency serving businesses across Pakistan—including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Gujranwala, Multan, Peshawar, Hyderabad, Quetta, and Bahawalpur—while delivering global software projects to clients in Dubai, London, New York, Toronto, Riyadh, and Singapore.",
  nationalOverview: [
    "Businesses across Pakistan face a distinct two-part digital challenge: domestic teams need fast, mobile-first platforms that convert efficiently over local 4G networks and handle high-volume bilingual inquiries, while Pakistani exporters and software firms need world-class web engineering and AI automation that inspire immediate trust with buyers in London, Dubai, New York, Berlin, and Sydney.",
    "Quantalyt bridges that gap with single-standard software craftsmanship. Instead of stitching together brittle WordPress themes or unreliable no-code scripts, we architect server-rendered Next.js web applications, retrieval-grounded AI chatbots, low-latency inbound voice agents, and deterministic CRM pipelines tailored to each city's real economic drivers—from Sialkot surgical exporters and Gujranwala sanitaryware manufacturers to Karachi fintechs and Lahore SaaS brands.",
  ],
  globalBridgeNote:
    "Operating in PKT (UTC+5), Quantalyt collaborates live with domestic executives across Pakistan while maintaining seamless daily overlap with the UAE, Saudi Arabia, United Kingdom, Europe, Singapore, and North America.",
  faqs: [
    {
      question: "Which cities in Pakistan does Quantalyt actively serve?",
      answer:
        "Quantalyt serves businesses across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Gujranwala, Multan, Peshawar, Hyderabad, Quetta, and Bahawalpur—tailoring web engineering and AI workflows to each city's core commercial and export industries.",
    },
    {
      question: "What makes Quantalyt different from traditional Pakistani web design agencies?",
      answer:
        "Most local agencies rely on slow, plugin-heavy WordPress templates and generic layouts. Quantalyt engineers custom Next.js, React, and TypeScript platforms built for 95+ mobile Core Web Vitals, clean technical SEO, structured JSON-LD data, and native AI automation.",
    },
    {
      question: "Can Pakistani exporters use Quantalyt to automate international buyer RFQs?",
      answer:
        "Yes. For B2B exporters in Sialkot, Faisalabad, Gujranwala, and Gujrat, we build fast international Next.js catalogs paired with AI buyer assistants and RFQ parsing pipelines that qualify overseas importers around the clock.",
    },
    {
      question: "Does Quantalyt build AI systems that work with both English and Urdu customer inquiries?",
      answer:
        "Yes. We design conversational voice and chat workflows capable of understanding English, Urdu, and Roman-Urdu phrasing while remaining strictly grounded in your verified policies, pricing, and schedules.",
    },
  ] satisfies FaqItem[],
};
