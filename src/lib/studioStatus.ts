// Whether Studio is switched on, read on the server. Any failure counts as off,
// so nothing about Studio is offered that the API would then refuse.

export async function studioEnabled(fetcher: typeof fetch = fetch): Promise<boolean> {
  const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";
  try {
    const res = await fetcher(`${api}/public/studio/status`, { next: { revalidate: 60 } } as RequestInit);
    if (!res.ok) return false;
    const json = (await res.json()) as { data?: { enabled?: unknown } } | null;
    return json?.data?.enabled === true;
  } catch {
    return false;
  }
}
