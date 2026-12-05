import type { SitePage } from "@/content/html";

export const PAGE_PATH: Record<SitePage, string> = {
  Home: "/",
  Wellness: "/wellness",
  "For HR": "/for-hr",
  Therapists: "/therapists",
  Team: "/team",
  Blog: "/blog",
};

export const PATH_PAGE: Record<string, SitePage> = {
  "/": "Home",
  "/wellness": "Wellness",
  "/for-hr": "For HR",
  "/therapists": "Therapists",
  "/team": "Team",
  "/blog": "Blog",
};

/** Source hash-router page names → real routes. */
export const HASH_REDIRECT: Record<string, string> = {
  Home: "/",
  Wellness: "/wellness",
  "For HR": "/for-hr",
  Therapists: "/therapists",
  Team: "/team",
  Blog: "/blog",
};

/** In-page anchors that live on a specific source page. */
export const HASH_ANCHOR: Record<string, string> = {
  "wl-join": "/wellness#wl-join",
  "wl-who": "/wellness#wl-who",
  energy: "/wellness#energy",
  "th-apply": "/therapists#th-apply",
  "th-psy": "/therapists#th-psy",
  "th-what": "/therapists#th-what",
  "hr-how": "/for-hr#hr-how",
  "hr-demo": "/for-hr#hr-demo",
  capcard: "/for-hr#capcard",
  "blog-art": "/blog#blog-art",
};
