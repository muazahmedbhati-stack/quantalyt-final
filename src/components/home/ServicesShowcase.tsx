import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
            >
              <span>Explore all services</span>
              <ArrowUpRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Staggered asymmetric editorial grid with unique visual per service */}
        <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-12">
          {/* 01 — AI Voice Agents */}
          <Link
            href={voice.href}
            className="group flex flex-col justify-between bg-[#050505] p-7 transition-colors hover:bg-[#101014] sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8B2CFF]">{voice.index}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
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

            {/* Minimal acoustic bar visual */}
            <div className="mt-8 flex h-12 items-end gap-1.5 border-t border-[#24242C] pt-5" aria-hidden="true">
              {[22, 46, 78, 54, 96, 62, 84, 40, 72, 90, 48, 66, 35, 80, 58, 30].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 transition-colors duration-300 ${
                    i % 4 === 1 ? "bg-[#8B2CFF]" : "bg-[#24242C] group-hover:bg-[#5B20FF]/65"
                  }`}
                />
              ))}
            </div>
          </Link>

          {/* 02 — AI Chatbots */}
          <Link
            href={chatbot.href}
            className="group flex flex-col justify-between bg-[#050505] p-7 transition-colors hover:bg-[#101014] sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8B2CFF]">{chatbot.index}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                {chatbot.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{chatbot.summary}</p>
            </div>

            {/* Grounded dialogue visual */}
            <div className="mt-8 space-y-2 border-t border-[#24242C] pt-5" aria-hidden="true">
              <div className="h-2.5 w-3/4 bg-[#1A1A22]" />
              <div className="h-2.5 w-full bg-[#8B2CFF]/35 transition-colors group-hover:bg-[#8B2CFF]/55" />
              <div className="h-2.5 w-2/3 bg-[#1A1A22]" />
            </div>
          </Link>

          {/* 03 — Lead Generation */}
          <Link
            href={leadGen.href}
            className="group flex flex-col justify-between bg-[#050505] p-7 transition-colors hover:bg-[#101014] sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8B2CFF]">{leadGen.index}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                {leadGen.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{leadGen.summary}</p>
            </div>

            {/* Funnel progression visual */}
            <div className="mt-8 space-y-2 border-t border-[#24242C] pt-5" aria-hidden="true">
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-full bg-[#24242C]">
                  <div className="h-full w-4/5 bg-[#8B2CFF]" />
                </div>
              </div>
              <div className="flex items-center justify-between font-mono-label text-[10px] text-[#71717A]">
                <span>CAPTURE</span>
                <span>ENRICH</span>
                <span className="text-white">CRM SYNC</span>
              </div>
            </div>
          </Link>

          {/* 04 — Custom AI Tools */}
          <Link
            href={customTools.href}
            className="group flex flex-col justify-between bg-[#050505] p-7 transition-colors hover:bg-[#101014] sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8B2CFF]">
                  {customTools.index}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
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

            {/* Minimal node architecture SVG */}
            <div className="mt-8 border-t border-[#24242C] pt-5" aria-hidden="true">
              <svg viewBox="0 0 420 36" className="h-9 w-full">
                <line x1="20" y1="18" x2="400" y2="18" stroke="#24242C" strokeWidth="1.5" />
                <line
                  x1="20"
                  y1="18"
                  x2="400"
                  y2="18"
                  stroke="#8B2CFF"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                  className="animate-q-dash"
                />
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
                  />
                ))}
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
