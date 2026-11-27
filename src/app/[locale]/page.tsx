import { notFound } from "next/navigation";
import { CvView } from "@/components/cv-view";
import { cv } from "@/content";
import { structuredData } from "@/lib/structured-data";
import { isLocale } from "@/lib/site";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = cv[locale];
  const jsonLd = structuredData(locale);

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
