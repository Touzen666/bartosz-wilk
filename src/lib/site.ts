export const locales = ["pl", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const profile = {
  name: "Bartosz Wilk",
  givenName: "Bartosz",
  familyName: "Wilk",
  jobTitle: "Frontend Developer",
  phoneDisplay: "+48 690 884 961",
  phoneHref: "tel:+48690884961",
  email: "bartosz.wilk.tca@gmail.com",
  linkedin: "https://www.linkedin.com/in/bartosz-wilk-dojo",
  linkedinDisplay: "linkedin.com/in/bartosz-wilk-dojo",
  location: "Rzeszów / Kraków",
  portrait: "/bartosz-wilk.jpg",
} as const;

export const workSites = {
  zw: {
    url: "https://zlote-wynajmy.pl",
    host: "zlote-wynajmy.pl",
  },
  bwd: {
    url: "https://v2-bartosz-wilk-development.vercel.app",
    host: "v2-bartosz-wilk-development.vercel.app",
  },
} as const;

export const publishedOn = "2026-11-25";
export const updatedOn = "2026-11-26";

export function isIndexable() {
  return process.env.VERCEL_ENV !== "preview";
}

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production}`;

  const preview = process.env.VERCEL_URL?.trim();
  if (preview) return `https://${preview}`;

  return "http://localhost:3000";
}
