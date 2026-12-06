import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const MODES = [
  {
    n: "01",
    img: "shoot-dinner",
    alt: "Friends laughing around a candlelit dinner table.",
    title: "For me",
    price: "from $45",
    body: "They shoot it. You get edited photos the same night.",
  },
  {
    n: "02",
    img: "creator-2",
    alt: "A creator holding a gimbal-mounted phone to film.",
    title: "With me",
    price: "from $40",
    body: "Make a Reel together. They direct, film and cut it.",
  },
  {
    n: "03",
    img: "shoot-cafe",
    alt: "Two people looking at a phone together over a beer.",
    title: "Teach me",
    price: "from $30",
    body: "Learn light, angles and editing on your own phone.",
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
            <p className="max-w-[380px] text-[17px] leading-normal text-muted">
              Every session is one hour or less, nearby, and paid through Makora.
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
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-[13px] font-medium text-muted">{m.n}</span>
                    <h3 className="font-serif text-[24px] leading-[1.2] text-ink md:text-[26px]">
                      {m.title}
                    </h3>
                    <span className="ml-auto text-[13px] font-semibold text-brand">{m.price}</span>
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
