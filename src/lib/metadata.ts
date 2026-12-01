import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "";
  const cleaned = path.trim().replace(/\/+$/, "").toLowerCase();
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogType = "website",
}: BuildMetadataOptions): Metadata {
  const normalizedPath = normalizePath(path);
  const canonicalUrl = `${siteConfig.url}${normalizedPath}`;
  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    alternates: noIndex
      ? undefined
      : {
          canonical: canonicalUrl,
        },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: ogType,
      locale: "en_US",
      images: [
        {
          url: `${siteConfig.url}/brand/quantalyt-og.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — AI Automation & Web Development Agency`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}/brand/quantalyt-og.png`],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}
