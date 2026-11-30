import type { MetadataRoute } from "next";

const BASE_URL = "https://www.sree14hari.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/projects/paperlab`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/projects/ktu-hub`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
