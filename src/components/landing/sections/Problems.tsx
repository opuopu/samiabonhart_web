import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const CARDS = [
  {
    img: "shoot-dinner",
    alt: "Friends laughing around a candlelit dinner table.",
    label: "Dinner tonight",
    title: "Nobody to take your picture.",
    body: "Book a creator nearby who will direct you and capture your best content.",
    bg: "bg-marigold",
  },
  {
    img: "shoot-street",
    alt: "A creator filming a group dancing in front of a sandstone arcade.",
    label: "The hottest trend",
    title: "You can’t pull off the transition.",
    body: "Learn it hands-on from someone who’s already done it a hundred times.",
    bg: "bg-blush",
  },
  {
    img: "creator-5",
    alt: "A creator with braids filming herself on a phone gimbal.",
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
                You want to make content.
                <br className="hidden sm:block" />{" "}
                <em className="text-brand">You just need a hand.</em>
              </h2>
            </div>
            <p className="max-w-[380px] text-[17px] leading-normal text-muted">
              Everyone has a moment where the idea is there and the help isn’t. That’s what Makora
              is for.
            </p>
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
                      className="object-cover"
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
