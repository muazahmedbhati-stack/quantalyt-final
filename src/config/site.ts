export const brandPalette = {
  pureBlack: "#050505",
  deepCharcoal: "#101014",
  electricViolet: "#8B2CFF",
  deepPurple: "#5B20FF",
  white: "#FFFFFF",
  softGrey: "#A1A1AA",
  subtleBorder: "#24242C",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialChannel {
  id: "linkedin" | "github" | "instagram" | "x" | "clutch";
  label: string;
  href: string | null;
  placeholderNote: string;
}

const normalizeUrl = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed.replace(/\/+$/, "");
  }
  return null;
};

function resolveSiteUrl(): string {
  const explicit = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit;

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, "")}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview.replace(/\/+$/, "")}`;

  return "https://quantalyt.com";
}

const DEFAULT_WHATSAPP_NUMBER = "+92 339 7444694";

const normalizeWhatsappUrl = (value: string | undefined): string | null => {
  let digits = value?.replace(/[^\d]/g, "");
  if (!digits || digits.length < 7) return null;
  if (digits.startsWith("0") && digits.length === 11) {
    digits = `92${digits.slice(1)}`;
  }
  const text = encodeURIComponent(
    "Hi Quantalyt, I'd like to discuss a custom AI automation or web development project."
  );
  return `https://wa.me/${digits}?text=${text}`;
};

const resolvedWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER;

const formatWhatsappLocal = (value: string): string => {
  const digits = value.replace(/[^\d]/g, "");
  if (digits.startsWith("92") && digits.length === 12) {
    return `0${digits.slice(2, 5)}-${digits.slice(5)}`;
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return value;
};

export const siteConfig = {
  name: "Quantalyt",
  legalDisplayName: "Quantalyt",
  tagline: "Intelligence. Automation. Growth.",
  positioning:
    "AI automation and custom web development agency serving businesses across Pakistan and global markets with Next.js engineering, AI voice agents, chatbots, and workflow automation.",
  url: resolveSiteUrl(),
  ogImagePath: "/brand/quantalyt-og-v2.png",
  availabilityText: "Available for select Pakistan & global projects.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || resolvedWhatsappNumber,
  whatsappNumber: resolvedWhatsappNumber,
  whatsappLocalNumber: formatWhatsappLocal(resolvedWhatsappNumber),
  whatsappUrl: normalizeWhatsappUrl(resolvedWhatsappNumber),
  bookingUrl: normalizeUrl(process.env.NEXT_PUBLIC_BOOKING_URL),
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || null,
  copyright: "© 2026 Quantalyt. All rights reserved.",
  seo: {
    defaultTitle: "Top Web Development & AI Automation Agency | Quantalyt",
    defaultDescription:
      "Quantalyt is a premier web development and AI automation agency engineering custom Next.js websites, SaaS platforms, AI voice agents, chatbots, and lead systems across Pakistan and global markets.",
    globalKeywords: [
      "Quantalyt",
      "top web development agency",
      "best web developers",
      "custom web development",
      "Next.js development agency",
      "React and TypeScript developers",
      "full-stack web engineering",
      "AI automation agency",
      "AI voice agents",
      "AI chatbots",
      "AI lead generation systems",
      "SaaS MVP development",
      "headless ecommerce development",
      "technical SEO web agency",
      "web development agency Pakistan",
    ],
  },
  legalPlaceholders: {
    legalEntity: "[Legal Entity Name — Owner Input Required]",
    registeredAddress: "[Registered Business Address — Owner Input Required]",
    jurisdiction: "[Governing Jurisdiction — Legal Review Required]",
    privacyContact:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
      "[Privacy Contact Email — Configure via NEXT_PUBLIC_CONTACT_EMAIL]",
    lastReviewedNote:
      "Template structured for owner completion and formal legal review prior to public launch.",
  },
  navItems: [
    { label: "Services", href: "/services" },
    { label: "Locations", href: "/locations" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "AI Lab", href: "/ai-lab" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
  socialChannels: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_LINKEDIN in environment configuration",
    },
    {
      id: "github",
      label: "GitHub",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_GITHUB),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_GITHUB in environment configuration",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_INSTAGRAM in environment configuration",
    },
    {
      id: "x",
      label: "X",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_X),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_X in environment configuration",
    },
    {
      id: "clutch",
      label: "Clutch",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_CLUTCH),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_CLUTCH in environment configuration",
    },
  ] satisfies SocialChannel[],
} as const;
