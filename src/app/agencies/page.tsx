import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell, Title } from "@/components/studio/ui";
import { studioEnabled } from "@/lib/studioStatus";
import LeadForm from "./LeadForm";

const description = "Run a creator agency? Tell us how you work and book a call with Makora.";

export async function generateMetadata(): Promise<Metadata> {
  if (!(await studioEnabled())) return { title: "Page not found", robots: { index: false } };
  return {
    title: "For agencies",
    description,
    alternates: { canonical: "/agencies" },
    openGraph: { title: "For agencies", description, url: "/agencies" },
  };
}

// Topics for a call, not finished features.
const topics = [
  { title: "Your roster", text: "How you bring creators in and how you work with them today." },
  { title: "Bookings", text: "How jobs reach your creators and who confirms them." },
  { title: "Money", text: "How you invoice clients and pay creators." },
  { title: "Contracts", text: "What your clients and creators sign." },
];

export default async function AgenciesPage() {
  if (!(await studioEnabled())) notFound();

  return (
    <Shell width="max-w-[960px]">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        <section>
          <Title>
            For <em className="text-clay">agencies</em>
          </Title>
          <p className="mt-4 text-base leading-relaxed text-ink/80">Manage creators? Tell us what you need. Here is what we can talk through on a call.</p>
          <ul className="mt-6 divide-y divide-stone border-y border-stone">
            {topics.map((t) => (
              <li key={t.title} className="py-4">
                <h2 className="font-semibold text-ink">{t.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink/80">{t.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <LeadForm />
      </div>
    </Shell>
  );
}
