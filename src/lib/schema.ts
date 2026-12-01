import { siteConfig } from "@/config/site";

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
  { "@type": "City", name: "Multan" },
  { "@type": "City", name: "Peshawar" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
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
      url: `${siteConfig.url}/brand/quantalyt-og.png`,
      width: 1200,
      height: 630,
    },
    knowsAbout: [
      "Artificial Intelligence",
      "AI Automation",
      "Web Development",
      "Custom Web Applications",
      "AI Chatbots",
      "AI Voice Agents",
      "UI/UX Design",
      "Next.js Development",
      "SaaS MVP Development",
      "Workflow Automation",
    ],
    areaServed: AREA_SERVED_PLACES,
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
    alternateName: ["Quantalyt.com", "Quantalyt AI & Web Agency"],
    description: siteConfig.positioning,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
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
      url: `${siteConfig.url}/brand/quantalyt-og.png`,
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

export function buildGraphDocument(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
