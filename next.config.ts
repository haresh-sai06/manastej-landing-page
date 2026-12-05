import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Legacy paths that the source design does not have. New design pages are real routes.
const retired = [
  { source: "/privacy", destination: "/" },
  { source: "/features", destination: "/" },
  { source: "/for-teams", destination: "/for-hr" },
  { source: "/individuals", destination: "/wellness" },
];

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep live development from replacing the production preview's assets.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    async redirects() {
      return retired.map((r) => ({ ...r, permanent: false }));
    },
  };
}
