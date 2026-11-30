import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getActiveCategories, TEMPLATE_REGISTRY } from "@/templates/registry";

export const dynamic = "force-static";

const SITE_LAST_MODIFIED = new Date("2026-11-30T04:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const categoryEntries: MetadataRoute.Sitemap = getActiveCategories().map(
    (category) => ({
      url: `${baseUrl}/danh-muc/${category.id}/`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const templateEntries: MetadataRoute.Sitemap = TEMPLATE_REGISTRY.map(
    (template) => ({
      url: `${baseUrl}/templates/${template.slug}/`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [
    {
      url: `${baseUrl}/`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoryEntries,
    ...templateEntries,
  ];
}
