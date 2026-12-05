import type { MetadataRoute } from "next";

const base = "https://www.manastej.com";
const routes = ["", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 }));
}
