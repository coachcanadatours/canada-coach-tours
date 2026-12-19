import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LOCATIONS } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const bilingualAlternates = {
    languages: {
      "en-CA": base,
      "fr-CA": `${base}/fr`,
      "x-default": base,
    },
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: bilingualAlternates,
    },
    {
      url: `${base}/fr`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: bilingualAlternates,
    },
    { url: `${base}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/fleet`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/locations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/routes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/quote`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const fleetRoutes: MetadataRoute.Sitemap = FLEET_VEHICLES.map((v) => ({
    url: `${base}/fleet/${v.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCATIONS.map((l) => ({
    url: `${base}/locations/${l.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const intercityRoutes: MetadataRoute.Sitemap = POPULAR_ROUTES.map((r) => ({
    url: `${base}/routes/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...fleetRoutes,
    ...locationRoutes,
    ...intercityRoutes,
    ...blogRoutes,
  ];
}
