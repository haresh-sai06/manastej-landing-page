import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const retired = ["/for-teams", "/individuals", "/therapists", "/team", "/blog", "/features", "/privacy"];

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep live development from replacing the production preview's assets.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    async redirects() {
      return retired.map((source) => ({ source, destination: "/", permanent: false }));
    },
  };
}
