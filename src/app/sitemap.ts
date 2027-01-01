import type { MetadataRoute } from "next";
import { getPublicSitemap } from "@/lib/publicApi";
import { siteUrl } from "@/lib/site";

// Legal page slugs (src/app/[slug]).
const legalSlugs = ["terms", "privacy", "guidelines", "creator-terms", "refunds"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamic = await getPublicSitemap();
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/agencies`, changeFrequency: "monthly", priority: 0.5 },
    ...legalSlugs.map((slug) => ({ url: `${siteUrl}/${slug}`, changeFrequency: "yearly" as const, priority: 0.3 })),
    ...(dynamic?.citySlugs ?? []).map((s) => ({ url: `${siteUrl}/city/${s}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...(dynamic?.handles ?? []).map((h) => ({ url: `${siteUrl}/c/${h}`, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
