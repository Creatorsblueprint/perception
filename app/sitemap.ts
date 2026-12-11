import type { MetadataRoute } from "next";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/services/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/who-we-support/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/process/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms/", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE.domain}/services/${service.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE.domain}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes,
  ];
}
