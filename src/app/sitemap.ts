import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";
import { projectDetails } from "@/data/projectDetails";

/**
 * Only the routes that are actually indexable.
 *
 * The homepage's section links (#about, #work, …) are in-page anchors, not
 * separate URLs, so listing them here would just be duplicate entries. `/v1`
 * and `/avengers` are both `noindex` — a sitemap entry would ask Google to
 * index exactly what their own robots tag refuses.
 */
const sitemap = (): MetadataRoute.Sitemap => {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/design`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...projectDetails.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
};

export default sitemap;
