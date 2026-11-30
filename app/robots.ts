import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://www.sree14hari.me/sitemap.xml",
    host: "https://www.sree14hari.me",
  };
}
