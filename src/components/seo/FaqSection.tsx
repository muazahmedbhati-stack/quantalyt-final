import type { FaqItem } from "@/lib/schema";

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  faqs: FaqItem[];
}

export function FaqSection({
  eyebrow = "Frequently Asked Questions",
  heading,
  faqs,
}: FaqSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B2CFF]">
          {eyebrow}
        </p>
        <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <article
            key={faq.question}
            className="border border-[#24242C] bg-[#101014] p-6 transition-colors hover:border-[#8B2CFF]/50"
          >
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-white">
              {faq.question}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">{faq.answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
