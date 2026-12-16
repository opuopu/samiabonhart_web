import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const CARDS = [
  {
    img: "problem-cafe-selfie",
    pos: "object-[center_15%]",
    alt: "Two friends laughing outside a café, stuck taking a selfie at arm’s length.",
    label: "Dinner tonight",
    title: "Nobody to take your picture.",
    body: "Book a creator nearby who will direct you and capture your best content.",
    bg: "bg-marigold",
  },
  {
    img: "problem-elevator-trend",
    pos: "object-[center_55%]",
    alt: "A group of friends posing for a mirror video in a hotel lift.",
    label: "The hottest trend",
    title: "You can’t pull off the transition.",
    body: "Learn it hands-on from someone who’s already done it a hundred times.",
    bg: "bg-blush",
  },
  {
    img: "problem-viral-look",
    pos: "object-[center_40%]",
    alt: "A man with bold orange eye make-up posing while several phones film him.",
    label: "You keep posting",
    title: "Nothing is going viral.",
    body: "Get hooks, formats and a plan from a creator who knows what works.",
    bg: "bg-lime",
  },
];

export default function Problems() {
  return (
    <section id="problems" className="bg-page py-16 md:py-20 lg:py-[100px]">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel className="text-brand">We’ve all been there</SectionLabel>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.015em] text-ink md:text-[44px] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-0.02em]">
                Creating together
                <br className="hidden sm:block" />{" "}
                <em className="text-brand">just got easier.</em>
              </h2>
            </div>
            <div className="max-w-[520px] space-y-3 text-[17px] leading-normal text-muted">
              <p>
                Makora connects people who need content with talented people who know how to create
                it.
              </p>
              <p>
                Whether you’re looking for someone to capture your moments, collaborate on content
                or help you sharpen your creative skills, Makora brings the right people together.
              </p>
              <p>
                And if creating content is your thing, Makora gives you an opportunity to get paid
                for it.
              </p>
            </div>
          </div>
        </Reveal>
        <ul className="mt-10 flex flex-col gap-4 md:snap-x md:snap-mandatory md:flex-row md:overflow-x-auto md:pb-2 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 lg:mt-12">
          {CARDS.map((c, i) => (
            <li
              key={c.img}
              className="md:w-[58%] md:shrink-0 md:snap-start lg:w-auto"
            >
              <Reveal delay={i * 0.1} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-xl">
                  <div className="relative aspect-[384/300] w-full">
                    <Image
                      src={`/images/${c.img}.jpg`}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 58vw, 100vw"
                      className={`object-cover ${c.pos}`}
                    />
                  </div>
                  <div className={`flex-1 p-6 text-ink ${c.bg}`}>
                    <SectionLabel className="text-ink">{c.label}</SectionLabel>
                    <h3 className="mt-3 font-serif text-[24px] leading-[1.15] tracking-[-0.01em] md:text-[26px]">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.45]">{c.body}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
