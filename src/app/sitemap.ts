import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.manastej.com/",
      lastModified: "2026-12-05",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
