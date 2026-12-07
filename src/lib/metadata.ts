import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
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
  keywords = [],
  noIndex = false,
  ogType = "website",
}: BuildMetadataOptions): Metadata {
  const normalizedPath = normalizePath(path);
  const canonicalUrl = `${siteConfig.url}${normalizedPath}`;
  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;
  const ogImageUrl = `${siteConfig.url}${siteConfig.ogImagePath}`;

  const mergedKeywords = Array.from(
    new Set([...keywords, ...siteConfig.seo.globalKeywords])
  );

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords: mergedKeywords,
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
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${siteConfig.name} — Web Development & AI Automation Agency`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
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
