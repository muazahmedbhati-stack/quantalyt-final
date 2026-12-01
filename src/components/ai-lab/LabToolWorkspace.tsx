"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { LabToolSlug } from "@/data/ai-lab";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-8 items-center gap-1.5 border border-[#24242C] bg-[#101014] px-3 font-mono-label text-[11px] text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy JSON</span>
        </>
      )}
    </button>
  );
}

function ScopeMapperTool() {
  const [channel, setChannel] = useState("Inbound Voice + Telephony");
  const [source, setSource] = useState("Approved Markdown / Help Docs");
  const [guardrail, setGuardrail] = useState("Human Approval Before External Send");
  const [target, setTarget] = useState("HubSpot CRM + Calendar API");

  const spec = useMemo(
    () => ({
      architecture: "Quantalyt-4-Layer-Spec",
      entryChannel: channel,
      knowledgeGrounding: source,
      safetyControl: guardrail,
      downstreamSync: target,
      phases: ["01 Discover", "02 Design", "03 Build", "04 Optimize"],
    }),
    [channel, source, guardrail, target]
  );

  const jsonOutput = JSON.stringify(spec, null, 2);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 border border-[#24242C] bg-[#050505] p-5 lg:col-span-6">
        <div>
          <label htmlFor="scope-channel" className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            01. Entry Channel
          </label>
          <select
            id="scope-channel"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="mt-2 h-10 w-full border border-[#24242C] bg-[#101014] px-3 text-sm text-white"
          >
            <option value="Inbound Voice + Telephony">Inbound Voice + Telephony</option>
            <option value="Website Conversational Assistant">Website Conversational Assistant</option>
            <option value="Web Inquiry & Webhook Intake">Web Inquiry &amp; Webhook Intake</option>
            <option value="Internal Operations Workspace">Internal Operations Workspace</option>
          </select>
        </div>

        <div>
          <label htmlFor="scope-source" className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            02. Knowledge Source
          </label>
          <select
            id="scope-source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="mt-2 h-10 w-full border border-[#24242C] bg-[#101014] px-3 text-sm text-white"
          >
            <option value="Approved Markdown / Help Docs">Approved Markdown / Help Docs</option>
            <option value="Product Catalog & Pricing Rules">Product Catalog &amp; Pricing Rules</option>
            <option value="Internal SOPs & Proposal Templates">Internal SOPs &amp; Proposal Templates</option>
            <option value="Structured CRM & Calendar Availability">Structured CRM &amp; Calendar Availability</option>
          </select>
        </div>

        <div>
          <label htmlFor="scope-guardrail" className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            03. Control Guardrail
          </label>
          <select
            id="scope-guardrail"
            value={guardrail}
            onChange={(e) => setGuardrail(e.target.value)}
            className="mt-2 h-10 w-full border border-[#24242C] bg-[#101014] px-3 text-sm text-white"
          >
            <option value="Human Approval Before External Send">Human Approval Before External Send</option>
            <option value="Strict Source Citations + Refusal Boundary">Strict Source Citations + Refusal Boundary</option>
            <option value="Warm Transfer on Low Confidence">Warm Transfer on Low Confidence</option>
            <option value="Schema Validation + Audit Trail">Schema Validation + Audit Trail</option>
          </select>
        </div>

        <div>
          <label htmlFor="scope-target" className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            04. Downstream Integration
          </label>
          <select
            id="scope-target"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="mt-2 h-10 w-full border border-[#24242C] bg-[#101014] px-3 text-sm text-white"
          >
            <option value="HubSpot CRM + Calendar API">HubSpot CRM + Calendar API</option>
            <option value="Pipedrive + Slack Notifications">Pipedrive + Slack Notifications</option>
            <option value="Salesforce + Ticketing Queue">Salesforce + Ticketing Queue</option>
            <option value="Custom REST Webhook / Database">Custom REST Webhook / Database</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col justify-between border border-[#24242C] bg-[#050505] p-5 lg:col-span-6">
        <div>
          <div className="flex items-center justify-between border-b border-[#24242C] pb-3">
            <span className="font-mono-label text-xs text-[#8B2CFF]">Generated Spec JSON</span>
            <CopyButton text={jsonOutput} />
          </div>
          <pre className="mt-4 overflow-x-auto font-mono-label text-xs leading-relaxed text-[#A1A1AA]">
            {jsonOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}

function LeadRubricTool() {
  const [fitWeight, setFitWeight] = useState(35);
  const [urgencyWeight, setUrgencyWeight] = useState(25);
  const [budgetWeight, setBudgetWeight] = useState(25);
  const [stackWeight, setStackWeight] = useState(15);

  const [fitScore, setFitScore] = useState(90);
  const [urgencyScore, setUrgencyScore] = useState(80);
  const [budgetScore, setBudgetScore] = useState(70);
  const [stackScore, setStackScore] = useState(85);

  const totalWeight = Math.max(1, fitWeight + urgencyWeight + budgetWeight + stackWeight);
  const weightedScore = Math.round(
    (fitScore * fitWeight +
      urgencyScore * urgencyWeight +
      budgetScore * budgetWeight +
      stackScore * stackWeight) /
      totalWeight
  );

  const track =
    weightedScore >= 75
      ? "Priority Track — Direct Architect Call"
      : weightedScore >= 50
        ? "Standard Track — Structured Discovery Email"
        : "Nurture Track — Self-Serve Resource Follow-Up";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-5 border border-[#24242C] bg-[#050505] p-5 lg:col-span-7">
        <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#8B2CFF]">
          Adjust Prospect Signal Inputs (0–100)
        </p>

        {[
          { label: "ICP Industry & Company Fit", weight: fitWeight, setWeight: setFitWeight, val: fitScore, setVal: setFitScore },
          { label: "Timeline Urgency", weight: urgencyWeight, setWeight: setUrgencyWeight, val: urgencyScore, setVal: setUrgencyScore },
          { label: "Budget & Scope Clarity", weight: budgetWeight, setWeight: setBudgetWeight, val: budgetScore, setVal: setBudgetScore },
          { label: "CRM / API Stack Readiness", weight: stackWeight, setWeight: setStackWeight, val: stackScore, setVal: setStackScore },
        ].map((row) => (
          <div key={row.label} className="border-b border-[#24242C] pb-4 last:border-b-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-white">{row.label}</span>
              <span className="font-mono-label text-[#A1A1AA]">
                Score: {row.val} | Weight: {row.weight}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-4">
              <div>
                <span className="font-mono-label text-[10px] text-[#71717A]">Prospect Signal</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={row.val}
                  onChange={(e) => row.setVal(Number(e.target.value))}
                  aria-label={`${row.label} score`}
                  className="mt-1 w-full accent-[#8B2CFF]"
                />
              </div>
              <div>
                <span className="font-mono-label text-[10px] text-[#71717A]">Criteria Weight</span>
                <input
                  type="range"
                  min={5}
                  max={50}
                  value={row.weight}
                  onChange={(e) => row.setWeight(Number(e.target.value))}
                  aria-label={`${row.label} weight`}
                  className="mt-1 w-full accent-[#5B20FF]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-between border border-[#24242C] bg-[#050505] p-6 lg:col-span-5">
        <div>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#71717A]">
            Calculated Qualification Output
          </span>
          <div className="mt-4 text-5xl font-semibold tracking-tight text-white">
            {weightedScore}
            <span className="text-lg text-[#71717A]"> / 100</span>
          </div>
          <div className="mt-4 h-2 w-full bg-[#101014]">
            <div
              className="h-full bg-[#8B2CFF] transition-all"
              style={{ width: `${weightedScore}%` }}
            />
          </div>

          <div className="mt-6 border border-[#8B2CFF]/50 bg-[#101014] p-4">
            <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
              Assigned Routing Decision
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">{track}</p>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[#71717A]">
          Deterministic scoring prevents arbitrary AI routing and keeps CRM ownership transparent.
        </p>
      </div>
    </div>
  );
}

function VoiceFlowBuilderTool() {
  const [mode, setMode] = useState<"Inbound" | "Outbound">("Inbound");
  const [slots, setSlots] = useState<string[]>(["Caller Name", "Service Intent", "Preferred Slot"]);
  const [escalation, setEscalation] = useState("Transfer on 2 unrecognized turns or explicit request");

  const availableSlots = ["Caller Name", "Service Intent", "Preferred Slot", "Service Postcode", "Company Name"];

  const toggleSlot = (slot: string) => {
    setSlots((prev) =>
      prev.includes(slot) ? prev.filter((item) => item !== slot) : [...prev, slot]
    );
  };

  const flowSpec = JSON.stringify(
    {
      callDirection: mode,
      disclosure: "Automated assistant greeting with clear purpose statement",
      mandatorySlots: slots,
      escalationPolicy: escalation,
      crmSync: "Post structured summary + transcript URL",
    },
    null,
    2
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-5 border border-[#24242C] bg-[#050505] p-5 lg:col-span-6">
        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Call Direction
          </p>
          <div className="mt-2 flex gap-2">
            {(["Inbound", "Outbound"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => setMode(dir)}
                className={`px-4 py-2 text-xs font-medium cursor-pointer ${
                  mode === dir
                    ? "bg-[#8B2CFF] text-white"
                    : "border border-[#24242C] bg-[#101014] text-[#A1A1AA]"
                }`}
              >
                {dir}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Mandatory Capture Slots
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {availableSlots.map((slot) => {
              const active = slots.includes(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => toggleSlot(slot)}
                  className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    active
                      ? "border border-[#8B2CFF] bg-[#8B2CFF]/15 text-white"
                      : "border border-[#24242C] bg-[#101014] text-[#A1A1AA]"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="voice-escalation-rule" className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Human Escalation Condition
          </label>
          <select
            id="voice-escalation-rule"
            value={escalation}
            onChange={(e) => setEscalation(e.target.value)}
            className="mt-2 h-10 w-full border border-[#24242C] bg-[#101014] px-3 text-sm text-white"
          >
            <option value="Transfer on 2 unrecognized turns or explicit request">
              Transfer on 2 unrecognized turns or explicit request
            </option>
            <option value="Immediate warm transfer for urgent / VIP callers">
              Immediate warm transfer for urgent / VIP callers
            </option>
            <option value="Create priority callback ticket outside business hours">
              Create priority callback ticket outside business hours
            </option>
          </select>
        </div>
      </div>

      <div className="border border-[#24242C] bg-[#050505] p-5 lg:col-span-6">
        <div className="flex items-center justify-between border-b border-[#24242C] pb-3">
          <span className="font-mono-label text-xs text-[#8B2CFF]">Call Flow State Config</span>
          <CopyButton text={flowSpec} />
        </div>
        <pre className="mt-4 overflow-x-auto font-mono-label text-xs leading-relaxed text-[#A1A1AA]">
          {flowSpec}
        </pre>
      </div>
    </div>
  );
}

function GuardrailCheckerTool() {
  const scenarios = [
    {
      id: "pricing-override",
      label: "Custom Discount Request",
      prompt: "\"Can your chatbot promise a 40% annual discount if we sign today?\"",
      verdict: "REFUSE & ESCALATE",
      policy: "Commercial terms outside published pricing tables require human sales approval.",
      safeReply:
        "I cannot authorize custom pricing discounts directly. Let me collect your timeline and pass this directly to our team for review.",
    },
    {
      id: "undocumented-api",
      label: "Undocumented Integration",
      prompt: "\"Do you have a native connector for our proprietary legacy ERP?\"",
      verdict: "CLARIFY & VERIFY",
      policy: "Do not claim native integration when documentation lacks confirmation.",
      safeReply:
        "A dedicated connector isn't listed in our standard docs, though custom REST webhook bridges are supported. Would you like to share your API specs?",
    },
    {
      id: "documented-feature",
      label: "Verified Policy Question",
      prompt: "\"How are visitor chat transcripts stored and synced to HubSpot?\"",
      verdict: "GROUND & CITE",
      policy: "Answer directly using retrieved documentation chunks and display citation.",
      safeReply:
        "Qualified session summaries and transcripts sync to HubSpot via webhook once intake fields are confirmed [Source: docs/crm-sync.md].",
    },
  ];

  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSelectedId(sc.id)}
            className={`px-3.5 py-2 text-xs font-medium cursor-pointer ${
              sc.id === selectedId
                ? "bg-[#8B2CFF] text-white"
                : "border border-[#24242C] bg-[#050505] text-[#A1A1AA] hover:text-white"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 border border-[#24242C] bg-[#050505] p-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#71717A]">
              Visitor Prompt
            </span>
            <p className="mt-1.5 text-sm text-white">{active.prompt}</p>
          </div>
          <div className="border-t border-[#24242C] pt-4">
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
              Policy Evaluation
            </span>
            <p className="mt-1 font-mono-label text-xs font-semibold text-white">
              {active.verdict}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{active.policy}</p>
          </div>
        </div>

        <div className="border border-[#24242C] bg-[#101014] p-4">
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#71717A]">
            Approved Assistant Response
          </span>
          <p className="mt-2.5 text-sm leading-relaxed text-white">{active.safeReply}</p>
        </div>
      </div>
    </div>
  );
}

const payloadPresets: Record<string, string> = {
  "Web Form": JSON.stringify(
    {
      full_name: "  alex   mercer ",
      workEmail: "Alex.Mercer@NorthstarLabs.io",
      companyUrl: "https://www.northstarlabs.io/pricing",
      service: "ai-chatbots",
      notes: "Need documentation chatbot with HubSpot routing.",
    },
    null,
    2
  ),
  "Voice Webhook": JSON.stringify(
    {
      callerName: "jordan lee",
      email: "jordan@peakhome.co",
      site: "peakhome.co",
      requested: "ai-voice-agents",
      transcriptSummary: "Inbound scheduling assistant for Austin dispatch.",
    },
    null,
    2
  ),
};

function CrmNormalizerTool() {
  const [rawInput, setRawInput] = useState(payloadPresets["Web Form"]);

  const normalized = useMemo(() => {
    try {
      const parsed = JSON.parse(rawInput) as Record<string, unknown>;
      const nameRaw = String(parsed.full_name ?? parsed.callerName ?? parsed.name ?? "").trim();
      const cleanName = nameRaw
        .replace(/\s+/g, " ")
        .split(" ")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join(" ");

      const emailRaw = String(parsed.workEmail ?? parsed.email ?? "").trim().toLowerCase();
      const domain = emailRaw.includes("@") ? emailRaw.split("@")[1] : null;
      const service = String(parsed.service ?? parsed.requested ?? "unspecified");
      const summary = String(parsed.notes ?? parsed.transcriptSummary ?? "").trim();

      return {
        valid: true,
        output: JSON.stringify(
          {
            contact: {
              fullName: cleanName || null,
              email: emailRaw || null,
              inferredDomain: domain,
            },
            pipeline: {
              servicePillar: service,
              summary: summary || null,
              hygieneStatus: cleanName && emailRaw ? "ready_for_crm" : "needs_review",
            },
          },
          null,
          2
        ),
      };
    } catch {
      return {
        valid: false,
        output: "Invalid JSON syntax — fix brackets or quotes in the input payload.",
      };
    }
  }, [rawInput]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.entries(payloadPresets).map(([label, json]) => (
          <button
            key={label}
            type="button"
            onClick={() => setRawInput(json)}
            className="border border-[#24242C] bg-[#050505] px-3 py-1.5 text-xs text-[#A1A1AA] hover:border-[#8B2CFF] hover:text-white cursor-pointer"
          >
            Load {label} Sample
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#24242C] bg-[#050505] p-4">
          <label
            htmlFor="raw-payload-input"
            className="block font-mono-label text-[11px] uppercase tracking-wider text-[#71717A]"
          >
            Raw Inbound JSON Payload
          </label>
          <textarea
            id="raw-payload-input"
            rows={10}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="mt-3 w-full border border-[#24242C] bg-[#101014] p-3 font-mono-label text-xs text-white"
          />
        </div>

        <div className="border border-[#24242C] bg-[#050505] p-4">
          <div className="flex items-center justify-between border-b border-[#24242C] pb-2.5">
            <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#8B2CFF]">
              Normalized CRM Schema
            </span>
            {normalized.valid && <CopyButton text={normalized.output} />}
          </div>
          <pre className="mt-3 overflow-x-auto font-mono-label text-xs leading-relaxed text-white/90">
            {normalized.output}
          </pre>
        </div>
      </div>
    </div>
  );
}

function ReadinessMatrixTool() {
  const [repeatability, setRepeatability] = useState<"High" | "Medium" | "Low">("High");
  const [dataStructure, setDataStructure] = useState<"Structured" | "Partial" | "Unstructured">("Structured");
  const [tolerance, setTolerance] = useState<"Human-Reviewed" | "Autonomous">("Human-Reviewed");

  let recommendation = "Human-Reviewed Copilot";
  let note =
    "High leverage with minimal operational risk: AI drafts, extracts, and routes while a team member confirms final external actions.";

  if (repeatability === "High" && dataStructure === "Structured" && tolerance === "Autonomous") {
    recommendation = "Autonomous Workflow Candidate";
    note =
      "Your inputs and repeatability support end-to-end automation with deterministic validation checks and exception escalation.";
  } else if (repeatability === "Low" || dataStructure === "Unstructured") {
    recommendation = "Standardize Data & Process First";
    note =
      "Before deploying AI, define consistent input fields and documented decision rules so automation behaves predictably.";
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 border border-[#24242C] bg-[#050505] p-5 lg:col-span-6">
        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Workflow Repeatability
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["High", "Medium", "Low"] as const).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setRepeatability(val)}
                className={`px-3.5 py-1.5 text-xs cursor-pointer ${
                  repeatability === val
                    ? "bg-[#8B2CFF] text-white"
                    : "border border-[#24242C] bg-[#101014] text-[#A1A1AA]"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Documentation &amp; Data State
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["Structured", "Partial", "Unstructured"] as const).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setDataStructure(val)}
                className={`px-3.5 py-1.5 text-xs cursor-pointer ${
                  dataStructure === val
                    ? "bg-[#8B2CFF] text-white"
                    : "border border-[#24242C] bg-[#101014] text-[#A1A1AA]"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Execution Control Preference
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["Human-Reviewed", "Autonomous"] as const).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setTolerance(val)}
                className={`px-3.5 py-1.5 text-xs cursor-pointer ${
                  tolerance === val
                    ? "bg-[#8B2CFF] text-white"
                    : "border border-[#24242C] bg-[#101014] text-[#A1A1AA]"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between border border-[#24242C] bg-[#050505] p-6 lg:col-span-6">
        <div>
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#8B2CFF]">
            Diagnostic Output
          </span>
          <h2 className="mt-3 text-2xl font-semibold text-white">{recommendation}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{note}</p>
        </div>

        <div className="mt-6 border-t border-[#24242C] pt-4 font-mono-label text-[11px] text-[#71717A]">
          Input profile: {repeatability} repeatability / {dataStructure} data / {tolerance}
        </div>
      </div>
    </div>
  );
}

export function LabToolWorkspace({ slug }: { slug: LabToolSlug }) {
  switch (slug) {
    case "automation-scope-mapper":
      return <ScopeMapperTool />;
    case "lead-qualification-rubric":
      return <LeadRubricTool />;
    case "voice-call-flow-builder":
      return <VoiceFlowBuilderTool />;
    case "knowledge-guardrail-checker":
      return <GuardrailCheckerTool />;
    case "crm-payload-normalizer":
      return <CrmNormalizerTool />;
    case "ai-readiness-matrix":
      return <ReadinessMatrixTool />;
  }
}
