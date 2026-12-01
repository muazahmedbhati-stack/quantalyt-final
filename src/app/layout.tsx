import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ConsentProvider } from "@/components/privacy/ConsentProvider";
import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { AnalyticsGate } from "@/components/privacy/AnalyticsGate";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Quantalyt — AI Automation Agency & Technology Studio",
    template: "%s | Quantalyt",
  },
  description:
    "Quantalyt builds AI voice agents, intelligent chatbots, lead generation systems, and custom AI tools engineered for measurable business outcomes.",
  applicationName: "Quantalyt",
  openGraph: {
    title: "Quantalyt — AI Automation Agency & Technology Studio",
    description:
      "Voice agents, intelligent chatbots, and automation systems designed to turn opportunities into measurable business outcomes.",
    url: siteConfig.url,
    siteName: "Quantalyt",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/brand/quantalyt-og.png",
        width: 1200,
        height: 630,
        alt: "Quantalyt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantalyt — AI Automation Agency & Technology Studio",
    description:
      "Voice agents, intelligent chatbots, and automation systems designed to turn opportunities into measurable business outcomes.",
    images: ["/brand/quantalyt-og.png"],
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
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.positioning,
    logo: `${siteConfig.url}/brand/quantalyt-q.png`,
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-dvh bg-[#050505] text-white antialiased selection:bg-[#8B2CFF]/35">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ConsentProvider>
          <AnalyticsGate />
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CookieConsentBanner />
        </ConsentProvider>
      </body>
    </html>
  );
}
