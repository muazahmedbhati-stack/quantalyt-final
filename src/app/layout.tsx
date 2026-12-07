import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildRootEntityGraph } from "@/lib/schema";
import { JsonLdGraph } from "@/components/seo/JsonLdGraph";
import { ConsentProvider } from "@/components/privacy/ConsentProvider";
import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { AnalyticsGate } from "@/components/privacy/AnalyticsGate";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RuntimeSiteOverlays } from "@/components/ui/RuntimeSiteOverlays";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: "%s | Quantalyt",
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.globalKeywords],
  applicationName: "Quantalyt",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [
      { url: "/brand/quantalyt-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: "/brand/quantalyt-icon-192.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: siteConfig.gscVerification
    ? { google: siteConfig.gscVerification }
    : undefined,
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    url: siteConfig.url,
    siteName: "Quantalyt",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImagePath}`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Quantalyt — Web Development & AI Automation Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [`${siteConfig.url}${siteConfig.ogImagePath}`],
  },
  robots: {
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

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootEntityGraph = buildRootEntityGraph();

  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-dvh bg-[#050505] text-white antialiased selection:bg-[#8B2CFF]/35">
        <JsonLdGraph data={rootEntityGraph} />
        <ConsentProvider>
          <AnalyticsGate />
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <RuntimeSiteOverlays />
          <CookieConsentBanner />
        </ConsentProvider>
      </body>
    </html>
  );
}
