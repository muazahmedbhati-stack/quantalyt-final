import type { FaqItem } from "@/lib/schema";

export type ServiceHubSlug =
  | "ai-automation-agency"
  | "web-development-agency"
  | "ai-chatbots-voice-agents"
  | "saas-mvp-development"
  | "ecommerce-development";

export interface ComparisonRow {
  dimension: string;
  quantalyt: string;
  generic: string;
}

export interface ServiceHub {
  slug: ServiceHubSlug;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  answerSummary: string;
  serviceType: string;
  targetKeywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  capabilities: {
    title: string;
    detail: string;
  }[];
  processStages: {
    step: string;
    title: string;
    detail: string;
  }[];
  comparisonTitle: string;
  comparisonRows: ComparisonRow[];
  techStack: string[];
  relatedCities: { slug: string; anchorText: string }[];
  relatedServices: { slug: ServiceHubSlug; anchorText: string }[];
  faqs: FaqItem[];
  ctaServiceParam: string;
}

export const serviceHubs: ServiceHub[] = [
  {
    slug: "ai-automation-agency",
    navLabel: "AI Automation Agency",
    metaTitle: "AI Automation Agency for Business Workflows | Quantalyt",
    metaDescription:
      "Partner with Quantalyt, a custom AI automation agency serving Pakistan and global teams with workflow orchestration, CRM pipelines, and bespoke AI.",
    eyebrow: "AI Automation Agency · Pakistan & Global",
    h1: "AI Automation Agency Engineering Reliable Business Systems.",
    lead: "Replace fragile manual intake, disconnected spreadsheets, and brittle prompt wrappers with deterministic AI workflows built for production operations.",
    answerSummary:
      "Quantalyt is a specialized AI automation agency serving companies in Pakistan (Lahore, Karachi, Islamabad, Sialkot, Gujrat) and international teams across the US, UK, UAE, Europe, and Australia. We engineer LLM workflows, CRM enrichment pipelines, document validation engines, and internal AI tools with strict schema guardrails.",
    serviceType: "AI Automation & Workflow Engineering",
    targetKeywords: [
      "AI agency",
      "AI automation agency",
      "business AI solutions",
      "LLM workflow engineering",
    ],
    sections: [
      {
        heading: "Why Production AI Automation Requires Real Software Engineering",
        paragraphs: [
          "Most organizations that experiment with generative AI discover a sharp gap between a chat demo and dependable day-to-day execution. Unstructured prompts fail silently when invoice formats vary, duplicate leads slip into HubSpot or Salesforce without deduplication, and customer-facing workflows stall whenever third-party APIs return partial payloads. Quantalyt approaches AI automation as core software engineering rather than fragile no-code stitching.",
          "Every pipeline we architect uses typed TypeScript interfaces, deterministic JSON schema validation, idempotent retry queues, and explicit human-in-the-loop approval checkpoints. Whether your operations team is managing high-volume B2B export inquiries in Sialkot and Faisalabad or scaling SaaS onboarding in London, Dubai, or Austin, our automation layers sit cleanly inside your existing CRM, ERP, email, and calendar stack.",
        ],
      },
      {
        heading: "End-to-End Workflows That Eliminate Operational Bottlenecks",
        paragraphs: [
          "Quantalyt maps high-friction workflows across sales intake, customer triage, document processing, and internal reporting. In inbound revenue operations, we consolidate form submissions, WhatsApp messages, email threads, and chat transcripts into normalized prospect records—enriching verified company metadata, scoring ideal customer profile (ICP) alignment, and routing Tier A opportunities directly to account owners.",
          "For back-office and operational teams, we build structured document extraction and quoting systems that turn unstructured RFQs, discovery transcripts, supplier PDFs, and purchase orders into clean database rows with confidence flags. Ambiguous records are surfaced in a lightweight internal review queue rather than corrupting downstream accounting or fulfillment systems.",
        ],
      },
      {
        heading: "Dual Delivery Across Pakistan Commercial Hubs and Global Markets",
        paragraphs: [
          "From our engineering base in Pakistan, Quantalyt works closely with domestic market leaders in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Sialkot, Gujrat, Multan, and Peshawar while delivering full-stack automation programs for clients across the United States, United Kingdom, United Arab Emirates, Europe, and Australia. Operating in PKT (UTC+5) provides seamless real-time overlap with Gulf and European teams as well as structured morning-and-afternoon handoffs with North American founders.",
        ],
      },
    ],
    capabilities: [
      {
        title: "Multi-Signal Lead Capture & ICP Scoring",
        detail: "Unify forms, email, and chat inquiries with automated deduplication, firmographic enrichment, and transparent scoring rules.",
      },
      {
        title: "Document & RFQ Extraction Pipelines",
        detail: "Parse complex PDFs, purchase orders, and client briefs into validated JSON schemas with audit trails.",
      },
      {
        title: "CRM & ERP Bi-Directional Sync",
        detail: "Keep HubSpot, Salesforce, Pipedrive, Airtable, and custom PostgreSQL backends synchronized without manual CSV exports.",
      },
      {
        title: "Multi-Model LLM Orchestration",
        detail: "Route classification, extraction, and synthesis across right-sized models with latency, fallback, and cost controls.",
      },
      {
        title: "Human-in-the-Loop Approval Queues",
        detail: "Ensure senior staff verify sensitive outbound messages, pricing quotes, or compliance actions before execution.",
      },
      {
        title: "Observability & Failure Alerting",
        detail: "Monitor webhook health, token spend, and schema validation exceptions with structured alerts to Slack or email.",
      },
    ],
    processStages: [
      {
        step: "01",
        title: "Workflow Bottleneck Audit",
        detail: "Map manual handoffs, data schemas, failure modes, and measurable ROI targets across your current tools.",
      },
      {
        step: "02",
        title: "Deterministic Architecture Design",
        detail: "Define typed API contracts, LLM guardrail boundaries, fallback rules, and security permissions before coding.",
      },
      {
        step: "03",
        title: "Production Engineering & QA",
        detail: "Build Next.js interfaces, background workers, and integration connectors tested against edge-case payloads.",
      },
      {
        step: "04",
        title: "Deployment & Source Ownership",
        detail: "Ship into your cloud or repository with documentation, monitoring hooks, and zero proprietary lock-in.",
      },
    ],
    comparisonTitle: "Quantalyt AI Engineering vs. Generic Automation Agencies",
    comparisonRows: [
      {
        dimension: "Architecture Pattern",
        quantalyt: "Typed TypeScript APIs, validated schemas, and modular code",
        generic: "Brittle visual zaps that break on malformed inputs",
      },
      {
        dimension: "Error & Edge-Case Handling",
        quantalyt: "Deterministic retries, dead-letter logs, and human review gates",
        generic: "Silent task failures discovered days later by customers",
      },
      {
        dimension: "Code & IP Ownership",
        quantalyt: "Full repository and infrastructure ownership transferred to you",
        generic: "Locked inside agency-hosted no-code accounts",
      },
      {
        dimension: "Hallucination & Data Guardrails",
        quantalyt: "Strict source grounding, refusal rules, and schema validation",
        generic: "Unconstrained chat prompts prone to off-policy claims",
      },
      {
        dimension: "Commercial Coverage",
        quantalyt: "On-ground Pakistan insight plus US, UK, UAE, EU & AU standards",
        generic: "Generic one-size-fits-all templates lacking local context",
      },
    ],
    techStack: [
      "TypeScript",
      "Next.js App Router",
      "Node.js Workers",
      "Structured JSON Outputs",
      "REST & Webhooks",
      "PostgreSQL",
      "HubSpot / CRM APIs",
      "RAG Pipelines",
    ],
    relatedCities: [
      { slug: "lahore", anchorText: "AI automation agency services in Lahore" },
      { slug: "karachi", anchorText: "Enterprise AI automation in Karachi" },
      { slug: "sialkot", anchorText: "B2B export lead automation in Sialkot" },
      { slug: "pakistan", anchorText: "Explore all Pakistan AI service hubs" },
    ],
    relatedServices: [
      {
        slug: "ai-chatbots-voice-agents",
        anchorText: "Explore our AI chatbots and voice agent development",
      },
      {
        slug: "web-development-agency",
        anchorText: "See our custom Next.js web development agency services",
      },
    ],
    faqs: [
      {
        question: "What makes Quantalyt one of the top AI automation agencies in Pakistan?",
        answer:
          "Quantalyt pairs software engineering discipline with practical business automation. Instead of relying on fragile no-code prompt wrappers, we build typed TypeScript pipelines, schema-validated LLM workflows, and custom Next.js control panels with full source-code ownership for clients across Pakistan and worldwide.",
      },
      {
        question: "Which business workflows deliver the fastest return from AI automation?",
        answer:
          "Inbound lead qualification and CRM routing, 24/7 customer inquiry resolution via voice or grounded chat, automated RFQ and proposal drafting, and structured document extraction typically deliver immediate time savings and faster response times within the first few weeks of deployment.",
      },
      {
        question: "Does Quantalyt work with international clients outside Pakistan?",
        answer:
          "Yes. Quantalyt serves clients across the United States, United Kingdom, United Arab Emirates, Europe, and Australia in addition to enterprises and growth-stage businesses across Pakistan.",
      },
      {
        question: "Do we own the source code and automation workflows after launch?",
        answer:
          "Yes. Every custom workflow, API integration, and web interface built by Quantalyt is delivered with clean documentation and full repository ownership so your internal team is never locked into proprietary agency tooling.",
      },
    ],
    ctaServiceParam: "lead-generation",
  },
  {
    slug: "web-development-agency",
    navLabel: "Web Development Agency",
    metaTitle: "Custom Web Development Agency & Next.js Studio | Quantalyt",
    metaDescription:
      "Quantalyt is a Next.js and React web development agency building fast, conversion-focused websites and custom portals for Pakistan and global brands.",
    eyebrow: "Web Development Agency · Next.js & React",
    h1: "Custom Web Development Agency Built for Speed, SEO & Conversion.",
    lead: "We engineer high-performance Next.js and TypeScript websites, conversion-focused brand flagships, and custom client portals that outrank and outperform template builds.",
    answerSummary:
      "Quantalyt is a custom web development agency serving businesses in Pakistan and global markets (US, UK, UAE, Europe, Australia). Using Next.js, React, TypeScript, and Tailwind CSS, we build server-rendered websites engineered for Core Web Vitals, technical SEO, accessibility, and seamless AI integration.",
    serviceType: "Custom Web Development & UI/UX Engineering",
    targetKeywords: [
      "web agency",
      "web development agency",
      "custom web development",
      "Next.js web developers",
    ],
    sections: [
      {
        heading: "Beyond WordPress Templates: High-Velocity Web Engineering",
        paragraphs: [
          "Bloated page builders and generic themes slow down mobile load times, leak conversion intent, and struggle to pass Google's Core Web Vitals thresholds—especially on real-world 4G connections across Pakistan and emerging mobile networks. Quantalyt replaces sluggish templates with bespoke Next.js and React engineering built from a clean component architecture.",
          "Every site we ship uses Static Site Generation (SSG) or Server-Side Rendering (SSR) so search engines, AI answer engines, and visitors receive complete semantic HTML on the very first byte. Combined with automatic AVIF/WebP image sizing, zero layout shift (CLS), and clean Tailwind CSS styling, our web builds deliver crisp visual authority and measurable search performance.",
        ],
      },
      {
        heading: "Conversion-Focused UI/UX Design & Technical SEO Built In",
        paragraphs: [
          "Beautiful interfaces only create business value when visitors understand your offer in seconds and take clear next steps. Our UI/UX engineering structures clear information hierarchy, interactive product demonstrations, accessible WCAG AA contrast, and frictionless inquiry flows tailored to your buyers.",
          "Because technical SEO cannot be bolted on cleanly at the end of a build, we bake clean URL architecture, canonical tags, XML sitemaps, structured JSON-LD entity schemas, and fast mobile navigation directly into the application foundation from day one.",
        ],
      },
      {
        heading: "Built for Export Portals, SaaS Brands, and Enterprise Teams",
        paragraphs: [
          "Across Pakistan—from D2C e-commerce and agency flagships in Lahore and Karachi to B2B manufacturing and surgical/textile export portals in Sialkot, Faisalabad, and Gujrat—and across international markets in the US, UK, and UAE, companies choose Quantalyt when they need a credible digital flagship that integrates directly with CRM pipelines, booking calendars, and AI assistants.",
        ],
      },
    ],
    capabilities: [
      {
        title: "Next.js App Router & React 19 Engineering",
        detail: "Hybrid SSG/SSR architectures delivering instant page transitions, clean server components, and zero bloated client JS.",
      },
      {
        title: "Core Web Vitals Optimization (95+ Mobile)",
        detail: "Optimized LCP, near-zero CLS via explicit dimensions, preloaded local fonts, and lightweight GPU-composited motion.",
      },
      {
        title: "Technical SEO & Structured Data Architecture",
        detail: "Canonical hygiene, programmatic location/service hubs, dynamic sitemaps, and connected JSON-LD entity graphs.",
      },
      {
        title: "B2B Export & Enterprise Web Portals",
        detail: "Searchable product catalogs, RFQ workflows, role-gated client dashboards, and multi-region documentation hubs.",
      },
      {
        title: "Embedded AI Search, Chat & Intake",
        detail: "Native integration of grounded AI chatbots, smart lead capture forms, and automated CRM dispatch hooks.",
      },
      {
        title: "WCAG AA Accessibility & Responsive UX",
        detail: "Semantic HTML5 landmarks, keyboard focus states, 48px+ touch targets, and clean cross-device layouts.",
      },
    ],
    processStages: [
      {
        step: "01",
        title: "Positioning & Information Architecture",
        detail: "Structure commercial pages, buyer journeys, internal linking hubs, and target search intent before visual layout.",
      },
      {
        step: "02",
        title: "Component System & Interactive Prototypes",
        detail: "Design bespoke typography, surface hierarchy, and interactive demos aligned with your brand identity.",
      },
      {
        step: "03",
        title: "Full-Stack Next.js Implementation",
        detail: "Build accessible React components, contact/CRM API routes, schema markup, and responsive motion.",
      },
      {
        step: "04",
        title: "Lighthouse, Schema & Launch QA",
        detail: "Verify production builds, Rich Results JSON-LD validity, mobile Core Web Vitals, and sitemap indexing.",
      },
    ],
    comparisonTitle: "Quantalyt Custom Web Engineering vs. Template Agencies",
    comparisonRows: [
      {
        dimension: "Technology Stack",
        quantalyt: "Custom Next.js, React, TypeScript & Tailwind CSS",
        generic: "Heavy drag-and-drop WordPress themes & plugin bloat",
      },
      {
        dimension: "Core Web Vitals & Mobile Speed",
        quantalyt: "HTML-first SSG/SSR built for 95+ Lighthouse scores",
        generic: "Slow JS/CSS bundles causing layout shifts and high bounce rates",
      },
      {
        dimension: "Technical SEO & AI Readability",
        quantalyt: "Semantic DOM, JSON-LD @graph, llms.txt & clean canonicals",
        generic: "Duplicate meta tags and generic SEO plugin defaults",
      },
      {
        dimension: "Security & Maintenance",
        quantalyt: "Minimal attack surface, typed APIs, zero vulnerable CMS plugins",
        generic: "Frequent plugin security patches and theme update breakage",
      },
      {
        dimension: "AI & CRM Readiness",
        quantalyt: "Native webhook, chatbot, voice, and database integration",
        generic: "Disconnected third-party embeds that clash visually",
      },
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vercel / Cloud Hosting",
      "JSON-LD Schema",
      "AVIF / WebP Media",
      "REST / GraphQL APIs",
    ],
    relatedCities: [
      { slug: "karachi", anchorText: "Custom web development agency in Karachi" },
      { slug: "islamabad", anchorText: "Web developers in Islamabad for enterprise & SaaS" },
      { slug: "gujrat", anchorText: "Industrial & B2B web development in Gujrat" },
      { slug: "lahore", anchorText: "Next.js web development agency in Lahore" },
    ],
    relatedServices: [
      {
        slug: "saas-mvp-development",
        anchorText: "Explore SaaS MVP and custom web app development",
      },
      {
        slug: "ai-automation-agency",
        anchorText: "Pair your website with custom AI workflow automation",
      },
    ],
    faqs: [
      {
        question: "Why does Quantalyt build custom websites with Next.js instead of WordPress templates?",
        answer:
          "Next.js delivers dramatically faster page loads, cleaner HTML for search engines and AI crawlers, zero vulnerable third-party CMS plugin bloat, and the flexibility to embed interactive AI tools, custom APIs, and CRM workflows seamlessly.",
      },
      {
        question: "How long does it take Quantalyt to design and launch a custom website?",
        answer:
          "Focused marketing flagships and service sites typically launch in 2 to 4 weeks, while multi-hub B2B portals, export catalogs, or custom web applications with backend integrations run 4 to 8 weeks depending on scope.",
      },
      {
        question: "Do your custom web development projects include technical SEO and structured data?",
        answer:
          "Yes. Every website engineered by Quantalyt includes semantic heading structure, unique page metadata, canonical links, dynamic XML sitemaps, robots governance, and valid JSON-LD structured data out of the box.",
      },
      {
        question: "Can you redesign an existing slow website without losing current Google rankings?",
        answer:
          "Yes. We map existing high-performing URLs, implement clean 301 permanent redirects for any restructured routes, preserve or improve metadata, and upgrade site speed to protect and grow existing search equity.",
      },
    ],
    ctaServiceParam: "custom-ai-tools",
  },
  {
    slug: "ai-chatbots-voice-agents",
    navLabel: "AI Chatbots & Voice Agents",
    metaTitle: "AI Chatbot & Voice Agent Development Agency | Quantalyt",
    metaDescription:
      "Deploy grounded AI chatbots and low-latency voice agents that answer customer calls, cite approved docs, and book meetings across Pakistan and globally.",
    eyebrow: "Conversational AI · Voice & Chat",
    h1: "AI Chatbots & Voice Agents That Qualify, Book & Resolve 24/7.",
    lead: "Turn missed calls and unanswered buyer questions into booked appointments and structured CRM records with source-cited chatbots and responsive AI voice systems.",
    answerSummary:
      "Quantalyt builds knowledge-grounded AI chatbots and inbound/outbound AI voice agents for healthcare, real estate, home services, B2B exporters, and SaaS companies across Pakistan and global markets. Every assistant enforces strict documentation grounding, real-time calendar booking, CRM sync, and warm human transfer rules.",
    serviceType: "AI Chatbots & AI Voice Agent Development",
    targetKeywords: [
      "AI chatbot agency",
      "AI voice agent developers",
      "conversational AI Pakistan",
      "inbound voice AI booking",
    ],
    sections: [
      {
        heading: "Inbound & Outbound AI Voice Agents Without Hold Queues",
        paragraphs: [
          "High-intent phone inquiries rarely leave voicemails—when calls go unanswered after business hours or during peak operational windows, buyers dial the next provider. Quantalyt engineers low-latency inbound and outbound AI voice agents that answer on the first ring, verify service coverage or eligibility, check real-time calendar availability, and confirm bookings directly in your scheduling system.",
          "Critically, our voice architectures are designed with deterministic business boundaries. Urgent or high-value exceptions trigger warm transfers with full caller context to your on-duty staff, while every completed call pushes a structured summary, intent classification, and recording reference into your CRM.",
        ],
      },
      {
        heading: "Knowledge-Grounded Website & WhatsApp Chatbots Buyers Actually Trust",
        paragraphs: [
          "Generic chatbots frustrate technical and commercial buyers when they invent pricing, contradict policy documents, or loop endlessly before letting someone book a call. Quantalyt builds retrieval-augmented (RAG) web and messaging assistants strictly grounded in your verified documentation, product specs, and pricing rules.",
          "Whenever a buyer asks about compliance, delivery timelines, or integrations, our assistant answers concisely with clear reference grounding, qualifies stack and urgency without intrusive interrogation, and hands off seamlessly to live calendar scheduling or your sales pipeline.",
        ],
      },
      {
        heading: "Engineered for Bilingual Context & Multi-Timezone Operations",
        paragraphs: [
          "For businesses operating in Rawalpindi, Islamabad, Lahore, and Karachi alongside international offices in the UK, UAE, and North America, conversational systems must handle regional accents, clear escalation protocols, and timezone-aware calendar booking cleanly. We tailor voice prompts, refusal guardrails, and CRM webhooks around your exact operational rules.",
        ],
      },
    ],
    capabilities: [
      {
        title: "24/7 Inbound Call Triage & Booking",
        detail: "Verify caller location, urgency, and service category while reserving real calendar slots in seconds.",
      },
      {
        title: "Warm Human Transfer & Fallback Logic",
        detail: "Escalate emergency calls, VIP accounts, or uncertain queries to live team members with structured context.",
      },
      {
        title: "Source-Cited RAG Chatbots",
        detail: "Index approved help docs, service catalogs, and policy files with strict refusal boundaries against hallucinations.",
      },
      {
        title: "Outbound Confirmation & Follow-Up",
        detail: "Automate appointment reminders, post-inquiry qualification calls, and no-show rescheduling.",
      },
      {
        title: "CRM & Ticketing Synchronization",
        detail: "Log transcripts, qualified tags, and next actions straight into HubSpot, Zendesk, or custom internal boards.",
      },
      {
        title: "Custom Branded Chat UI",
        detail: "Integrate crisp, accessible chat experiences directly into your Next.js or React site without clunky overlays.",
      },
    ],
    processStages: [
      {
        step: "01",
        title: "Call & Conversation Flow Mapping",
        detail: "Document qualifying questions, approved knowledge sources, forbidden claims, and escalation triggers.",
      },
      {
        step: "02",
        title: "Grounding & Guardrail Engineering",
        detail: "Build vector retrieval indexing, structured slot extraction schemas, and deterministic refusal tests.",
      },
      {
        step: "03",
        title: "Telephony, Calendar & CRM Wiring",
        detail: "Connect SIP/telephony providers, booking APIs, and CRM webhooks with end-to-end latency tuning.",
      },
      {
        step: "04",
        title: "Simulated Edge-Case QA & Launch",
        detail: "Stress-test interruptions, noisy audio, off-topic prompts, and transfer fallbacks before live rollout.",
      },
    ],
    comparisonTitle: "Quantalyt Conversational AI vs. Off-the-Shelf Chat Widgets",
    comparisonRows: [
      {
        dimension: "Knowledge Accuracy",
        quantalyt: "Strictly grounded in indexed docs with explicit refusal rules",
        generic: "Unchecked LLM answers prone to confident hallucinations",
      },
      {
        dimension: "Scheduling & Action Execution",
        quantalyt: "Live calendar slot booking, CRM deal creation, and warm handoff",
        generic: "Static lead-capture forms disguised as chat bubbles",
      },
      {
        dimension: "Voice Latency & Turn Handling",
        quantalyt: "Tuned speech turn detection with clear escalation routing",
        generic: "Robotic pauses or no telephony support at all",
      },
      {
        dimension: "UI Integration & Speed",
        quantalyt: "Native lightweight widget engineered for Core Web Vitals",
        generic: "Heavy external iframes slowing down mobile page load",
      },
      {
        dimension: "Observability",
        quantalyt: "Structured call/chat outcome logs synced directly to your stack",
        generic: "Isolated dashboard disconnected from sales operations",
      },
    ],
    techStack: [
      "SIP & Telephony APIs",
      "Real-Time Voice Pipelines",
      "Vector Retrieval (RAG)",
      "Structured Slot Schemas",
      "Calendar APIs",
      "Next.js Chat UI",
      "HubSpot / Zendesk Sync",
      "Webhook Orchestration",
    ],
    relatedCities: [
      { slug: "rawalpindi", anchorText: "24/7 AI voice booking and clinic chatbots in Rawalpindi" },
      { slug: "lahore", anchorText: "E-commerce and SaaS AI chatbots in Lahore" },
      { slug: "karachi", anchorText: "High-volume AI support triage in Karachi" },
      { slug: "multan", anchorText: "Automated WhatsApp & web inquiry bots in Multan" },
    ],
    relatedServices: [
      {
        slug: "ai-automation-agency",
        anchorText: "Connect conversational AI with backend workflow automation",
      },
      {
        slug: "web-development-agency",
        anchorText: "Upgrade your website foundation with Next.js engineering",
      },
    ],
    faqs: [
      {
        question: "How do Quantalyt AI chatbots prevent hallucinating false prices or policies?",
        answer:
          "We enforce retrieval-augmented generation (RAG) anchored strictly to your approved documentation and structured pricing tables, paired with deterministic refusal rules whenever a question falls outside verified context.",
      },
      {
        question: "Can an AI voice agent transfer callers to a human representative when needed?",
        answer:
          "Yes. Every Quantalyt voice system includes configurable warm-transfer rules for emergencies, complex negotiations, or explicit caller requests to speak with a team member, passing along the call summary automatically.",
      },
      {
        question: "Do your chatbots and voice agents integrate with HubSpot, Google Calendar, and custom CRMs?",
        answer:
          "Yes. We build direct API and webhook connectors for Google Calendar, Calendly, HubSpot, Salesforce, Zendesk, and custom PostgreSQL or REST endpoints.",
      },
      {
        question: "Can Quantalyt deploy conversational AI for businesses in Pakistan as well as UK or US teams?",
        answer:
          "Yes. We engineer voice and chat systems tailored for domestic businesses across Pakistan—including English and Urdu inquiry contexts—as well as US, UK, UAE, European, and Australian companies.",
      },
    ],
    ctaServiceParam: "ai-voice-agents",
  },
  {
    slug: "saas-mvp-development",
    navLabel: "SaaS & MVP Development",
    metaTitle: "SaaS MVP & Custom Web App Development Agency | Quantalyt",
    metaDescription:
      "Launch production Next.js SaaS products and AI-enabled web applications with TypeScript guardrails, clean UX, and scalable APIs built by Quantalyt.",
    eyebrow: "SaaS & Custom AI Software",
    h1: "SaaS MVP & Custom Web App Development Built to Scale.",
    lead: "Go from technical concept to a production-ready Next.js web application or internal AI product with clean architecture, typed APIs, and full source ownership.",
    answerSummary:
      "Quantalyt is a SaaS MVP and custom web application development agency serving founders and enterprise product teams across Pakistan and global markets. We build full-stack Next.js, TypeScript, and AI-enabled software featuring authentication, structured LLM engines, billing hooks, and scalable databases.",
    serviceType: "SaaS MVP & Custom Web Application Development",
    targetKeywords: [
      "SaaS development agency",
      "web app developers",
      "Next.js SaaS MVP",
      "custom AI software studio",
    ],
    sections: [
      {
        heading: "Ship a Real Software Product Instead of Disposable Prototypes",
        paragraphs: [
          "Founders and product leaders often lose months rewriting fragile MVPs built on hasty scripts or mismatched templates. Quantalyt engineers first-version SaaS products and custom internal software with clean modular architecture from day one—using Next.js App Router, strict TypeScript, relational databases, and role-gated access control.",
          "Our goal is focused velocity: shipping the core workflows that prove customer demand and deliver immediate operational utility while avoiding over-engineered microservice complexity that slows early iteration.",
        ],
      },
      {
        heading: "Native AI Features Built With Engineering Discipline",
        paragraphs: [
          "Whether your product requires automated proposal synthesis, multi-document analysis, scoring rubrics, or embedded workspace copilots, Quantalyt integrates AI as a dependable software layer rather than an unpredictable novelty. We enforce structured JSON outputs, streaming UX feedback, token usage visibility, and clean human-review interfaces.",
          "Our public Quantalyt AI Lab demonstrates this exact product craft—interactive, browser-ready scoping and diagnostic tools built with crisp UX and zero bloat.",
        ],
      },
      {
        heading: "Dedicated Engineering Partner for Local Founders & Global Startups",
        paragraphs: [
          "From startup founders in Islamabad, Lahore, and Karachi building regional or global SaaS platforms to funded product teams in London, San Francisco, Dubai, and Sydney, Quantalyt serves as a high-craft technical partner—delivering transparent Git history, testable components, and clean documentation ready for your next stage of growth.",
        ],
      },
    ],
    capabilities: [
      {
        title: "Full-Stack Next.js & TypeScript Architecture",
        detail: "Unified frontend and API engineering with server actions, route handlers, and strict end-to-end typing.",
      },
      {
        title: "Multi-Tenant Auth & Role Permissions",
        detail: "Secure workspace isolation, team invites, and role-gated access controls for B2B SaaS and internal tools.",
      },
      {
        title: "Structured AI & Copilot Engines",
        detail: "Embed document synthesis, rubric scoring, and workflow generation with schema validation and review gates.",
      },
      {
        title: "Database Design & External Integrations",
        detail: "Clean PostgreSQL data modeling alongside Stripe billing, webhook processors, and third-party SaaS APIs.",
      },
      {
        title: "Interactive Studio-Grade UI Systems",
        detail: "Responsive dashboards, filters, exports, and accessible keyboard-navigable workflows built in Tailwind CSS.",
      },
      {
        title: "Clean Handover & Team Onboarding",
        detail: "Well-commented codebase, environment schemas, and architectural documentation so future hires move fast.",
      },
    ],
    processStages: [
      {
        step: "01",
        title: "MVP Scope & Data Model Definition",
        detail: "Prioritize essential user journeys, core database entities, and AI feature boundaries for fast launch.",
      },
      {
        step: "02",
        title: "UI Architecture & Interactive Flows",
        detail: "Craft clean workspace layouts, form validation, empty states, and dashboard hierarchy.",
      },
      {
        step: "03",
        title: "Iterative Sprint Engineering",
        detail: "Deliver working builds in weekly milestones with typed APIs, auth, and AI orchestration wired cleanly.",
      },
      {
        step: "04",
        title: "Production Hardening & Launch",
        detail: "Validate security checks, TypeScript/ESLint gates, performance metrics, and deployment readiness.",
      },
    ],
    comparisonTitle: "Quantalyt SaaS Engineering vs. Outsourced Body-Shop Agencies",
    comparisonRows: [
      {
        dimension: "Product Thinking",
        quantalyt: "Scope discipline focused on real user adoption & clean UX",
        generic: "Bloated feature checklists that miss core usability",
      },
      {
        dimension: "Code Quality",
        quantalyt: "Strict TypeScript, modular components, and zero duplicated logic",
        generic: "Patchwork code difficult for internal engineers to maintain",
      },
      {
        dimension: "AI Feature Reliability",
        quantalyt: "Typed schemas, fallback models, and human-approval controls",
        generic: "Raw unvalidated API calls exposed directly to users",
      },
      {
        dimension: "Communication Cadence",
        quantalyt: "Direct engineering collaboration aligned across PKT, UK, UAE & US",
        generic: "Opaque layers of non-technical account managers",
      },
      {
        dimension: "Post-Launch Scalability",
        quantalyt: "Clean foundation ready for internal hiring or Series A growth",
        generic: "Requires a costly ground-up rewrite after early traction",
      },
    ],
    techStack: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "PostgreSQL / Prisma",
      "Tailwind CSS",
      "Structured LLM APIs",
      "Auth & RBAC",
      "Stripe / Webhooks",
    ],
    relatedCities: [
      { slug: "islamabad", anchorText: "SaaS MVP development in Islamabad" },
      { slug: "lahore", anchorText: "Full-stack Next.js and SaaS developers in Lahore" },
      { slug: "karachi", anchorText: "Fintech and enterprise web app engineering in Karachi" },
      { slug: "peshawar", anchorText: "Startup web application engineering in Peshawar" },
    ],
    relatedServices: [
      {
        slug: "web-development-agency",
        anchorText: "Pair your SaaS product with a high-converting marketing website",
      },
      {
        slug: "ai-automation-agency",
        anchorText: "Automate internal operations around your custom platform",
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a production SaaS MVP with Quantalyt?",
        answer:
          "Most focused B2B SaaS MVPs and custom internal web applications ship in 4 to 8 weeks, depending on third-party integrations, auth complexity, and custom AI pipeline requirements.",
      },
      {
        question: "What technology stack does Quantalyt use for SaaS and web applications?",
        answer:
          "We standardize on Next.js, React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL, paired with structured LLM APIs and validated webhook connectors for fast iteration and long-term maintainability.",
      },
      {
        question: "Can Quantalyt build internal AI tools rather than customer-facing SaaS products?",
        answer:
          "Yes. Many clients engage Quantalyt specifically for private internal web applications—such as automated scoping workspaces, quoting engines, and compliance document extractors—with role-gated access.",
      },
      {
        question: "How do international founders collaborate with Quantalyt across timezones?",
        answer:
          "Operating from Pakistan (PKT, UTC+5), our engineering team maintains overlapping live hours with the UK, Europe, and the UAE, alongside morning and evening sync windows for US and Australian founders.",
      },
    ],
    ctaServiceParam: "custom-ai-tools",
  },
  {
    slug: "ecommerce-development",
    navLabel: "E-Commerce Development",
    metaTitle: "Custom E-Commerce & Headless Shopify Agency | Quantalyt",
    metaDescription:
      "Quantalyt engineers custom Next.js storefronts, headless Shopify architectures, and AI shopping assistants for brands in Pakistan and global markets.",
    eyebrow: "E-Commerce Engineering · Custom & Headless",
    h1: "Custom E-Commerce & Headless Storefront Development.",
    lead: "Sub-second Next.js storefronts, headless Shopify builds, B2B wholesale portals, and AI shopping assistants built for higher mobile conversion and lower ad waste.",
    answerSummary:
      "Quantalyt is a custom e-commerce development agency serving D2C brands and B2B wholesalers across Pakistan (Lahore, Karachi, Sialkot, Faisalabad, Gujrat) and global markets (US, UK, UAE, Europe, Australia). We engineer headless Next.js + Shopify storefronts, local & international payment integrations, and catalog-grounded AI shopping assistants.",
    serviceType: "Custom E-Commerce & Headless Storefront Engineering",
    targetKeywords: [
      "ecommerce development agency",
      "headless Shopify Next.js",
      "custom online store Pakistan",
      "B2B wholesale ecommerce portal",
    ],
    sections: [
      {
        heading: "Why High-Growth Brands Outgrow Heavy Storefront Templates",
        paragraphs: [
          "Standard Liquid themes and app-bloated WooCommerce or Shopify stores leak conversion revenue every day. Stacking third-party popups, review widgets, and unoptimized product photography slows Time to Interactive across Pakistani 4G mobile networks and inflates customer acquisition costs on Meta and Google Ads.",
          "Quantalyt builds custom Next.js and headless Shopify or commerce storefronts engineered for sub-second page transitions, instant collection filtering, and near-zero cumulative layout shift (CLS). Visitors browse variants, verify sizing or technical specs, and reach checkout cleanly without waiting on heavy client-side scripts.",
        ],
      },
      {
        heading: "AI Shopping Assistants, Automated COD Verification & B2B Wholesale Portals",
        paragraphs: [
          "Beyond fast storefronts, modern commerce requires intelligent intake and fulfillment automation. For D2C apparel, cosmetics, and electronics brands in Lahore and Karachi, we integrate grounded AI shopping assistants that answer sizing, fabric, shipping, and return-policy questions directly from live inventory feeds—paired with automated Cash-on-Delivery (COD) confirmation voice or messaging workflows that reduce return-to-origin (RTO) losses.",
          "For B2B exporters and industrial manufacturers in Sialkot, Faisalabad, and Gujrat, we engineer gated wholesale portals featuring tiered MOQ pricing, multi-currency invoicing, bulk CSV/SKU ordering, and automated ERP or warehouse webhook synchronization.",
        ],
      },
      {
        heading: "Global Payment Gateways, Multi-Currency Checkout & Local Readiness",
        paragraphs: [
          "Whether your brand accepts international Visa/Mastercard and Apple Pay via Stripe and Shopify Markets for UK, US, and UAE shoppers or processes local Pakistani bank cards, Raast, JazzCash, Easypaisa, and COD dispatch verification, Quantalyt wires clean checkout and fulfillment webhooks with strict payload validation.",
        ],
      },
    ],
    capabilities: [
      {
        title: "Headless Next.js + Shopify Storefront API",
        detail: "Pair Shopify's reliable inventory and checkout backend with an ultra-fast custom Next.js frontend.",
      },
      {
        title: "B2B Wholesale & Distributor Portals",
        detail: "Role-gated wholesale pricing tiers, MOQ validation, sample ordering, and instant reorder workflows.",
      },
      {
        title: "Catalog-Grounded AI Shopping Copilots",
        detail: "Guide buyers to the right SKU, size, or compatibility spec using verified product data rather than generic chat.",
      },
      {
        title: "COD Confirmation & Order Triage Automation",
        detail: "Automate order confirmation checks and address verification to cut fake COD cancellations and RTO costs.",
      },
      {
        title: "AVIF/WebP Media & Core Web Vitals Tuning",
        detail: "Serve crisp lookbooks and multi-angle product galleries with strict aspect ratios and instant mobile speed.",
      },
      {
        title: "Courier, ERP & CRM Sync",
        detail: "Connect order events cleanly to TCS, Trax, Leopards, DHL, warehouse APIs, and retention CRM pipelines.",
      },
    ],
    processStages: [
      {
        step: "01",
        title: "Catalog, Funnel & Bottleneck Audit",
        detail: "Analyze slow collection pages, checkout drop-offs, COD cancellation rates, and ERP integration constraints.",
      },
      {
        step: "02",
        title: "Headless Architecture & UX Design",
        detail: "Structure mobile-first collection filtering, variant selectors, cart drawer speed, and AI catalog indexing.",
      },
      {
        step: "03",
        title: "Storefront & Automation Engineering",
        detail: "Build the custom Next.js storefront, checkout/payment connectors, and automated order/support workflows.",
      },
      {
        step: "04",
        title: "Speed, Schema & Launch QA",
        detail: "Verify Core Web Vitals, Product/Breadcrumb structured data, webhook retries, and live payment tests.",
      },
    ],
    comparisonTitle: "Quantalyt Headless Commerce vs. App-Bloated Store Templates",
    comparisonRows: [
      {
        dimension: "Mobile Page Speed",
        quantalyt: "Custom Next.js edge rendering with minimal client JavaScript",
        generic: "20+ third-party store apps slowing down product and cart views",
      },
      {
        dimension: "Design & Brand Differentiation",
        quantalyt: "Bespoke studio UX tailored around your product positioning",
        generic: "Identical template layouts shared by thousands of competitors",
      },
      {
        dimension: "B2B & Export Flexibility",
        quantalyt: "Custom MOQ rules, gated wholesale catalogs, and RFQ pipelines",
        generic: "Awkward plugin hacks barely supporting wholesale workflows",
      },
      {
        dimension: "AI Discovery & Support",
        quantalyt: "Native SKU-grounded shopping assistant + automated COD checks",
        generic: "Generic chat overlays unable to read live variant stock",
      },
      {
        dimension: "SEO & Search Visibility",
        quantalyt: "Clean URL hierarchy, fast collection rendering, and valid schema",
        generic: "Duplicate filter URLs and slow LCP hurting organic rankings",
      },
    ],
    techStack: [
      "Next.js App Router",
      "Shopify Storefront API",
      "TypeScript",
      "Stripe & Local Gateways",
      "Courier Webhooks",
      "RAG Product Search",
      "AVIF / WebP Media",
      "Tailwind CSS",
    ],
    relatedCities: [
      { slug: "lahore", anchorText: "Headless e-commerce development for Lahore D2C brands" },
      { slug: "karachi", anchorText: "Enterprise retail and distribution portals in Karachi" },
      { slug: "sialkot", anchorText: "B2B export catalogs for Sialkot manufacturers" },
      { slug: "faisalabad", anchorText: "Wholesale textile commerce portals in Faisalabad" },
    ],
    relatedServices: [
      {
        slug: "web-development-agency",
        anchorText: "Explore our core Next.js web development agency services",
      },
      {
        slug: "ai-chatbots-voice-agents",
        anchorText: "Add AI voice COD confirmation and shopping chatbots",
      },
    ],
    faqs: [
      {
        question: "When should an e-commerce brand choose headless Next.js + Shopify over a standard Shopify theme?",
        answer:
          "Brands spending heavily on paid social/search ads, operating complex B2B + D2C catalogs, or struggling with slow mobile loads from stacked Shopify apps see immediate UX, SEO, and conversion gains with a headless Next.js storefront.",
      },
      {
        question: "Can Quantalyt integrate Pakistani local payment gateways and COD couriers alongside Stripe?",
        answer:
          "Yes. We configure international Stripe/Shopify Payments for US, UK, UAE, and EU buyers as well as local card gateways, mobile wallets, and courier dispatch webhooks for domestic Pakistan fulfillment.",
      },
      {
        question: "How does AI automation reduce Cash-on-Delivery (COD) returns in Pakistan?",
        answer:
          "Quantalyt automates instant post-checkout verification via voice or messaging workflows, validating buyer address details and intent before dispatching parcels—cutting costly return-to-origin shipments.",
      },
      {
        question: "Do you build custom B2B wholesale e-commerce portals for manufacturers and exporters?",
        answer:
          "Yes. We build authenticated wholesale portals with tiered pricing, MOQ enforcement, sample requests, and ERP sync tailored for exporters in Sialkot, Faisalabad, Gujrat, Lahore, and Karachi.",
      },
    ],
    ctaServiceParam: "custom-ai-tools",
  },
];

export function getServiceHubBySlug(slug: string): ServiceHub | undefined {
  return serviceHubs.find((hub) => hub.slug === slug);
}
