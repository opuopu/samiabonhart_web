import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const MODES = [
  {
    n: "01",
    img: "mode-for-me-kitchen",
    pos: "object-[20%_center]",
    alt: "A creator filming two smiling friends dancing in a kitchen.",
    title: "For me",
    body: "Find a talented creator to capture content for you.",
  },
  {
    n: "02",
    img: "mode-with-me",
    pos: "object-[center_50%]",
    alt: "A phone filming two DJs live while a branded cookie is held up to the camera.",
    title: "With me",
    body: "Connect with another creator and bring your ideas to life together.",
  },
  {
    n: "03",
    img: "mode-teach-me-ring-light",
    pos: "object-[90%_center]",
    alt: "A man setting up a shot of himself on a phone mounted in a ring light.",
    title: "Teach me",
    body: "Learn from skilled creators and build your own content creation skills.",
  },
];

export default function Modes() {
  return (
    <section id="modes" className="bg-surface py-16 md:py-20 lg:py-[100px]">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel className="text-brand">Three ways to book</SectionLabel>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.015em] text-ink md:text-[44px] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-0.02em]">
                However you like to <em className="text-brand">create.</em>
              </h2>
            </div>
            <p className="max-w-[440px] text-[17px] leading-normal text-muted">
              For trips, small businesses, lifestyle content and everyday moments. Every session is one hour or less, nearby, and paid through Makora. Creators set their own rates. Examples from $30.
            </p>
          </div>
        </Reveal>
        <ul className="mt-10 flex flex-col gap-10 md:snap-x md:snap-mandatory md:flex-row md:gap-6 md:overflow-x-auto md:pb-2 lg:mt-12 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {MODES.map((m, i) => (
            <li key={m.n} className="md:w-[58%] md:shrink-0 md:snap-start lg:w-auto">
              <Reveal delay={i * 0.1}>
                <article>
                  <div className="relative aspect-[384/300] w-full overflow-hidden rounded-xl">
                    <Image
                      src={`/images/${m.img}.jpg`}
                      alt={m.alt}
                      fill
                      sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 58vw, 100vw"
                      className={`object-cover ${m.pos}`}
                    />
                  </div>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-[13px] font-medium text-muted">{m.n}</span>
                    <h3 className="font-serif text-[24px] leading-[1.2] text-ink md:text-[26px]">
                      {m.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.45] text-muted">{m.body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
