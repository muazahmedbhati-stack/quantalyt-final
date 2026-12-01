"use client";

import { useState } from "react";
import { Bot, Cpu, Database, PhoneCall } from "lucide-react";
import type { ServiceSlug } from "@/data/services";

interface ServicePreviewTab {
  slug: ServiceSlug;
  label: string;
  tag: string;
  lines: { speaker: string; text: string; highlight?: boolean }[];
  outputs: { label: string; value: string }[];
}

const tabs: ServicePreviewTab[] = [
  {
    slug: "ai-voice-agents",
    label: "AI Voice Agents",
    tag: "Concept Simulation",
    lines: [
      { speaker: "Caller", text: "\"Need an inspection for our Austin location tomorrow morning.\"" },
      {
        speaker: "Agent",
        text: "Confirmed Austin coverage. Reserved 9:30 AM slot and synced summary to CRM.",
        highlight: true,
      },
    ],
    outputs: [
      { label: "Intent", value: "Inspection Booking" },
      { label: "Calendar", value: "Tomorrow · 09:30 AM" },
      { label: "Handoff", value: "Warm Transfer Ready" },
    ],
  },
  {
    slug: "ai-chatbots",
    label: "AI Chatbots",
    tag: "Grounded Preview",
    lines: [
      { speaker: "Visitor", text: "\"Do you enforce approved policy docs and sync to HubSpot?\"" },
      {
        speaker: "Assistant",
        text: "Yes. Answers are strictly source-cited and qualified context routes directly into HubSpot.",
        highlight: true,
      },
    ],
    outputs: [
      { label: "Grounding", value: "Cited Docs Only" },
      { label: "Qualification", value: "Stack Captured" },
      { label: "Sync", value: "HubSpot Deal Created" },
    ],
  },
  {
    slug: "lead-generation",
    label: "Lead Generation",
    tag: "Pipeline Logic",
    lines: [
      { speaker: "Capture", text: "Inbound form + chat inquiry consolidated and domain-deduplicated." },
      {
        speaker: "Router",
        text: "Scored Priority Tier A against ICP rubric; deal stage created and owner alerted.",
        highlight: true,
      },
    ],
    outputs: [
      { label: "Hygiene", value: "Deduplicated" },
      { label: "Scoring", value: "ICP Tier A" },
      { label: "CRM", value: "Stage 01 Assigned" },
    ],
  },
  {
    slug: "custom-ai-tools",
    label: "Custom AI Tools",
    tag: "Studio Build",
    lines: [
      { speaker: "Input", text: "Raw discovery notes uploaded to private internal scoping workspace." },
      {
        speaker: "Engine",
        text: "Structured scope schema validated with human-review gates before client export.",
        highlight: true,
      },
    ],
    outputs: [
      { label: "Interface", value: "Private Web App" },
      { label: "Validation", value: "Typed JSON Schema" },
      { label: "Control", value: "Human Approval Gate" },
    ],
  },
];

const iconMap = {
  "ai-voice-agents": PhoneCall,
  "ai-chatbots": Bot,
  "lead-generation": Database,
  "custom-ai-tools": Cpu,
} as const;

export function ServicesInteractivePreview() {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>("ai-voice-agents");
  const current = tabs.find((t) => t.slug === activeSlug) ?? tabs[0];

  return (
    <div className="relative border border-[#24242C] bg-[#101014] shadow-[0_20px_60px_-24px_rgba(0,0,0,0.8)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/75 to-transparent"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] bg-[#050505] px-4 py-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Service architecture previews">
          {tabs.map((tab) => {
            const Icon = iconMap[tab.slug];
            const active = tab.slug === activeSlug;
            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSlug(tab.slug)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#8B2CFF] text-white shadow-[0_0_18px_-4px_rgba(139,44,255,0.6)]"
                    : "border border-[#24242C] bg-[#101014] text-[#A1A1AA] hover:border-[#A1A1AA]/40 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-wider text-[#71717A]">
          <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" aria-hidden="true" />
          <span>{current.tag}</span>
        </span>
      </div>

      <div key={current.slug} className="animate-q-panel-swap grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {current.lines.map((line, i) => (
            <div
              key={i}
              style={{ animationDelay: `${i * 75}ms` }}
              className={`animate-q-enter-up border p-4 transition-colors duration-200 ${
                line.highlight
                  ? "border-[#8B2CFF]/55 bg-[#050505] shadow-[0_8px_24px_-16px_rgba(139,44,255,0.5)]"
                  : "border-[#24242C] bg-[#050505]/70"
              }`}
            >
              <span
                className={`font-mono-label text-[10px] uppercase tracking-wider ${
                  line.highlight ? "text-[#8B2CFF]" : "text-[#71717A]"
                }`}
              >
                {line.speaker}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-white/95">{line.text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {current.outputs.map((out, idx) => (
            <div
              key={out.label}
              style={{ animationDelay: `${(idx + 1) * 60}ms` }}
              className="animate-q-enter-up border border-[#24242C] bg-[#050505] px-4 py-3 transition-colors duration-200 hover:border-[#8B2CFF]/45"
            >
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#71717A]">
                {out.label}
              </div>
              <div className="mt-1 text-xs font-medium text-white">{out.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
