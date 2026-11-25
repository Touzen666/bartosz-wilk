import { en } from "./en";
import { pl } from "./pl";
import type { Locale } from "@/lib/site";
import type { CvContent } from "./types";

export const cv: Record<Locale, CvContent> = { pl, en };

export type { CvContent };
