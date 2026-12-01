import { Check, Minus } from "lucide-react";
import type { ComparisonRow } from "@/data/service-hubs";

interface ComparisonTableProps {
  title: string;
  subtitle?: string;
  rows: ComparisonRow[];
}

export function ComparisonTable({ title, subtitle, rows }: ComparisonTableProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
          Engineering Benchmark
        </p>
        <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            {subtitle}
          </p>
        )}
      </div>

      <div className="overflow-x-auto border border-[#24242C] bg-[#101014]">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#24242C] bg-[#050505]">
              <th
                scope="col"
                className="px-5 py-4 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]"
              >
                Capability Dimension
              </th>
              <th
                scope="col"
                className="border-l border-[#24242C] px-5 py-4 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#C79AFF]"
              >
                Quantalyt Custom Engineering
              </th>
              <th
                scope="col"
                className="border-l border-[#24242C] px-5 py-4 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]"
              >
                Generic Template / Wrapper Agency
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#24242C]">
            {rows.map((row) => (
              <tr key={row.dimension} className="transition-colors hover:bg-[#14141A]">
                <th scope="row" className="px-5 py-4 text-sm font-semibold text-white">
                  {row.dimension}
                </th>
                <td className="border-l border-[#24242C] px-5 py-4 text-base leading-relaxed text-white/95">
                  <span className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#8B2CFF]"
                      aria-hidden="true"
                    />
                    <span>{row.quantalyt}</span>
                  </span>
                </td>
                <td className="border-l border-[#24242C] px-5 py-4 text-base leading-relaxed text-[#A1A1AA]">
                  <span className="flex items-start gap-2.5">
                    <Minus
                      className="mt-1 h-4 w-4 shrink-0 text-[#A1A1AA]/70"
                      aria-hidden="true"
                    />
                    <span>{row.generic}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
