import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

export function ServicesShowcase() {
  const [voice, chatbot, leadGen, customTools] = servicesData;

  return (
    <section className="border-b border-[#24242C] bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#8B2CFF]">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Intelligence, Built Into Your Business.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
            >
              <span>Explore all AI &amp; web services</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#8B2CFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Staggered asymmetric editorial grid with animated micro-diagrams */}
        <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-12">
          {/* 01 — AI Voice Agents */}
          <Reveal delayMs={40} className="flex lg:col-span-7">
            <SpotlightSurface
              href={voice.href}
              className="flex w-full flex-col justify-between bg-[#050505] p-7 hover:translate-y-0 hover:bg-[#0D0D12] sm:p-9"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs text-[#8B2CFF]">{voice.index}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {voice.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                  {voice.summary}
                </p>
              </div>

              {/* Live acoustic waveform bars */}
              <div
                className="relative mt-8 flex h-12 items-end gap-1.5 border-t border-[#24242C] pt-5"
                aria-hidden="true"
              >
                {[28, 48, 82, 58, 96, 66, 86, 44, 74, 92, 52, 68, 38, 82, 60, 34].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${h}%`,
                      animationDelay: `${(i % 6) * -0.28}s`,
                      animationDuration: `${1.5 + (i % 4) * 0.25}s`,
                    }}
                    className={`animate-q-wave flex-1 transition-colors duration-300 ${
                      i % 4 === 1
                        ? "bg-[#8B2CFF] group-hover:bg-[#C79AFF]"
                        : "bg-[#24242C] group-hover:bg-[#5B20FF]/70"
                    }`}
                  />
                ))}
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* 02 — AI Chatbots */}
          <Reveal delayMs={110} className="flex lg:col-span-5">
            <SpotlightSurface
              href={chatbot.href}
              className="flex w-full flex-col justify-between bg-[#050505] p-7 hover:translate-y-0 hover:bg-[#0D0D12] sm:p-9"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs text-[#8B2CFF]">{chatbot.index}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {chatbot.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{chatbot.summary}</p>
              </div>

              {/* Grounded dialogue visual with scan highlight */}
              <div className="relative mt-8 space-y-2 border-t border-[#24242C] pt-5" aria-hidden="true">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-3/4 bg-[#1A1A22] transition-colors duration-300 group-hover:bg-[#24242C]" />
                  <span className="inline-flex items-center gap-1.5 font-mono-label text-[9px] text-[#8B2CFF]">
                    <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" />
                    <span>CITED</span>
                  </span>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden bg-[#8B2CFF]/30 transition-colors duration-300 group-hover:bg-[#8B2CFF]/50">
                  <span className="animate-q-scan absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                </div>
                <div className="h-2.5 w-2/3 bg-[#1A1A22] transition-all duration-300 group-hover:w-3/4" />
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* 03 — Lead Generation */}
          <Reveal delayMs={160} className="flex lg:col-span-5">
            <SpotlightSurface
              href={leadGen.href}
              className="flex w-full flex-col justify-between bg-[#050505] p-7 hover:translate-y-0 hover:bg-[#0D0D12] sm:p-9"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs text-[#8B2CFF]">{leadGen.index}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {leadGen.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{leadGen.summary}</p>
              </div>

              {/* Funnel progression visual */}
              <div className="relative mt-8 space-y-2.5 border-t border-[#24242C] pt-5" aria-hidden="true">
                <div className="relative h-1.5 w-full overflow-hidden bg-[#24242C]">
                  <div className="relative h-full w-4/5 overflow-hidden bg-[#8B2CFF] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-[92%]">
                    <span className="animate-q-scan absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </div>
                </div>
                <div className="flex items-center justify-between font-mono-label text-[10px] text-[#71717A]">
                  <span className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#A1A1AA]">
                    <span className="h-1 w-1 bg-[#8B2CFF]" />
                    <span>CAPTURE</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#A1A1AA]">
                    <span className="h-1 w-1 bg-[#8B2CFF]" />
                    <span>ENRICH</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" />
                    <span>CRM SYNC</span>
                  </span>
                </div>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* 04 — Custom AI Tools */}
          <Reveal delayMs={230} className="flex lg:col-span-7">
            <SpotlightSurface
              href={customTools.href}
              className="flex w-full flex-col justify-between bg-[#050505] p-7 hover:translate-y-0 hover:bg-[#0D0D12] sm:p-9"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs text-[#8B2CFF]">
                    {customTools.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {customTools.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                  {customTools.summary}
                </p>
              </div>

              {/* Live node architecture SVG with traveling signal */}
              <div className="relative mt-8 border-t border-[#24242C] pt-5" aria-hidden="true">
                <svg viewBox="0 0 420 36" className="h-9 w-full overflow-visible">
                  <line x1="20" y1="18" x2="400" y2="18" stroke="#24242C" strokeWidth="1.5" />
                  <line
                    x1="20"
                    y1="18"
                    x2="400"
                    y2="18"
                    stroke="#8B2CFF"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeDasharray="6 10"
                    className="animate-q-dash"
                  />
                  <circle r="4.5" fill="#8B2CFF" opacity="0.35">
                    <animateMotion dur="2.6s" repeatCount="indefinite" path="M20 18 L400 18" />
                  </circle>
                  <circle r="2" fill="#FFFFFF">
                    <animateMotion dur="2.6s" repeatCount="indefinite" path="M20 18 L400 18" />
                  </circle>
                  {[20, 145, 275, 400].map((cx, idx) => (
                    <rect
                      key={cx}
                      x={cx - 6}
                      y="12"
                      width="12"
                      height="12"
                      fill={idx === 1 || idx === 2 ? "#8B2CFF" : "#101014"}
                      stroke={idx === 1 || idx === 2 ? "#FFFFFF" : "#24242C"}
                      strokeWidth="1.2"
                      className="transition-colors duration-300 group-hover:stroke-[#C79AFF]"
                    />
                  ))}
                </svg>
              </div>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
