import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/app/", "/api/"]
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/app/", "/api/"]
      }
    ],
    sitemap: "https://seek-signal.com/sitemap.xml"
  };
}
