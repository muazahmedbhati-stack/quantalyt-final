"use client";

import { useEffect, useState } from "react";
import { Check, MessageSquare, Pause, PhoneCall, Play, Sparkles, Workflow } from "lucide-react";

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

const branchPaths = [
  "M210 28 C210 42, 70 36, 70 56",
  "M210 28 L210 56",
  "M210 28 C210 42, 350 36, 350 56",
] as const;

export function HeroInteractiveFlow() {
  const [selectedKey, setSelectedKey] = useState<ChannelKey>("voice");
  const [activeOutcomeIdx, setActiveOutcomeIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const isPaused = hoverPaused || manualPaused;
  const scenario = scenarios.find((s) => s.key === selectedKey) ?? scenarios[0];
  const activeBranchPath = branchPaths[activeOutcomeIdx] ?? branchPaths[0];

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveOutcomeIdx((prev) => (prev + 1) % 3);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedKey]);

  const handleSelectScenario = (key: ChannelKey) => {
    setSelectedKey(key);
    setActiveOutcomeIdx(0);
    setManualPaused(false);
  };

  return (
    <div
      className="relative border border-[#24242C] bg-[#101014]/95 p-5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-6"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      {/* Violet top specular hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF]/80 to-transparent"
      />

      {/* Ambient internal spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_0%,rgba(139,44,255,0.08),transparent_70%)]"
      />

      {/* Header & scenario switcher */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span
              className={`absolute inline-flex h-full w-full bg-[#8B2CFF] ${
                isPaused ? "opacity-50" : "animate-q-pulse"
              }`}
            />
            <span className="relative inline-flex h-2 w-2 bg-[#8B2CFF]" />
          </span>
          <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Automation Flow
          </span>
          <button
            type="button"
            onClick={() => {
              if (isPaused) {
                setManualPaused(false);
                setHoverPaused(false);
              } else {
                setManualPaused(true);
              }
            }}
            aria-label={isPaused ? "Resume auto-cycling" : "Pause auto-cycling"}
            className="inline-flex items-center gap-1 border border-[#24242C] bg-[#050505] px-1.5 py-0.5 font-mono-label text-[9px] uppercase tracking-wider text-[#71717A] transition-colors hover:border-[#8B2CFF]/60 hover:text-white cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="h-2.5 w-2.5 text-[#8B2CFF]" aria-hidden="true" />
                <span>Paused</span>
              </>
            ) : (
              <>
                <Pause className="h-2.5 w-2.5 text-[#8B2CFF]" aria-hidden="true" />
                <span>Live</span>
              </>
            )}
          </button>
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
                className={`px-2.5 py-1 text-[11px] font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#8B2CFF] text-white shadow-[0_0_18px_-4px_rgba(139,44,255,0.65)]"
                    : "border border-[#24242C] bg-[#050505] text-[#A1A1AA] hover:border-[#A1A1AA]/40 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated scenario body */}
      <div key={selectedKey} className="animate-q-panel-swap relative">
        {/* Incoming signal card */}
        <div className="mt-5 border border-[#24242C] bg-[#050505] p-4 transition-colors duration-300">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              {selectedKey === "voice" && (
                <PhoneCall className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
              )}
              {selectedKey === "chat" && (
                <MessageSquare className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
              )}
              {selectedKey === "lead" && (
                <Workflow className="h-3.5 w-3.5 text-[#8B2CFF]" aria-hidden="true" />
              )}
              <span>{scenario.incomingTitle}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#71717A]">
              <span className="h-1.5 w-1.5 bg-[#8B2CFF]/80 animate-q-pulse" aria-hidden="true" />
              <span>Trigger</span>
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-white/95">{scenario.incomingDetail}</p>
        </div>

        {/* Sculptural SVG signal orchestration bridge */}
        <div className="relative my-2 flex flex-col items-center justify-center py-2" aria-hidden="true">
          <svg viewBox="0 0 420 56" className="h-14 w-full overflow-visible">
            <defs>
              <linearGradient id="qBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5B20FF" />
                <stop offset="50%" stopColor="#C79AFF" />
                <stop offset="100%" stopColor="#5B20FF" />
              </linearGradient>
            </defs>

            {/* Vertical stem */}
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

            {/* Traveling stem pulse */}
            <circle r="2.2" fill="#FFFFFF">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M210 0 L210 28" />
            </circle>

            {/* Static base branches */}
            {branchPaths.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#24242C" strokeWidth="1.25" />
            ))}

            {/* Active illuminated branch + traveling packet */}
            <path
              d={activeBranchPath}
              fill="none"
              stroke="url(#qBridgeGrad)"
              strokeWidth="1.75"
              strokeDasharray="5 7"
              className="animate-q-dash"
            />
            <g key={`${selectedKey}-${activeOutcomeIdx}`}>
              <circle r="5.5" fill="#8B2CFF" opacity="0.35">
                <animateMotion dur="1.35s" repeatCount="indefinite" path={activeBranchPath} />
              </circle>
              <circle r="2.2" fill="#FFFFFF">
                <animateMotion dur="1.35s" repeatCount="indefinite" path={activeBranchPath} />
              </circle>
            </g>
          </svg>

          {/* Quantalyt Core Hub badge centered on the bridge */}
          <div className="absolute top-1/2 -translate-y-1/2 inline-flex items-center gap-2 border border-[#8B2CFF]/65 bg-[#050505] px-3.5 py-1.5 shadow-[0_0_24px_-6px_rgba(139,44,255,0.5)] transition-all duration-300">
            <Sparkles className="h-3.5 w-3.5 text-[#8B2CFF] animate-q-pulse" aria-hidden="true" />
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
                  setManualPaused(true);
                }}
                className={`relative flex flex-col items-start overflow-hidden border p-3.5 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-[#8B2CFF] bg-[#0B0B11] shadow-[0_8px_28px_-12px_rgba(139,44,255,0.55)]"
                    : "border-[#24242C] bg-[#050505]/70 hover:border-[#A1A1AA]/45 hover:bg-[#0B0B10]"
                }`}
              >
                {/* Live step timer progress hairline */}
                {isActive && (
                  <span
                    key={`progress-${selectedKey}-${activeOutcomeIdx}-${isPaused}`}
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#5B20FF] via-[#8B2CFF] to-[#D4B3FF] ${
                      isPaused ? "scale-x-100" : "animate-q-progress"
                    }`}
                  />
                )}

                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono-label text-[10px] transition-colors duration-200 ${
                      isActive ? "text-[#C79AFF]" : "text-[#71717A]"
                    }`}
                  >
                    {outcome.step}
                  </span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center border transition-all duration-200 ${
                      isActive
                        ? "border-[#8B2CFF]/70 bg-[#8B2CFF]/20 text-[#C79AFF]"
                        : "border-transparent text-[#71717A]"
                    }`}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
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
    </div>
  );
}
