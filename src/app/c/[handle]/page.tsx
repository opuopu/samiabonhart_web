import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import { Avatar, Rating } from "@/components/public/CreatorCard";
import OpenInApp from "@/components/public/OpenInApp";
import { getPublicCreator } from "@/lib/publicApi";
import { siteUrl } from "@/lib/site";

export const revalidate = 600;

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const c = await getPublicCreator(handle);
  if (!c) return { robots: { index: false } };
  const description = c.bio ? c.bio.slice(0, 160) : `Book ${c.name}, a local content creator on Makora.`;
  const title = `${c.name}${c.city ? ` · ${c.city}` : ""}`;
  return {
    title,
    description,
    alternates: { canonical: `/c/${c.handle}` },
    openGraph: { type: "profile", title, description, url: `/c/${c.handle}`, ...(c.photo ? { images: [c.photo] } : {}) },
  };
}

export default async function CreatorPage({ params }: Props) {
  const { handle } = await params;
  const c = await getPublicCreator(handle);
  if (!c) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    url: `${siteUrl}/c/${c.handle}`,
    description: c.bio,
    ...(c.photo ? { image: c.photo } : {}),
    ...(c.city ? { homeLocation: { "@type": "City", name: c.city } } : {}),
  };

  return (
    <>
      <Nav />
      <main className="bg-page py-12 md:py-20">
        <Container>
          <div className="max-w-[760px]">
            <div className="flex items-center gap-5">
              <Avatar creator={c} size={96} />
              <div>
                <h1 className="font-serif text-[32px] leading-[1.1] text-ink md:text-[44px]">{c.name}</h1>
                <p className="mt-2 text-sm text-muted">
                  {c.city ? (
                    <Link href={`/city/${encodeURIComponent(c.city.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}`} className="hover:underline">
                      {c.city}
                    </Link>
                  ) : null}
                  {c.city ? " · " : ""}
                  <Rating creator={c} />
                  {c.rating !== null ? " · " : ""}
                  {c.sessionCount} sessions
                </p>
              </div>
            </div>
            {c.bio && <p className="mt-6 text-base leading-relaxed text-ink/80">{c.bio}</p>}
            {c.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <li key={t} className="rounded-full bg-tint px-3 py-1 text-sm text-brand">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <OpenInApp path={`c/${c.handle}`} label={`Book ${c.name} in the app`} />
          </div>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <Footer />
    </>
  );
}
