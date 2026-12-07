/** Public origin of this site. Set NEXT_PUBLIC_SITE_URL in each environment. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteName = "Makora";
export const siteDescription =
  "Need someone to take your pic tonight? Creators near you can shoot it, film it, or teach you how.";

/** Custom scheme from samiabonhart_app/app.json, used as the "Open in app" fallback. */
export const appScheme = "samiabonhartapp";
