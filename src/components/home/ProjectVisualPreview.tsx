import type { ProjectItem } from "@/data/projects";

function PreviewHighlights({ highlights }: { highlights: ProjectItem["previewHighlights"] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {highlights.map((item) => (
        <div
          key={item.label}
          className="border border-[#24242C] bg-[#101014] px-2.5 py-2 transition-colors duration-300 group-hover:border-[#24242C]/90 group-hover:bg-[#14141A]"
        >
          <div className="font-mono-label text-[9px] text-[#71717A]">{item.label}</div>
          <div className="mt-1 text-[11px] font-medium leading-tight text-white">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden border border-[#24242C] bg-[#050505] p-5 transition-colors duration-300 group-hover:border-[#8B2CFF]/35">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,44,255,0.14),transparent_65%)] transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between border-b border-[#24242C] pb-3">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
          {project.solutionType}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#8B2CFF]">
          <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" aria-hidden="true" />
          <span>{project.statusLabel}</span>
        </span>
      </div>

      <div className="relative mt-4">
        {project.previewVariant === "voice-dispatch" && (
          <div className="space-y-3">
            <div
              className="flex h-14 items-end gap-1.5 border border-[#24242C] bg-[#101014] px-3 py-2.5"
              aria-hidden="true"
            >
              {[25, 55, 85, 40, 92, 68, 76, 48, 88, 35, 62, 74, 42, 60].map((h, i) => (
                <div
                  key={i}
                  style={{
                    height: `${h}%`,
                    animationDelay: `${(i % 5) * -0.3}s`,
                    animationDuration: `${1.4 + (i % 4) * 0.25}s`,
                  }}
                  className={`animate-q-wave flex-1 transition-colors duration-300 ${
                    i % 3 === 0
                      ? "bg-[#8B2CFF] group-hover:bg-[#C79AFF]"
                      : "bg-[#24242C] group-hover:bg-[#5B20FF]/60"
                  }`}
                />
              ))}
            </div>
            <PreviewHighlights highlights={project.previewHighlights} />
          </div>
        )}

        {project.previewVariant === "knowledge-chat" && (
          <div className="space-y-3">
            <div className="space-y-2 border border-[#24242C] bg-[#101014] p-3" aria-hidden="true">
              <div className="flex items-center justify-between">
                <span className="h-2 w-2/3 bg-[#24242C]" />
                <span className="inline-flex items-center gap-1 font-mono-label text-[9px] text-[#8B2CFF]">
                  <span className="h-1.5 w-1.5 bg-[#8B2CFF] animate-q-pulse" />
                  <span>CITED</span>
                </span>
              </div>
              <div className="relative h-2 w-full overflow-hidden bg-[#8B2CFF]/30 transition-colors group-hover:bg-[#8B2CFF]/45">
                <span className="animate-q-scan absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </div>
              <div className="h-2 w-4/5 bg-[#24242C] transition-all duration-300 group-hover:w-11/12" />
            </div>
            <PreviewHighlights highlights={project.previewHighlights} />
          </div>
        )}

        {(project.previewVariant === "lead-pipeline" ||
          project.previewVariant === "proposal-studio") && (
          <div className="space-y-3">
            <div
              className="grid grid-cols-4 gap-1.5 border border-[#24242C] bg-[#101014] p-3"
              aria-hidden="true"
            >
              {["100%", "85%", "70%", "55%"].map((w, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="relative h-1.5 w-full overflow-hidden bg-[#24242C]">
                    <div
                      className="relative h-full overflow-hidden bg-[#8B2CFF] transition-all duration-300 group-hover:bg-[#C79AFF]"
                      style={{ width: w }}
                    >
                      <span
                        style={{ animationDelay: `${idx * 0.25}s` }}
                        className="animate-q-scan absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                    </div>
                  </div>
                  <div className="h-6 border border-[#24242C] bg-[#050505] transition-colors duration-300 group-hover:border-[#8B2CFF]/40" />
                </div>
              ))}
            </div>
            <PreviewHighlights highlights={project.previewHighlights} />
          </div>
        )}
      </div>
    </div>
  );
}
