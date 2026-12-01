export type LabCategory =
  | "Architecture"
  | "Voice & Chat"
  | "Lead Systems"
  | "Workflow";

export type LabToolSlug =
  | "automation-scope-mapper"
  | "lead-qualification-rubric"
  | "voice-call-flow-builder"
  | "knowledge-guardrail-checker"
  | "crm-payload-normalizer"
  | "ai-readiness-matrix";

export interface AiLabTool {
  slug: LabToolSlug;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: LabCategory;
  publishedAt: string;
  publishedLabel: string;
  version: string;
  status: "Interactive Tool" | "Prototype";
  featured: boolean;
  tags: string[];
  problemSolved: string;
  inputsSummary: string[];
  outputsSummary: string[];
}

export const labCategories: ("All" | LabCategory)[] = [
  "All",
  "Architecture",
  "Voice & Chat",
  "Lead Systems",
  "Workflow",
];

/**
 * Structured AI Lab catalog.
 * Publish new experiments by adding an entry here and registering its interactive
 * workspace inside `src/components/ai-lab/LabToolWorkspace.tsx`.
 */
export const aiLabTools: AiLabTool[] = [
  {
    slug: "automation-scope-mapper",
    name: "Automation Scope & Architecture Mapper",
    shortDescription:
      "Configure triggers, knowledge sources, guardrails, and CRM destinations to generate a clean technical architecture spec.",
    longDescription:
      "An interactive systems-scoping tool for business and technical leads. Select your primary trigger channel, data sources, escalation constraints, and downstream integrations to assemble a structured blueprint JSON and implementation checklist.",
    category: "Architecture",
    publishedAt: "2026-11-24",
    publishedLabel: "Nov 24, 2026",
    version: "v1.2",
    status: "Interactive Tool",
    featured: true,
    tags: ["Blueprint", "JSON Spec", "System Design"],
    problemSolved:
      "Eliminates vague AI project briefs by translating operational goals into concrete components, guardrails, and integration boundaries.",
    inputsSummary: [
      "Primary entry channel (Voice, Web Chat, Form, Internal)",
      "Knowledge & data sources",
      "Required human-in-the-loop checkpoints",
    ],
    outputsSummary: [
      "Four-layer architecture breakdown",
      "Downloadable/copyable JSON blueprint specification",
      "Recommended implementation phases",
    ],
  },
  {
    slug: "lead-qualification-rubric",
    name: "Lead Qualification Rubric Designer",
    shortDescription:
      "Define ICP scoring weights and disqualification rules, then test live sample prospects against your routing threshold.",
    longDescription:
      "Interactive qualification modeling utility built for sales and operations teams. Adjust weights for company fit, timeline urgency, budget clarity, and use-case match to preview how inbound leads classify across priority tracks.",
    category: "Lead Systems",
    publishedAt: "2026-11-18",
    publishedLabel: "Nov 18, 2026",
    version: "v1.1",
    status: "Interactive Tool",
    featured: true,
    tags: ["ICP Scoring", "Routing", "CRM Logic"],
    problemSolved:
      "Replaces subjective lead sorting with transparent, testable scoring rules before engineering your CRM automation.",
    inputsSummary: [
      "Category weights across Fit, Urgency, Budget, and Authority",
      "Priority threshold cutoff",
      "Interactive sample prospect attributes",
    ],
    outputsSummary: [
      "Deterministic score breakdown out of 100",
      "Assigned routing track (Priority / Standard / Nurture)",
      "Exportable scoring policy summary",
    ],
  },
  {
    slug: "voice-call-flow-builder",
    name: "Voice Call Flow & Escalation Builder",
    shortDescription:
      "Assemble inbound or outbound voice agent states, required slot captures, and live human-transfer conditions.",
    longDescription:
      "Plan deterministic state transitions for AI voice agents. Toggle call mode, required verification fields, calendar handoff rules, and fallback transfer conditions to preview the operational call graph and system prompt constraints.",
    category: "Voice & Chat",
    publishedAt: "2026-11-12",
    publishedLabel: "Nov 12, 2026",
    version: "v1.0",
    status: "Interactive Tool",
    featured: false,
    tags: ["Voice AI", "State Machine", "Escalation"],
    problemSolved:
      "Helps teams define exact conversational boundaries and fallback guarantees before deploying voice telephony.",
    inputsSummary: [
      "Inbound vs. Outbound call direction",
      "Mandatory capture slots (Name, Intent, Postcode, Slot)",
      "Human escalation trigger conditions",
    ],
    outputsSummary: [
      "Step-by-step conversational state sequence",
      "Guardrail checklist & opening script preview",
      "Structured JSON state configuration",
    ],
  },
  {
    slug: "knowledge-guardrail-checker",
    name: "Knowledge Grounding & Guardrail Checker",
    shortDescription:
      "Test how retrieval-augmented chatbots should respond to verified, ambiguous, or out-of-scope user prompts.",
    longDescription:
      "Inspect strict grounding policies across common customer edge cases—pricing overrides, legal advice requests, missing documentation, and unsupported claims—to verify safe fallback responses.",
    category: "Voice & Chat",
    publishedAt: "2026-11-05",
    publishedLabel: "Nov 05, 2026",
    version: "v1.0",
    status: "Prototype",
    featured: false,
    tags: ["RAG", "Guardrails", "Chatbots"],
    problemSolved:
      "Demonstrates concrete refusal and citation boundaries so customer-facing chatbots never invent policies or pricing.",
    inputsSummary: [
      "Select edge-case query scenarios",
      "Toggle strict citation mode & escalation rules",
    ],
    outputsSummary: [
      "Policy evaluation verdict (Ground / Clarify / Escalate)",
      "Safe response template and citation policy",
    ],
  },
  {
    slug: "crm-payload-normalizer",
    name: "Webhook & CRM Payload Normalizer",
    shortDescription:
      "Clean messy inbound webhook JSON from forms, chat widgets, or voice calls into a standardized CRM lead schema.",
    longDescription:
      "Paste or load sample inbound JSON payloads and inspect live field normalization: clean name splitting, domain extraction, phone formatting, and standardized source attribution.",
    category: "Workflow",
    publishedAt: "2026-10-28",
    publishedLabel: "Oct 28, 2026",
    version: "v1.3",
    status: "Interactive Tool",
    featured: true,
    tags: ["Webhooks", "JSON", "Data Hygiene"],
    problemSolved:
      "Prevents dirty duplicate records in HubSpot, Pipedrive, or Salesforce caused by inconsistent web and voice webhook payloads.",
    inputsSummary: [
      "Raw inbound JSON payload (editable)",
      "Preset channel examples (Voice / Chat / Web Form)",
    ],
    outputsSummary: [
      "Normalized Quantalyt CRM contact schema",
      "Field-level validation and hygiene warnings",
    ],
  },
  {
    slug: "ai-readiness-matrix",
    name: "AI Readiness Diagnostic Matrix",
    shortDescription:
      "Evaluate a business process across repeatability, data structure, error tolerance, and integration readiness.",
    longDescription:
      "A practical diagnostic for decision-makers deciding where automation creates genuine leverage—and where process cleanup should come first.",
    category: "Architecture",
    publishedAt: "2026-10-20",
    publishedLabel: "Oct 20, 2026",
    version: "v1.0",
    status: "Prototype",
    featured: false,
    tags: ["Strategy", "Operations", "Diagnostic"],
    problemSolved:
      "Prevents wasted investment by verifying operational prerequisites before building AI automation.",
    inputsSummary: [
      "Workflow volume and repeatability",
      "Documentation & API availability",
      "Tolerance for autonomous vs. human-reviewed output",
    ],
    outputsSummary: [
      "Recommended deployment pattern (Autonomous / Copilot / Defer)",
      "Key operational prerequisites to resolve first",
    ],
  },
];

export function getLabToolBySlug(slug: string): AiLabTool | undefined {
  return aiLabTools.find((tool) => tool.slug === slug);
}
