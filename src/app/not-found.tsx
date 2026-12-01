import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuantalytLogo } from "@/components/brand/QuantalytLogo";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Page Not Found | Quantalyt",
  description: "The requested Quantalyt page does not exist or may have moved. Explore our AI automation and web engineering hubs.",
  path: "/404",
  noIndex: true,
});

const recoveryLinks = [
  { label: "AI Automation Agency", href: "/services/ai-automation-agency" },
  { label: "Web Development Agency", href: "/services/web-development-agency" },
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "Pakistan & Global Locations", href: "/locations" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Quantalyt AI Lab", href: "/ai-lab" },
  { label: "Contact & Booking", href: "/contact" },
] as const;

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="q-radial-stage pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="relative mb-10 flex h-32 w-32 items-center justify-center border border-[#24242C] bg-[#101014]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,44,255,0.22),transparent_70%)]"
          />
          <QuantalytLogo variant="symbol" size="lg" className="relative h-20 w-20" />
        </div>

        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#8B2CFF]">
          Error 404 — Route Unavailable
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Looks Like You&apos;ve Reached a Dead End.
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-[#A1A1AA]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Use the links below
          to jump directly to our core engineering hubs.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="q-btn-primary inline-flex min-h-12 items-center justify-center bg-[#8B2CFF] px-6 text-sm font-medium text-white hover:bg-[#5B20FF]"
          >
            Return to Quantalyt Home
          </Link>
          <Link
            href="/services"
            className="q-btn-secondary inline-flex min-h-12 items-center justify-center gap-2 border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white hover:border-[#A1A1AA]"
          >
            <span>Explore AI &amp; Web Services</span>
            <ArrowRight className="h-4 w-4 text-[#8B2CFF]" aria-hidden="true" />
          </Link>
        </div>

        <nav
          aria-label="Helpful navigation links"
          className="mt-10 flex flex-wrap justify-center gap-2 border-t border-[#24242C] pt-8"
        >
          {recoveryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-12 items-center border border-[#24242C] bg-[#101014] px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B2CFF] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
