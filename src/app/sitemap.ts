import type { MetadataRoute } from "next";
import { SERVICE_DETAILS } from "@/data/services";
import { NEWS } from "@/data/news";
import { SITE } from "@/config/site";

// Dùng chung SITE.url với canonical/og:url để tránh lệch domain
const BASE = SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/gioi-thieu`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/dich-vu`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/bao-gia`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/bao-gia/bao`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/tin-tuc`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/lien-he`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/quyen-va-nghia-vu`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/tiep-nhan-khieu-nai`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/chinh-sach-bao-mat`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(SERVICE_DETAILS).map(
    (slug) => ({
      url: `${BASE}/dich-vu/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const newsRoutes: MetadataRoute.Sitemap = NEWS.map((n) => ({
    url: `${BASE}/tin-tuc/${n.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...newsRoutes];
}
