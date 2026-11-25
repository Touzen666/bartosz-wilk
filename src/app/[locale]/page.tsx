import { notFound } from "next/navigation";
import { CvView } from "@/components/cv-view";
import { cv } from "@/content";
import { isLocale, profile, siteUrl } from "@/lib/site";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = cv[locale];
  const url = `${siteUrl()}/${locale}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.jobTitle,
    email: profile.email,
    telephone: "+48690884961",
    url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rzeszów",
      addressCountry: "PL",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: content.education.school,
    },
    knowsLanguage: ["pl", "en"],
    sameAs: [profile.linkedin],
    knowsAbout: ["Angular", "TypeScript", "RxJS", "React", "Next.js"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CvView locale={locale} content={content} />
    </>
  );
}
