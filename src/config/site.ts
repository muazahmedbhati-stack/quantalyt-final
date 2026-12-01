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
  id: "linkedin" | "instagram" | "x";
  label: string;
  href: string | null;
  placeholderNote: string;
}

const normalizeUrl = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
};

export const siteConfig = {
  name: "Quantalyt",
  legalDisplayName: "Quantalyt",
  tagline: "Intelligence. Automation. Growth.",
  positioning:
    "AI technology studio engineering voice agents, chatbots, lead systems, and custom AI software.",
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://quantalyt.com",
  availabilityText: "Available for select projects.",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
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
    { label: "Work", href: "/work" },
    { label: "AI Lab", href: "/ai-lab" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socialChannels: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
      placeholderNote: "Set NEXT_PUBLIC_SOCIAL_LINKEDIN in environment configuration",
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
  ] satisfies SocialChannel[],
} as const;
