import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Pages behind a private token are not cached, indexed or passed on as a referrer.
  async headers() {
    const headers = [
      { key: "Cache-Control", value: "no-store" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ];
    return ["/pay/:token", "/sign/:token", "/book/request/:token"].map((source) => ({ source, headers }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
