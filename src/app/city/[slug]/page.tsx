import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import CreatorCard from "@/components/public/CreatorCard";
import OpenInApp from "@/components/public/OpenInApp";
import { getPublicCity } from "@/lib/publicApi";

export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = await getPublicCity(slug);
  if (!city) return { robots: { index: false } };
  const title = `Local content creators in ${city.name}`;
  const description = `Book a verified photographer, videographer or teacher in ${city.name} on Makora.`;
  return {
    title,
    description,
    alternates: { canonical: `/city/${city.slug}` },
    openGraph: { title, description, url: `/city/${city.slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = await getPublicCity(slug);
  if (!city) notFound();

  return (
    <>
      <Nav />
      <main className="bg-page py-12 md:py-20">
        <Container>
          <h1 className="font-serif text-[36px] leading-[1.1] text-ink md:text-[52px]">Creators in {city.name}</h1>
          {city.creatorCount > 0 && (
            <p className="mt-4 max-w-[640px] text-base text-muted">
              {city.creatorCount} verified {city.creatorCount === 1 ? "creator" : "creators"} you can book in {city.name}: for you, with you, or to teach you.
            </p>
          )}
          {city.creators.length > 0 ? (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {city.creators.map((c) => (
                <CreatorCard key={c.handle} creator={c} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-base text-ink/80">Creators are joining {city.name} now. Get the app to be first in line.</p>
          )}
          <OpenInApp path="" label="Open Makora" />
        </Container>
      </main>
      <Footer />
    </>
  );
}
