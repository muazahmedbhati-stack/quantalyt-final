import type { ProjectItem } from "@/data/projects";

function PreviewHighlights({ highlights }: { highlights: ProjectItem["previewHighlights"] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {highlights.map((item) => (
        <div key={item.label} className="border border-[#24242C] bg-[#101014] px-2.5 py-2">
          <div className="font-mono-label text-[9px] text-[#71717A]">{item.label}</div>
          <div className="mt-1 text-[11px] font-medium leading-tight text-white">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden border border-[#24242C] bg-[#050505] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,44,255,0.12),transparent_65%)]"
      />

      <div className="relative flex items-center justify-between border-b border-[#24242C] pb-3">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
          {project.solutionType}
        </span>
        <span className="font-mono-label text-[10px] text-[#8B2CFF]">
          {project.statusLabel}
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
                  style={{ height: `${h}%` }}
                  className={`flex-1 ${i % 3 === 0 ? "bg-[#8B2CFF]" : "bg-[#24242C]"}`}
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
                <span className="font-mono-label text-[9px] text-[#8B2CFF]">CITED</span>
              </div>
              <div className="h-2 w-full bg-[#8B2CFF]/30" />
              <div className="h-2 w-4/5 bg-[#24242C]" />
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
                  <div className="h-1.5 w-full bg-[#24242C]">
                    <div className="h-full bg-[#8B2CFF]" style={{ width: w }} />
                  </div>
                  <div className="h-6 border border-[#24242C] bg-[#050505]" />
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
