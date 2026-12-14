import type { Metadata } from "next";
import { Public_Sans, Libre_Bodoni } from "next/font/google";
import "./globals.css";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { ThemeInitScript } from "@/app/theme-init-script";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { GoogleAnalytics } from "@/components/consent/GoogleAnalytics";
import { SpeedInsights } from "@/components/consent/SpeedInsights";
import { OnboardingProvider } from "@/components/onboarding/OnboardingProvider";
import {
  generateOrganizationSchema,
  generateWebsiteSchema,
  getSiteUrl,
  SITE_NAME,
} from "@/lib/seo";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const libreBodoni = Libre_Bodoni({
  variable: "--font-libre-bodoni",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} - Professional Game & Hardware Reviews`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Die Plattform für detaillierte Hardware- und Game-Reviews für fundierte Kaufentscheidungen. Unabhängige Tests zu Games, Filmen und Serien.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: siteUrl }],
  keywords: [
    "Game Review",
    "Hardware Test",
    "Film Kritik",
    "Serien Review",
    "Kaufberatung",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    url: siteUrl,
    title: `${SITE_NAME} - Professional Game & Hardware Reviews`,
    description:
      "Die Plattform für detaillierte Hardware- und Game-Reviews für fundierte Kaufentscheidungen.",
    images: [
      {
        url: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
        alt: `${SITE_NAME} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    site: "@nerdiction",
    title: `${SITE_NAME} - Professional Game & Hardware Reviews`,
    description:
      "Die Plattform für detaillierte Hardware- und Game-Reviews für fundierte Kaufentscheidungen.",
    images: [`${siteUrl}/icon-512.png`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body
        className={`${publicSans.variable} ${libreBodoni.variable} antialiased min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          Zum Inhalt springen
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
        <ThemeProvider>
          <SiteFrame>{children}</SiteFrame>
        </ThemeProvider>
        <ServiceWorkerRegister />
        <GoogleAnalytics />
        <SpeedInsights />
        <CookieConsent />
        <OnboardingProvider />
      </body>
    </html>
  );
}
