interface AnswerSummaryBoxProps {
  label?: string;
  summary: string;
}

/**
 * Concise 40-60 word answer-first summary block structured for human clarity
 * and Generative Engine Optimization (GEO) extraction.
 */
export function AnswerSummaryBox({
  label = "Direct Summary · What Quantalyt Builds & Who It Serves",
  summary,
}: AnswerSummaryBoxProps) {
  return (
    <aside
      aria-label="Executive overview"
      className="relative border border-[#8B2CFF]/45 bg-[#101014]/95 p-5 sm:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B2CFF] to-transparent"
      />
      <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#C79AFF]">
        {label}
      </p>
      <p className="mt-2.5 text-base leading-relaxed text-white/95">{summary}</p>
    </aside>
  );
}
