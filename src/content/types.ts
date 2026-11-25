export type CvContent = {
  meta: {
    title: string;
    description: string;
  };
  kicker: string;
  degree: string;
  summary: string;
  highlights: { value: string; label: string }[];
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
  }[];
  education: {
    period: string;
    title: string;
    school: string;
  };
  languages: { name: string; level: string }[];
};
