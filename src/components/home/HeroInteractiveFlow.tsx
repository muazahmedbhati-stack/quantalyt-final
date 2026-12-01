"use client";

import { useEffect, useState } from "react";
import { Check, MessageSquare, PhoneCall, Sparkles, Workflow } from "lucide-react";

type ChannelKey = "voice" | "chat" | "lead";

interface WorkflowScenario {
  key: ChannelKey;
  label: string;
  incomingTitle: string;
  incomingDetail: string;
  hubAction: string;
  outcomes: {
    step: string;
    title: string;
    detail: string;
  }[];
}

const scenarios: WorkflowScenario[] = [
  {
    key: "voice",
    label: "Voice AI",
    incomingTitle: "Inbound Call",
    incomingDetail: "\"Need an inspection slot in Austin tomorrow morning.\"",
    hubAction: "Intent & Calendar Check",
    outcomes: [
      {
        step: "01",
        title: "Conversation Handled",
        detail: "Caller verified with zero hold queue",
      },
      {
        step: "02",
        title: "Opportunity Qualified",
        detail: "Austin service zone and urgency confirmed",
      },
      {
        step: "03",
        title: "Appointment Booked",
        detail: "09:30 AM slot synced to calendar & CRM",
      },
    ],
  },
  {
    key: "chat",
    label: "AI Chat",
    incomingTitle: "Visitor Question",
    incomingDetail: "\"Does your platform sync enterprise docs with HubSpot?\"",
    hubAction: "Grounded Doc Retrieval",
    outcomes: [
      {
        step: "01",
        title: "Source-Cited Answer",
        detail: "Responded from verified policy docs",
      },
      {
        step: "02",
        title: "Requirements Captured",
        detail: "Team size and CRM stack logged",
      },
      {
        step: "03",
        title: "Demo Scheduled",
        detail: "Direct booking link & context sent",
      },
    ],
  },
  {
    key: "lead",
    label: "Lead System",
    incomingTitle: "Inbound Signal",
    incomingDetail: "New inquiry from Northstar Operations received via web.",
    hubAction: "Enrich & Score Fit",
    outcomes: [
      {
        step: "01",
        title: "Record Normalized",
        detail: "Company metadata cleaned & deduplicated",
      },
      {
        step: "02",
        title: "Priority Scored",
        detail: "Classified Tier A against ICP rubric",
      },
      {
        step: "03",
        title: "Pipeline Updated",
        detail: "Deal stage created & owner notified",
      },
    ],
  },
];

export function HeroInteractiveFlow() {
  const [selectedKey, setSelectedKey] = useState<ChannelKey>("voice");
  const [activeOutcomeIdx, setActiveOutcomeIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scenario = scenarios.find((s) => s.key === selectedKey) ?? scenarios[0];

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveOutcomeIdx((prev) => (prev + 1) % 3);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, selectedKey]);

  const handleSelectScenario = (key: ChannelKey) => {
    setSelectedKey(key);
    setActiveOutcomeIdx(0);
    setPaused(false);
  };

  return (
    <div
      className="relative border border-[#24242C] bg-[#101014]/90 p-5 shadow-2xl shadow-black/70 sm:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle violet top edge line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/70 to-transparent"
      />

      {/* Minimal scenario switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] pb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-q-pulse absolute inline-flex h-full w-full bg-[#8B2CFF]" />
            <span className="relative inline-flex h-2 w-2 bg-[#8B2CFF]" />
          </span>
          <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Automation Flow
          </span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Workflow preview">
          {scenarios.map((item) => {
            const active = item.key === selectedKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectScenario(item.key)}
                className={`px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#8B2CFF] text-white"
                    : "border border-[#24242C] bg-[#050505] text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Incoming signal card */}
      <div className="mt-5 border border-[#24242C] bg-[#050505] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            {selectedKey === "voice" && <PhoneCall className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />}
            {selectedKey === "chat" && <MessageSquare className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />}
            {selectedKey === "lead" && <Workflow className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />}
            <span>{scenario.incomingTitle}</span>
          </span>
          <span className="font-mono-label text-[10px] text-[#71717A]">Trigger</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white/95">{scenario.incomingDetail}</p>
      </div>

      {/* Sculptural SVG signal orchestration bridge */}
      <div className="relative my-2 flex flex-col items-center justify-center py-2" aria-hidden="true">
        <svg viewBox="0 0 420 56" className="h-14 w-full overflow-visible">
          <defs>
            <linearGradient id="qBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5B20FF" />
              <stop offset="50%" stopColor="#8B2CFF" />
              <stop offset="100%" stopColor="#5B20FF" />
            </linearGradient>
          </defs>
          {/* Vertical stem from trigger */}
          <line x1="210" y1="0" x2="210" y2="28" stroke="#24242C" strokeWidth="1.5" />
          <line
            x1="210"
            y1="0"
            x2="210"
            y2="28"
            stroke="#8B2CFF"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="animate-q-dash"
          />
          {/* Branching paths down to 3 outcome slots */}
          <path d="M210 28 C210 42, 70 36, 70 56" fill="none" stroke="#24242C" strokeWidth="1.25" />
          <path d="M210 28 L210 56" fill="none" stroke="#24242C" strokeWidth="1.25" />
          <path d="M210 28 C210 42, 350 36, 350 56" fill="none" stroke="#24242C" strokeWidth="1.25" />

          {/* Active illuminated branch */}
          <path
            d={
              activeOutcomeIdx === 0
                ? "M210 28 C210 42, 70 36, 70 56"
                : activeOutcomeIdx === 1
                  ? "M210 28 L210 56"
                  : "M210 28 C210 42, 350 36, 350 56"
            }
            fill="none"
            stroke="url(#qBridgeGrad)"
            strokeWidth="1.75"
            strokeDasharray="5 7"
            className="animate-q-dash"
          />
        </svg>

        {/* Quantalyt Core Hub badge centered on the bridge */}
        <div className="absolute top-1/2 -translate-y-1/2 inline-flex items-center gap-2 border border-[#8B2CFF]/60 bg-[#050505] px-3.5 py-1.5 shadow-lg shadow-[#8B2CFF]/10">
          <Sparkles className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
          <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-white">
            {scenario.hubAction}
          </span>
        </div>
      </div>

      {/* Three crisp outcome steps */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {scenario.outcomes.map((outcome, idx) => {
          const isActive = idx === activeOutcomeIdx;
          return (
            <button
              key={outcome.step}
              type="button"
              onClick={() => {
                setActiveOutcomeIdx(idx);
                setPaused(true);
              }}
              className={`flex flex-col items-start border p-3.5 text-left transition-all cursor-pointer ${
                isActive
                  ? "border-[#8B2CFF] bg-[#050505]"
                  : "border-[#24242C] bg-[#050505]/60 hover:border-[#A1A1AA]/40"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`font-mono-label text-[10px] ${
                    isActive ? "text-[#8B2CFF]" : "text-[#71717A]"
                  }`}
                >
                  {outcome.step}
                </span>
                <Check
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-[#8B2CFF]" : "text-[#71717A]"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-2 text-xs font-semibold text-white">{outcome.title}</span>
              <span className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                {outcome.detail}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
