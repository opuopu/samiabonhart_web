import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import { legalPages } from "@/content/legal";
import { getLegalPage } from "@/lib/legalApi";

// Only the legal pages exist under this route; anything else is a 404.
export const dynamicParams = false;
// ISR: pages are rebuilt in the background at most once an hour.
export const revalidate = 3600;

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getLegalPage((await params).slug);
  return page ? { title: `${page.title} · Makora` } : {};
}

export default async function LegalPage({ params }: Props) {
  const page = await getLegalPage((await params).slug);
  if (!page) notFound();

  return (
    <>
      <Nav />
      <main className="bg-page py-12 md:py-20">
        <Container>
          <div className="max-w-[760px]">
          <p className="inline-block rounded-full bg-blush px-3 py-1 text-xs font-medium text-ink">
            Draft · under legal review
          </p>
          <h1 className="mt-5 font-serif text-[36px] leading-[1.1] text-ink md:text-[52px]">
            {page.title}
          </h1>
          {page.intro && <p className="mt-5 text-base leading-relaxed text-muted">{page.intro}</p>}
          <div className="mt-10 space-y-8">
            {page.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif text-[22px] leading-snug text-ink">{s.heading}</h2>
                {s.body.split(/\n{2,}/).filter(Boolean).map((para, i) => (
                  <p key={i} className="mt-2 whitespace-pre-line text-base leading-relaxed text-ink/80">{para}</p>
                ))}
              </section>
            ))}
          </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
