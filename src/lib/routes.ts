import type { SitePage } from "@/content/html";

export const PAGE_PATH: Record<SitePage, string> = {
  Home: "/",
  Privacy: "/privacy",
};

export const PATH_PAGE: Record<string, SitePage> = {
  "/": "Home",
  "/privacy": "Privacy",
};

/** Old hash-router links from the source HTML. */
export const HASH_REDIRECT: Record<string, string> = {
  Home: "/",
  "For HR": "/",
  Wellness: "/",
  Therapists: "/",
  Privacy: "/privacy",
  Team: "/",
  Blog: "/",
};
