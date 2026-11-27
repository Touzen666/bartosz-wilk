export type WorkSiteId = "zw" | "bwd";

export type CvContent = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    portraitAlt: string;
  };
  kicker: string;
  degree: string;
  summary: string;
  highlights: { value: string; label: string }[];
  sites: { id: WorkSiteId; name: string; host?: string; description: string }[];
  ai: {
    kicker: string;
    title: string;
    lead: string;
    tools: string[];
    points: { title: string; text: string }[];
  };
  ui: {
    skip: string;
    language: string;
    profile: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
    languages: string;
    contact: string;
    current: string;
    footer: string;
    openSite: string;
  };
  skillGroups: { title: string; items: string[] }[];
  jobs: {
    period: string;
    duration: string;
    role: string;
    company?: string;
    location: string;
    contract?: string;
    stack: string[];
    current?: boolean;
    siteId?: WorkSiteId;
    points: string[];
  }[];
  projects: {
    kicker: string;
    title: string;
    period: string;
    duration: string;
    points: string[];
    technologies: string[];
    current?: boolean;
    accent?: boolean;
  }[];
  education: {
    period: string;
    title: string;
    school: string;
  };
  languages: { name: string; level: string }[];
};
