import { cv } from "@/content";
import { profile, publishedOn, siteUrl, updatedOn, workSites, type Locale } from "@/lib/site";

export function structuredData(locale: Locale) {
  const content = cv[locale];
  const origin = siteUrl();
  const pageUrl = `${origin}/${locale}`;
  const personId = `${origin}/#person`;
  const skills = content.skillGroups.flatMap((group) => group.items);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: profile.name,
        description: content.meta.description,
        inLanguage: ["pl-PL", "en"],
        publisher: { "@id": personId },
        significantLink: [workSites.zw.url, workSites.bwd.url],
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: locale === "pl" ? "pl-PL" : "en",
        dateCreated: publishedOn,
        dateModified: updatedOn,
        isPartOf: { "@id": `${origin}/#website` },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        primaryImageOfPage: `${origin}${profile.portrait}`,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: profile.givenName,
        familyName: profile.familyName,
        jobTitle: profile.jobTitle,
        description: content.meta.description,
        url: pageUrl,
        image: `${origin}${profile.portrait}`,
        email: profile.email,
        telephone: "+48-690-884-961",
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Rzeszów",
            addressCountry: "PL",
          },
          {
            "@type": "PostalAddress",
            addressLocality: "Kraków",
            addressCountry: "PL",
          },
        ],
        worksFor: {
          "@type": "Organization",
          name: "Złote Wynajmy",
          url: workSites.zw.url,
        },
        brand: {
          "@type": "Organization",
          name: "Bartosz Wilk Development",
          url: workSites.bwd.url,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: content.education.school,
        },
        knowsLanguage: ["pl", "en"],
        knowsAbout: skills,
        hasOccupation: {
          "@type": "Occupation",
          name: profile.jobTitle,
          skills: "Angular, TypeScript, RxJS, React, Next.js",
          experienceRequirements: "7+ years",
        },
        sameAs: [profile.linkedin],
      },
    ],
  };
}
