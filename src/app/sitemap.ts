import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  const lastModified = new Date("2026-11-25");

  return [
    {
      url: `${url}/pl`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          pl: `${url}/pl`,
          en: `${url}/en`,
        },
      },
    },
    {
      url: `${url}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          pl: `${url}/pl`,
          en: `${url}/en`,
        },
      },
    },
  ];
}
