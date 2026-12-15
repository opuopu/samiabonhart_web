import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const steps = [
  {
    title: "Pick a goal and a creator",
    body: "See real work, reviews, distance and the price before you tap. Everyone is ID-verified.",
  },
  {
    title: "Request a time",
    body: "Choose now or pick a time, and a public meeting spot. If the creator doesn’t accept in time, you’re not charged.",
  },
  {
    title: "Create together",
    body: "Meet, shoot, learn. Approve the photos and the creator gets paid. 90% goes to them.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-surface py-16 md:py-24">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-24">
        <Reveal>
          <SectionLabel className="text-brand">How it works</SectionLabel>
          <h2 className="mt-4 font-serif text-[34px] leading-[1.1] text-ink md:text-[40px] lg:text-[48px]">
            Booked in minutes, <em className="text-brand">made in an hour.</em>
          </h2>
          <div className="relative mt-8 aspect-[8/5] w-full max-w-[480px] overflow-hidden rounded-xl">
            <Image
              src="/images/how-group-steps.jpg"
              alt="Four friends in matching streetwear posing together on the steps of a building."
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover object-[center_45%]"
            />
          </div>
        </Reveal>
        <ol className="border-t border-stone">
          {steps.map((s, i) => (
            <li key={s.title} className="border-b border-stone py-6 md:py-8">
              <Reveal delay={i * 0.08} className="flex gap-5 md:gap-8">
                <span className="w-8 shrink-0 font-serif text-[40px] leading-none text-brand">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-[22px] leading-tight text-ink md:text-[24px]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-base">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
