import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { cv } from "@/content";
import { isIndexable, isLocale, profile, siteUrl } from "@/lib/site";
import "../globals.css";

const display = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display-family",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-family",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono-family",
  display: "swap",
});

export function generateStaticParams() {
  return [{ locale: "pl" }, { locale: "en" }];
}

export const viewport: Viewport = {
  themeColor: "#141311",
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = cv[locale];
  const indexable = isIndexable();

  return {
    metadataBase: new URL(siteUrl()),
    title: { absolute: content.meta.title },
    description: content.meta.description,
    keywords: content.meta.keywords,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    referrer: "origin-when-cross-origin",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        pl: "/pl",
        en: "/en",
        "x-default": "/pl",
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: `/${locale}`,
      siteName: profile.name,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      alternateLocale: locale === "pl" ? ["en_US"] : ["pl_PL"],
      type: "profile",
      firstName: profile.givenName,
      lastName: profile.familyName,
      username: "bartosz-wilk",
      images: [
        {
          url: `/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: content.meta.portraitAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: [`/${locale}/opengraph-image`],
    },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = isLocale(locale) ? locale : "pl";

  return (
    <html
      lang={lang}
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
