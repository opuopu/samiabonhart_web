import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import LocalTime from "./LocalTime";

// BOOK-12: a booking someone shared with a friend. Safe fields only: creator first name and
// photo, date and time, city, status. The API never sends the address, price or contact details.

type Shared = {
  creator: { firstName: string; photoUrl: string | null };
  startsAt: string;
  city: string | null;
  status: string;
};

type Props = { params: Promise<{ token: string }> };

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const STATUS: Record<string, { label: string; note: string; tone: string }> = {
  REQUESTED: { label: "Requested", note: "Waiting for the creator to accept.", tone: "bg-marigold text-ink" },
  ACCEPTED: { label: "Confirmed", note: "The session is booked.", tone: "bg-sage text-ink" },
  ON_THE_WAY: { label: "Creator on the way", note: "The creator is heading to the meeting point.", tone: "bg-lime text-ink" },
  STARTED: { label: "In session", note: "The session has started.", tone: "bg-brand text-cream" },
  DELIVERED: { label: "Finished", note: "The session is done.", tone: "bg-stone text-ink" },
  RELEASED: { label: "Finished", note: "The session is done.", tone: "bg-stone text-ink" },
  DISPUTED: { label: "Finished", note: "The session is done.", tone: "bg-stone text-ink" },
  REFUNDED: { label: "Closed", note: "This booking is closed.", tone: "bg-stone text-ink" },
  DECLINED: { label: "Not happening", note: "The creator could not take this booking.", tone: "bg-blush text-ink" },
  EXPIRED: { label: "Not happening", note: "This request expired.", tone: "bg-blush text-ink" },
  CANCELLED_BY_CLIENT: { label: "Cancelled", note: "This booking was cancelled.", tone: "bg-blush text-ink" },
  CANCELLED_BY_CREATOR: { label: "Cancelled", note: "This booking was cancelled.", tone: "bg-blush text-ink" },
};

async function load(token: string): Promise<Shared | null> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  try {
    const res = await fetch(`${API}/bookings/shared/${encodeURIComponent(token)}`, { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: Shared };
    return body.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  return {
    title: "A shared booking · Makora",
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE}/b/${token}` },
  };
}

export default async function SharedBookingPage({ params }: Props) {
  const { token } = await params;
  const b = await load(token);
  if (!b) notFound();

  const s = STATUS[b.status] ?? { label: "Booking", note: "", tone: "bg-stone text-ink" };
  const initial = b.creator.firstName.charAt(0).toUpperCase();

  return (
    <>
      <Nav />
      <main className="bg-page py-12 md:py-20">
        <Container>
          <div className="mx-auto max-w-[560px]">
            <p className="text-sm text-muted">Someone shared their Makora booking with you.</p>
            <h1 className="mt-3 font-serif text-[34px] leading-[1.1] text-ink md:text-[44px]">
              A session with {b.creator.firstName}
            </h1>

            <section className="mt-8 rounded-xl bg-surface p-6 shadow-sm ring-1 ring-stone md:p-8">
              <div className="flex items-center gap-4">
                {b.creator.photoUrl ? (
                  <Image
                    src={b.creator.photoUrl}
                    alt={`${b.creator.firstName}'s photo`}
                    width={64}
                    height={64}
                    unoptimized
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full bg-brand font-serif text-2xl text-cream">
                    {initial}
                  </div>
                )}
                <div>
                  <p className="font-serif text-[22px] leading-snug text-ink">{b.creator.firstName}</p>
                  <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${s.tone}`}>{s.label}</span>
                </div>
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-md bg-sunken p-4">
                  <dt className="text-xs font-medium text-muted">When</dt>
                  <LocalTime iso={b.startsAt} />
                </div>
                <div className="rounded-md bg-sunken p-4">
                  <dt className="text-xs font-medium text-muted">City</dt>
                  <dd className="mt-1 text-base text-ink">{b.city ?? "Not shared"}</dd>
                </div>
              </dl>
              {s.note ? <p className="mt-6 text-base text-ink/80">{s.note}</p> : null}
            </section>

            <p className="mt-6 text-sm leading-relaxed text-muted">
              For safety, this page never shows the address, the price or anyone&apos;s contact details. If you are worried
              about your friend, call them first. In an emergency, call your local emergency number.
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
