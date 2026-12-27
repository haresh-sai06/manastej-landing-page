import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const landingPages: Record<string, string> = {
  "/": "index",
  "/team": "team",
  "/features": "features",
  "/for-hr": "for-teams",
  "/for-teams": "for-teams",
  "/wellness": "individuals",
  "/individuals": "individuals",
  "/therapists": "therapists",
  "/blog": "blog",
};

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    async rewrites() {
      return {
        beforeFiles: Object.entries(landingPages).map(([source, page]) => ({
          source,
          destination: "/" + page + ".html",
        })),
        afterFiles: [],
        fallback: [],
      };
    },
    async redirects() {
      return [{ source: "/privacy", destination: "/", permanent: false }];
    },
  };
}
