import Image from "next/image";
import { creatorSignupHref, findCreatorHref } from "@/lib/cta";
import Reveal from "../ui/Reveal";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import { buttonClasses } from "../ui/Button";
import RequestSentence from "./hero/RequestSentence";

export default function Hero() {
  return (
    <section id="hero" className="bg-page pb-12 pt-10 md:pt-14 lg:pb-16 lg:pt-8">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,46%)] lg:items-center lg:gap-14">
        <div className="lg:py-10">
          <Reveal>
            <h1 className="font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[56px] xl:text-[72px] xl:leading-none">
              Monetize your skillset, <em className="text-brand">not your influence.</em>
            </h1>
            <p className="mt-5 font-serif text-[20px] leading-snug text-brand md:text-[26px]">
              Make content. Make connections. Make money.
            </p>
            <p className="mt-3 max-w-[520px] text-[17px] leading-normal text-muted">
              Discover talented creators near you or turn your own creative skills into paid
              opportunities.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-7 max-w-[520px]">
            <div className="flex flex-wrap gap-3">
              <a href={creatorSignupHref} className={buttonClasses("primary")}>
                Become a Creator
                <Icon name="arrow-right" size={18} />
              </a>
              <a href={findCreatorHref} className={buttonClasses("light", "border border-stone")}>
                Find a Creator
              </a>
            </div>
            <p className="mt-4 text-[13px] text-muted">
              Free to join. Set your own rates. Keep 90%.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 border-t border-stone pt-6">
            <p className="text-xs font-medium text-muted">Say what you need</p>
            <div className="mt-2">
              <RequestSentence />
            </div>
            <p className="mt-2 text-[13px] text-muted">Tap an underlined word to change it.</p>
          </Reveal>
        </div>
        <figure>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-[16/10] lg:aspect-[5/6]">
            <Image
              src="/images/hero-outfit-shoot.jpg"
              alt="A woman in a yellow mesh top and grey joggers posing outside a pizza shop while three phones photograph her outfit."
              fill
              priority
              sizes="(min-width: 1200px) 550px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[center_40%]"
            />
          </div>
          <figcaption className="mt-4 max-w-[400px] text-xs leading-[1.45] text-muted">
            Lunch break, 1:15 pm. Maya’s new fit, shot from three angles outside the pizza place. 30
            minutes, $45, booked that morning.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
