/** Public origin of this site, used in canonical links, the sitemap and shared links. NEXT_PUBLIC_SITE_URL overrides it. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://getmakora.app" : "http://localhost:3000")).replace(/\/$/, "");

export const siteName = "Makora";
export const siteTitle = "Makora | Find Local Creators & Get Paid to Create";
export const siteDescription =
  "Discover talented creators near you or get paid for your creative skills. Connect, collaborate and earn with Makora, the local creator marketplace.";

/** Custom scheme from samiabonhart_app/app.json, used as the "Open in app" fallback. */
export const appScheme = "samiabonhartapp";
