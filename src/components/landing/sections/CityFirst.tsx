import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import Icon from "../ui/Icon";

const cities = [
  { name: "Miami", note: "Open", open: true },
  { name: "New York", note: "Waiting list", open: false },
  { name: "Los Angeles", note: "Waiting list", open: false },
  { name: "London", note: "Waiting list", open: false },
];

export default function CityFirst() {
  return (
    <section id="city" className="bg-inverse py-16 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-24">
        <Reveal>
          <SectionLabel className="text-lime">Now open in Miami</SectionLabel>
          <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-cream md:text-[48px] lg:text-[56px]">
            Your city, <em className="text-lime">first.</em>
          </h2>
          <p className="mt-5 max-w-[620px] text-base leading-relaxed text-cream lg:text-lg">
            Makora starts in Miami and the area around it. Live somewhere else? Download the app and join the waiting list, and we will tell you when your city opens.
          </p>
          <div className="mt-8">
            <a
              href="#download"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-marigold px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-cream"
            >
              Get Makora
              <Icon name="arrow-right" size={18} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="rounded-xl border border-cream/15 bg-cream/5 px-5 sm:px-6">
            {cities.map((c) => (
              <li
                key={c.name}
                className="flex items-center justify-between gap-3 border-b border-cream/15 py-5"
              >
                <span className="font-serif text-2xl text-cream">{c.name}</span>
                {c.open ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1 text-[13px] text-brand">
                    <span className="size-1.5 rounded-full bg-sage" aria-hidden="true" />
                    {c.note}
                  </span>
                ) : (
                  <span className="text-[13px] text-cream">{c.note}</span>
                )}
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 py-5">
              <span className="font-serif text-2xl italic text-lime">Anywhere else</span>
              <span className="text-[13px] text-cream">Waiting list</span>
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
