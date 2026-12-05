import type { SitePage } from "@/content/html";

/** Existing marketing URLs stay stable; Blog is new. */
export const PAGE_PATH: Record<SitePage, string> = {
  Home: "/",
  "For HR": "/for-teams",
  Wellness: "/individuals",
  Therapists: "/therapists",
  Privacy: "/privacy",
  Team: "/team",
  Blog: "/blog",
};

export const PATH_PAGE: Record<string, SitePage> = {
  "/": "Home",
  "/for-teams": "For HR",
  "/individuals": "Wellness",
  "/therapists": "Therapists",
  "/privacy": "Privacy",
  "/team": "Team",
  "/blog": "Blog",
};

/** Old hash-router links from the source HTML, plus /features from the previous site. */
export const HASH_REDIRECT: Record<string, string> = {
  Home: "/",
  "For HR": "/for-teams",
  Wellness: "/individuals",
  Therapists: "/therapists",
  Privacy: "/privacy",
  Team: "/team",
  Blog: "/blog",
};
