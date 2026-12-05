import type { MetadataRoute } from "next";

const base = "https://www.manastej.com";
const routes = ["", "/for-teams", "/therapists", "/individuals", "/privacy", "/team", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 }));
}
