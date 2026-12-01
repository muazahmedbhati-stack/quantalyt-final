import { siteConfig } from "@/config/site";

/**
 * Floating site-wide "WhatsApp Me" conversion button anchored bottom-left
 * so it never overlaps the bottom-right cookie consent banner on desktop.
 */
export function WhatsAppFloatButton() {
  if (!siteConfig.whatsappUrl) return null;

  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp Me on ${siteConfig.whatsappNumber}`}
      className="group fixed bottom-4 left-4 z-40 inline-flex min-h-12 items-center gap-2.5 border border-[#24242C] bg-[#101014]/95 px-4 py-2.5 text-xs font-medium text-white shadow-[0_14px_38px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#25D366]/70 hover:shadow-[0_14px_34px_-10px_rgba(37,211,102,0.32)] active:scale-[0.98] sm:bottom-6 sm:left-6"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="animate-q-pulse absolute inline-flex h-full w-full bg-[#25D366]" />
        <span className="relative inline-flex h-2.5 w-2.5 bg-[#25D366]" />
      </span>
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0 text-[#25D366] transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span>WhatsApp Me</span>
    </a>
  );
}
