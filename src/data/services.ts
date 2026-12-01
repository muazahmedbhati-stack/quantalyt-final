export type ServiceSlug =
  | "ai-voice-agents"
  | "ai-chatbots"
  | "lead-generation"
  | "custom-ai-tools";

export interface ServiceDefinition {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  href: `/services#${ServiceSlug}`;
  summary: string;
  conciseLead: string;
  capabilities: string[];
  integrations: string[];
  ctaLabel: string;
}

export const servicesData: ServiceDefinition[] = [
  {
    slug: "ai-voice-agents",
    index: "01",
    title: "AI Voice Agents",
    shortTitle: "Voice AI",
    href: "/services#ai-voice-agents",
    summary:
      "Natural inbound and outbound voice systems that qualify callers and book appointments directly.",
    conciseLead:
      "Answer every call immediately, capture structured intent, verify availability, and route exceptions to your team.",
    capabilities: [
      "Inbound call handling & triage",
      "Outbound confirmation & follow-up",
      "Real-time appointment scheduling",
      "Warm human transfer & CRM call logging",
    ],
    integrations: ["SIP & Telephony", "Calendar APIs", "CRM Sync"],
    ctaLabel: "Scope a Voice Agent",
  },
  {
    slug: "ai-chatbots",
    index: "02",
    title: "AI Chatbots",
    shortTitle: "Chatbots",
    href: "/services#ai-chatbots",
    summary:
      "Knowledge-grounded website assistants that resolve buyer questions and capture qualified intent.",
    conciseLead:
      "Built strictly around your verified documentation and workflows so every conversation moves prospects toward action.",
    capabilities: [
      "Source-cited documentation Q&A",
      "Guided buyer qualification",
      "Direct calendar & ticket handoff",
      "Strict policy refusal boundaries",
    ],
    integrations: ["Web Widget", "Help Docs & CMS", "HubSpot / Zendesk"],
    ctaLabel: "Plan a Chatbot",
  },
  {
    slug: "lead-generation",
    index: "03",
    title: "Lead Generation",
    shortTitle: "Lead Systems",
    href: "/services#lead-generation",
    summary:
      "Automated acquisition workflows that capture, enrich, score, and organize prospects in your CRM.",
    conciseLead:
      "Replace manual intake sorting with deterministic scoring, clean enrichment, and structured follow-ups.",
    capabilities: [
      "Multi-channel lead capture & dedupe",
      "Transparent ICP scoring rubrics",
      "Firmographic data normalization",
      "Automated follow-ups & deal routing",
    ],
    integrations: ["Webhooks & Forms", "Enrichment APIs", "CRM Pipelines"],
    ctaLabel: "Design a Lead System",
  },
  {
    slug: "custom-ai-tools",
    index: "04",
    title: "Custom AI Tools",
    shortTitle: "Custom AI",
    href: "/services#custom-ai-tools",
    summary:
      "Purpose-built internal software, copilots, and pipelines engineered for specific operational needs.",
    conciseLead:
      "Bespoke Next.js and TypeScript applications with schema guardrails, human review gates, and full source ownership.",
    capabilities: [
      "Internal scoping & quoting workspaces",
      "Document extraction & validation",
      "Multi-model orchestration APIs",
      "Human-in-the-loop approval queues",
    ],
    integrations: ["Internal Databases", "REST / GraphQL", "Role-Gated Auth"],
    ctaLabel: "Build a Custom Tool",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesData.find((service) => service.slug === slug);
}
