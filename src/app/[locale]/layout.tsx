import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { cv } from "@/content";
import { isLocale, profile, siteUrl } from "@/lib/site";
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

  return {
    metadataBase: new URL(siteUrl()),
    title: content.meta.title,
    description: content.meta.description,
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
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
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
    },
    robots: { index: true, follow: true },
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
