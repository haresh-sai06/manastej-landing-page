import type { MetadataRoute } from "next";
import { PAGE_PATH } from "@/lib/routes";

const base = "https://www.manastej.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGE_PATH).map((path) => ({
    url: `${base}${path === "/" ? "/" : path}`,
    lastModified: "2026-12-06",
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
}
