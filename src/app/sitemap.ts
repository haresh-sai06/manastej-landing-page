import type { MetadataRoute } from "next";

const base = "https://www.manastej.com";
const routes = ["", "/features", "/for-teams", "/therapists", "/individuals", "/privacy", "/team"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
