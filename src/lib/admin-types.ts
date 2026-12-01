export type PopupFrequency = "once_per_session" | "once_per_day" | "always_on_refresh";
export type PopupTargetPages = "home_only" | "all_pages";
export type PopupVariant = "obsidian_modal" | "top_spotlight_bar";

export type AiProviderId = "openai" | "gemini" | "anthropic" | "openai_compatible";

export interface PopupBannerConfig {
  enabled: boolean;
  variant: PopupVariant;
  badge: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  showWhatsappButton: boolean;
  delayMs: number;
  frequency: PopupFrequency;
  targetPages: PopupTargetPages;
}

export interface ChatbotGuardrailsConfig {
  enabled: boolean;
  botName: string;
  welcomeMessage: string;
  placeholderText: string;
  provider: AiProviderId;
  model: string;
  customBaseUrl: string;
  systemPrompt: string;
  knowledgeBase: string;
  temperature: number;
  maxOutputTokens: number;
  maxPromptChars: number;
  rateLimitPer10Min: number;
  showLeadShortcut: boolean;
  allowLocalFallback: boolean;
}

export interface SiteFeaturesConfig {
  showFloatingWhatsapp: boolean;
  maintenanceBannerEnabled: boolean;
  maintenanceBannerText: string;
}

export interface AdminStoredSettings {
  updatedAt: string;
  popup: PopupBannerConfig;
  chatbot: ChatbotGuardrailsConfig;
  features: SiteFeaturesConfig;
  /** AES-256-GCM encrypted API key stored server-side only; never sent to browser. */
  encryptedProviderApiKey?: string;
  maskedProviderApiKey?: string;
}

export interface PublicRuntimeConfig {
  updatedAt: string;
  popup: PopupBannerConfig;
  chatbot: {
    enabled: boolean;
    botName: string;
    welcomeMessage: string;
    placeholderText: string;
    showLeadShortcut: boolean;
    maxPromptChars: number;
    hasAiBackend: boolean;
  };
  features: SiteFeaturesConfig;
}

export const DEFAULT_SYSTEM_PROMPT = `You are the Quantalyt AI Concierge, representing Quantalyt — an AI automation and custom web development agency serving businesses across Pakistan (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Multan, Peshawar) and global markets (US, UK, UAE, Europe, Australia).

Rules:
1. Answer concisely, accurately, and professionally using only verified facts about Quantalyt's capabilities: Custom Next.js & React Web Development, AI Voice Agents, Knowledge-Grounded RAG Chatbots, Lead Enrichment & CRM Automation, SaaS MVPs, and Headless E-Commerce.
2. Never invent fake client names, fabricated ROI metrics, unauthorized pricing guarantees, or unverified legal/compliance claims.
3. For custom quotes, technical scoping, or urgent inquiries, direct visitors to /contact or WhatsApp +92 339 7444694 (0339-7444694).
4. If asked something outside Quantalyt's services or knowledge context, politely decline and steer back to how Quantalyt can help.`;

export const DEFAULT_KNOWLEDGE_BASE = `Services:
- AI Automation Agency (/services/ai-automation-agency): Workflow automation, CRM sync, RFQ/document extraction, TypeScript pipelines.
- Web Development Agency (/services/web-development-agency): Custom Next.js 15, React, Tailwind CSS, Core Web Vitals, technical SEO.
- AI Chatbots & Voice Agents (/services/ai-chatbots-voice-agents): 24/7 inbound call booking, RAG web chatbots, warm human transfer.
- SaaS & MVP Development (/services/saas-mvp-development): Full-stack Next.js web apps, multi-tenant dashboards, internal AI tools.
- E-Commerce Development (/services/ecommerce-development): Headless Shopify + Next.js storefronts, COD verification, B2B wholesale portals.

Delivery & Contact:
- Timezone: PKT (UTC+5), live overlap with UAE, UK & Europe plus scheduled US/Australia windows.
- Business WhatsApp: +92 339 7444694 (0339-7444694).
- Typical delivery: 2–4 weeks for focused conversion websites; 4–8 weeks for B2B portals, headless commerce, or SaaS MVPs.`;

export function getDefaultAdminSettings(): AdminStoredSettings {
  return {
    updatedAt: new Date(0).toISOString(),
    popup: {
      enabled: false,
      variant: "obsidian_modal",
      badge: "Pakistan & Global · Select Q4 Slots",
      headline: "Launch Your Custom Website & AI Workflow in Weeks.",
      description:
        "Partner with Quantalyt for Next.js web engineering, 24/7 AI voice & chat agents, or B2B export automation with full source ownership.",
      primaryCtaLabel: "Scope Your Project",
      primaryCtaHref: "/contact",
      showWhatsappButton: true,
      delayMs: 1200,
      frequency: "once_per_session",
      targetPages: "home_only",
    },
    chatbot: {
      enabled: false,
      botName: "Quantalyt AI Concierge",
      welcomeMessage:
        "Hi! Ask me about custom Next.js websites, AI voice agents, RAG chatbots, timelines, or Pakistan & global delivery.",
      placeholderText: "Ask about AI automation, web builds, or pricing scope...",
      provider: "openai",
      model: "gpt-4o-mini",
      customBaseUrl: "",
      systemPrompt: DEFAULT_SYSTEM_PROMPT,
      knowledgeBase: DEFAULT_KNOWLEDGE_BASE,
      temperature: 0.3,
      maxOutputTokens: 350,
      maxPromptChars: 600,
      rateLimitPer10Min: 15,
      showLeadShortcut: true,
      allowLocalFallback: true,
    },
    features: {
      showFloatingWhatsapp: true,
      maintenanceBannerEnabled: false,
      maintenanceBannerText:
        "Currently accepting select custom web and AI automation builds for this month.",
    },
  };
}
