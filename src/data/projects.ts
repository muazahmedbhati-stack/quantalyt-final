import type { ServiceSlug } from "./services";

export interface ProjectItem {
  slug: string;
  name: string;
  industry: string;
  solutionType: string;
  serviceSlug: ServiceSlug;
  isConceptBuild: boolean;
  statusLabel: string;
  shortDescription: string;
  problemStatement: string;
  architectureSummary: string;
  workflowStages: {
    step: string;
    title: string;
    detail: string;
  }[];
  technicalStack: string[];
  deliverables: string[];
  previewVariant: "voice-dispatch" | "knowledge-chat" | "lead-pipeline" | "proposal-studio";
  previewHighlights: {
    label: string;
    value: string;
  }[];
}

/**
 * Portfolio & Concept Architecture Catalog.
 * Add verified client case studies by appending entries with `isConceptBuild: false`
 * and `statusLabel: "Client Deployment"`. Do not fabricate client names or metrics.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "inbound-dispatch-voice-system",
    name: "Inbound Dispatch & Qualification Voice System",
    industry: "Home Services",
    solutionType: "AI Voice Agents",
    serviceSlug: "ai-voice-agents",
    isConceptBuild: true,
    statusLabel: "Concept Architecture",
    shortDescription:
      "A structured voice intake architecture built to answer urgent service calls, verify postcode coverage, and schedule dispatch windows.",
    problemStatement:
      "Field-service teams frequently miss high-intent inbound phone inquiries while crews are on site, leading callers to dial the next provider.",
    architectureSummary:
      "Combines real-time speech turn detection, deterministic postcode and job-type slot extraction, live calendar conflict checking, and instant warm-transfer rules for emergency calls.",
    workflowStages: [
      {
        step: "01",
        title: "Immediate Call Greeting",
        detail: "Answers on the first ring with low-latency conversational turn handling and clear caller disclosure.",
      },
      {
        step: "02",
        title: "Service & Urgency Triage",
        detail: "Classifies job category, service postcode, and emergency status against deterministic rules.",
      },
      {
        step: "03",
        title: "Window Reservation",
        detail: "Proposes open technician windows from the scheduling API and confirms appointment details.",
      },
      {
        step: "04",
        title: "Dispatch Record Sync",
        detail: "Posts structured summary, caller intent, and transcript log to the operations board.",
      },
    ],
    technicalStack: ["Voice Orchestration", "Slot Validation Schema", "Calendar API", "Webhook Dispatch Sync"],
    deliverables: [
      "Inbound call flow blueprint and fallback rules",
      "Emergency escalation routing logic",
      "Structured CRM & dispatch payload schema",
    ],
    previewVariant: "voice-dispatch",
    previewHighlights: [
      { label: "Channel", value: "Inbound Telephony" },
      { label: "Mode", value: "Triage + Booking" },
      { label: "Handoff", value: "Live Transfer Ready" },
    ],
  },
  {
    slug: "knowledge-grounded-saas-assistant",
    name: "Knowledge-Grounded SaaS Support & Routing Copilot",
    industry: "SaaS and Technology",
    solutionType: "AI Chatbots",
    serviceSlug: "ai-chatbots",
    isConceptBuild: true,
    statusLabel: "Concept Architecture",
    shortDescription:
      "A documentation-grounded conversational assistant that resolves technical buyer questions and routes qualified prospects directly to booking.",
    problemStatement:
      "Technical visitors evaluate integration compatibility and security policies before booking demos, yet generic chatbots give vague answers and break buyer trust.",
    architectureSummary:
      "Indexes approved technical documentation with strict retrieval citations, detects commercial buying intent mid-conversation, and triggers direct calendar scheduling or structured ticket creation.",
    workflowStages: [
      {
        step: "01",
        title: "Query Intent Classification",
        detail: "Separates technical product questions, security inquiries, and commercial evaluation requests.",
      },
      {
        step: "02",
        title: "Source-Cited Retrieval",
        detail: "Generates responses strictly from indexed docs with visible reference badges and refusal boundaries.",
      },
      {
        step: "03",
        title: "Context-Aware Qualification",
        detail: "Collects stack, team size, and timeline only after answering the visitor's primary question.",
      },
      {
        step: "04",
        title: "CRM & Calendar Handoff",
        detail: "Transfers full conversation context to sales scheduling or engineering support queues.",
      },
    ],
    technicalStack: ["Next.js UI Widget", "Vector Retrieval", "Citation Guardrails", "CRM Webhook Sync"],
    deliverables: [
      "Custom web chat interface with citation badges",
      "Strict hallucination-prevention fallback system",
      "Automated lead capture and support handoff",
    ],
    previewVariant: "knowledge-chat",
    previewHighlights: [
      { label: "Grounding", value: "Cited Docs Only" },
      { label: "Routing", value: "Sales + Support" },
      { label: "Output", value: "Structured Context" },
    ],
  },
  {
    slug: "multi-signal-lead-enrichment-pipeline",
    name: "Multi-Signal Prospect Enrichment & CRM Pipeline",
    industry: "Agencies",
    solutionType: "Lead Generation",
    serviceSlug: "lead-generation",
    isConceptBuild: true,
    statusLabel: "Concept Architecture",
    shortDescription:
      "An automated intake and qualification pipeline that enriches inbound prospects, scores ICP alignment, and keeps CRM records clean.",
    problemStatement:
      "Inbound leads arrive with minimal context across forms and email, forcing sales teams to manually research accounts before deciding how to respond.",
    architectureSummary:
      "Normalizes incoming contact payloads, enriches verified firmographic attributes, scores fit against a configurable rubric, and dispatches tailored follow-up drafts and Slack alerts.",
    workflowStages: [
      {
        step: "01",
        title: "Unified Signal Capture",
        detail: "Receives form, chat, and partner referrals through a single validated ingestion endpoint.",
      },
      {
        step: "02",
        title: "Deduplication & Enrichment",
        detail: "Checks existing CRM records and attaches verified company size, industry, and domain metadata.",
      },
      {
        step: "03",
        title: "Deterministic Fit Scoring",
        detail: "Applies transparent weighting rules to classify Tier A, Tier B, or nurture-track prospects.",
      },
      {
        step: "04",
        title: "CRM Sync & Follow-Up",
        detail: "Creates clean deal records and queues human-reviewed or automated first-touch outreach.",
      },
    ],
    technicalStack: ["TypeScript Ingestion API", "JSON Schema Validation", "Enrichment Connectors", "CRM Sync"],
    deliverables: [
      "Centralized lead normalization pipeline",
      "Configurable ICP scoring matrix",
      "Automated CRM tagging and follow-up triggers",
    ],
    previewVariant: "lead-pipeline",
    previewHighlights: [
      { label: "Ingestion", value: "Multi-Channel" },
      { label: "Validation", value: "Deduplicated" },
      { label: "Destination", value: "Structured CRM" },
    ],
  },
  {
    slug: "automated-proposal-synthesis-workspace",
    name: "Automated Proposal & Scope Synthesis Workspace",
    industry: "Professional Services",
    solutionType: "Custom AI Tools",
    serviceSlug: "custom-ai-tools",
    isConceptBuild: true,
    statusLabel: "Concept Architecture",
    shortDescription:
      "A bespoke internal workspace converting discovery call notes into structured technical scopes, risk checklists, and draft client proposals.",
    problemStatement:
      "Senior consultants spend hours translating messy discovery transcripts into standardized scope documents and pricing structures.",
    architectureSummary:
      "Provides a private web workspace where account leads paste call notes, map constraints to approved service modules, validate edge-case assumptions, and export clean client-ready briefs.",
    workflowStages: [
      {
        step: "01",
        title: "Transcript & Brief Ingestion",
        detail: "Parses raw discovery notes into requirements, constraints, integrations, and open questions.",
      },
      {
        step: "02",
        title: "Modular Scope Mapping",
        detail: "Aligns extracted needs against standardized service blocks and technical prerequisites.",
      },
      {
        step: "03",
        title: "Human Review Gate",
        detail: "Highlights assumptions and missing client details for consultant sign-off before export.",
      },
      {
        step: "04",
        title: "Structured Document Output",
        detail: "Generates consistent scope summaries ready for client review and project kickoff.",
      },
    ],
    technicalStack: ["Next.js App Router", "Structured Outputs", "Role-Gated Workspace", "Markdown / PDF Export"],
    deliverables: [
      "Custom internal web application",
      "Structured schema enforcement for scope consistency",
      "Audit trail and human-approval controls",
    ],
    previewVariant: "proposal-studio",
    previewHighlights: [
      { label: "Interface", value: "Internal Web App" },
      { label: "Control", value: "Human Approval" },
      { label: "Format", value: "Consistent Scope" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
