// Server-side reads of the public API for ISR pages and the sitemap.
// Never sends cookies; the endpoints are public and return no location or contact data.
const base = process.env.NEXT_PUBLIC_API_URL;

export type PublicCreator = {
  name: string;
  handle: string;
  photo: string | null;
  bio: string;
  tags: string[];
  rating: number | null;
  sessionCount: number;
  city: string | null;
};

export type PublicCity = {
  name: string;
  slug: string;
  country: string;
  creatorCount: number;
  creators: PublicCreator[];
};

export const PUBLIC_REVALIDATE_SECONDS = 600;

async function get<T>(path: string): Promise<T | null> {
  if (!base) return null;
  try {
    const res = await fetch(`${base}/public${path}`, { next: { revalidate: PUBLIC_REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const json = (await res.json()) as { data: T };
    return json.data;
  } catch {
    return null;
  }
}

export const getPublicCreator = (handle: string) => get<PublicCreator>(`/creators/${encodeURIComponent(handle)}`);
export const getPublicCity = (slug: string) => get<PublicCity>(`/cities/${encodeURIComponent(slug)}`);
export const getPublicSitemap = () => get<{ handles: string[]; citySlugs: string[] }>("/sitemap");
