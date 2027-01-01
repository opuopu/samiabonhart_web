import type { Metadata } from "next";

// For pages behind a private token: not indexed, no canonical address and no referrer.
export const privateMetadata = (title: string): Metadata => ({
  title,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
  alternates: {},
});
