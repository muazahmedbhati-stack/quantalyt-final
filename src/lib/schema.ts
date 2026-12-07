import { siteConfig } from "@/config/site";
import type { ProjectItem } from "@/data/projects";
import type { AiLabTool } from "@/data/ai-lab";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const AREA_SERVED_PLACES = [
  { "@type": "Country", name: "Pakistan" },
  { "@type": "City", name: "Lahore" },
  { "@type": "City", name: "Karachi" },
  { "@type": "City", name: "Islamabad" },
  { "@type": "City", name: "Rawalpindi" },
  { "@type": "City", name: "Faisalabad" },
  { "@type": "City", name: "Sialkot" },
  { "@type": "City", name: "Gujrat" },
  { "@type": "City", name: "Gujranwala" },
  { "@type": "City", name: "Multan" },
  { "@type": "City", name: "Peshawar" },
  { "@type": "City", name: "Hyderabad" },
  { "@type": "City", name: "Quetta" },
  { "@type": "City", name: "Bahawalpur" },
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "London" },
  { "@type": "City", name: "New York" },
  { "@type": "City", name: "Toronto" },
  { "@type": "City", name: "Riyadh" },
  { "@type": "City", name: "Singapore" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Canada" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "Singapore" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Place", name: "Worldwide" },
] as const;

export function buildRootEntityGraph() {
  const sameAs = siteConfig.socialChannels
    .map((channel) => channel.href)
    .filter((href): href is string => Boolean(href));

  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "sales",
    url: `${siteConfig.url}/contact`,
    availableLanguage: ["English", "Urdu"],
  };

  if (siteConfig.contactEmail) {
    contactPoint.email = siteConfig.contactEmail;
  }
  if (siteConfig.contactPhone) {
    contactPoint.telephone = siteConfig.contactPhone;
  }

  const ogUrl = `${siteConfig.url}${siteConfig.ogImagePath}`;

  const organizationNode: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.positioning,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: {
      "@type": "ImageObject",
      url: ogUrl,
      width: 1200,
      height: 630,
    },
    knowsAbout: [
      "Web Development",
      "Custom Web Applications",
      "Next.js Development",
      "React and TypeScript Engineering",
      "Technical SEO Architecture",
      "Core Web Vitals Optimization",
      "Artificial Intelligence",
      "AI Automation",
      "AI Chatbots",
      "AI Voice Agents",
      "SaaS MVP Development",
      "Headless E-Commerce Development",
      "Workflow Automation",
    ],
    areaServed: AREA_SERVED_PLACES,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development & AI Automation Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Next.js Web Development",
            url: `${siteConfig.url}/services/web-development-agency`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Automation & CRM Workflows",
            url: `${siteConfig.url}/services/ai-automation-agency`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Voice Agents & RAG Chatbots",
            url: `${siteConfig.url}/services/ai-chatbots-voice-agents`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SaaS MVP & Internal AI Tools",
            url: `${siteConfig.url}/services/saas-mvp-development`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Headless E-Commerce Development",
            url: `${siteConfig.url}/services/ecommerce-development`,
          },
        },
      ],
    },
    contactPoint,
  };

  if (sameAs.length > 0) {
    organizationNode.sameAs = sameAs;
  }

  const websiteNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: [
      "Quantalyt.com",
      "Quantalyt AI & Web Agency",
      "Quantalyt Web Development Studio",
    ],
    description: siteConfig.positioning,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/ai-lab?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode, websiteNode],
  };
}

export function buildWebPageNode({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}${siteConfig.ogImagePath}`,
      width: 1200,
      height: 630,
    },
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function buildBreadcrumbNode(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildServiceNode({
  path,
  name,
  serviceType,
  description,
  areaServedOverride,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServedOverride?: { "@type": string; name: string }[];
}) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": ORG_ID },
    areaServed: areaServedOverride ?? AREA_SERVED_PLACES,
  };
}

export function buildFaqNode(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCreativeWorkNode(project: ProjectItem) {
  return {
    "@type": "CreativeWork",
    "@id": `${siteConfig.url}/work/${project.slug}#work`,
    name: project.name,
    description: project.shortDescription,
    url: `${siteConfig.url}/work/${project.slug}`,
    creator: { "@id": ORG_ID },
    about: [project.industry, project.solutionType, ...project.technicalStack],
  };
}

export function buildSoftwareAppNode(tool: AiLabTool) {
  return {
    "@type": "WebApplication",
    "@id": `${siteConfig.url}/ai-lab/${tool.slug}#app`,
    name: tool.name,
    description: tool.longDescription,
    url: `${siteConfig.url}/ai-lab/${tool.slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    softwareVersion: tool.version,
    datePublished: tool.publishedAt,
    publisher: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function buildGraphDocument(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
