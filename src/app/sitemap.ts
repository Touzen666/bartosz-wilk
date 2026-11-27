import type { MetadataRoute } from "next";
import { siteUrl, updatedOn } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  const lastModified = new Date(updatedOn);
  const languages = {
    pl: `${url}/pl`,
    en: `${url}/en`,
    "x-default": `${url}/pl`,
  };

  return [
    {
      url: `${url}/pl`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${url}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
