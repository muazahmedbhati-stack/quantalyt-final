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

const normalizeWhatsappUrl = (value: string | undefined): string | null => {
  const digits = value?.replace(/[^\d]/g, "");
  if (!digits || digits.length < 7) return null;
  const text = encodeURIComponent(
    "Hi Quantalyt, I'd like to discuss a custom AI automation or web development project."
  );
  return `https://wa.me/${digits}?text=${text}`;
};

export const siteConfig = {
  name: "Quantalyt",
  legalDisplayName: "Quantalyt",
  tagline: "Intelligence. Automation. Growth.",
  positioning:
    "AI automation and custom web development agency serving businesses across Pakistan and global markets with Next.js engineering, AI voice agents, chatbots, and workflow automation.",
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://quantalyt.com",
  availabilityText: "Available for select Pakistan & global projects.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || null,
  whatsappUrl: normalizeWhatsappUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  bookingUrl: normalizeUrl(process.env.NEXT_PUBLIC_BOOKING_URL),
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || null,
  copyright: "© 2026 Quantalyt. All rights reserved.",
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
