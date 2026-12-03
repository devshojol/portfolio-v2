import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";

/** Builds robots.txt: everything crawlable except `/api/`, with a pointer to the sitemap. */
const robots = (): MetadataRoute.Robots => {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The contact endpoint has nothing to index and should never be crawled.
        disallow: "/api/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
};

export default robots;
