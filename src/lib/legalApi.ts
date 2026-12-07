import { legalPages, type LegalPage, type LegalSlug } from "@/content/legal";

const API = process.env.NEXT_PUBLIC_API_URL;

/** Splits markdown into an intro and sections. A section starts at a "## " heading. */
export function parseLegalMarkdown(title: string, md: string): LegalPage {
  const parts = md.replace(/\r\n/g, "\n").split(/^## /m);
  const intro = parts[0].trim();
  const sections = parts.slice(1).map((chunk) => {
    const [heading, ...rest] = chunk.split("\n");
    return { heading: heading.trim(), body: rest.join("\n").trim() };
  });
  return { title, intro, sections };
}

/** Loads a legal page from the API (revalidated hourly). Any failure falls back to the bundled text. */
export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  const fallback = legalPages[slug as LegalSlug] ?? null;
  if (!API) return fallback;
  try {
    const res = await fetch(`${API}/content/legal/${encodeURIComponent(slug)}`, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback;
    const json = (await res.json()) as { data?: { title?: string; body?: string } };
    if (!json.data?.title || !json.data.body) return fallback;
    return parseLegalMarkdown(json.data.title, json.data.body);
  } catch {
    return fallback;
  }
}
