import type { SitePage } from "@/content/html";

export const PAGE_PATH: Record<SitePage, string> = {
  Home: "/",
  Wellness: "/individuals",
  "For HR": "/for-teams",
  Therapists: "/therapists",
  Team: "/team",
  Blog: "/blog",
  Article: "/blog/im-just-tired",
  App: "/app",
};

export const PATH_PAGE: Record<string, SitePage> = {
  "/": "Home",
  "/individuals": "Wellness",
  "/wellness": "Wellness",
  "/for-teams": "For HR",
  "/for-hr": "For HR",
  "/therapists": "Therapists",
  "/team": "Team",
  "/blog": "Blog",
  "/blog/im-just-tired": "Article",
  "/app": "App",
};

/** Source hash-router page names → real routes. */
export const HASH_REDIRECT: Record<string, string> = {
  Home: "/",
  Wellness: "/individuals",
  "For HR": "/for-teams",
  Therapists: "/therapists",
  Team: "/team",
  Blog: "/blog",
  Article: "/blog/im-just-tired",
  App: "/app",
};

/** In-page anchors that live on a specific source page. */
export const HASH_ANCHOR: Record<string, string> = {
  "wl-join": "/individuals#wl-join",
  "wl-who": "/individuals#wl-who",
  energy: "/individuals#energy",
  "th-apply": "/therapists#th-apply",
  "th-psy": "/therapists#th-psy",
  "th-what": "/therapists#th-what",
  "hr-how": "/for-teams#hr-how",
  "hr-demo": "/for-teams#hr-demo",
  capcard: "/for-teams#capcard",
  "blog-art": "/blog/im-just-tired",
};
