import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Shared booking links are private; keep them out of search.
    rules: { userAgent: "*", allow: "/", disallow: ["/b/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
