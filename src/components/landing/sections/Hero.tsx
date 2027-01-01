import { creatorSignupHref, findCreatorHref } from "@/lib/cta";
import Reveal from "../ui/Reveal";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import SectionLabel from "../ui/SectionLabel";
import { buttonClasses } from "../ui/Button";

export default function Hero() {
  return (
    <section id="hero" className="bg-page pb-12 pt-10 md:pb-16 md:pt-14 lg:pb-24 lg:pt-16">
      <Container className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:gap-x-14">
        <Reveal>
          <h1 className="font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[56px] xl:text-[72px] xl:leading-none">
            Monetize your skillset, <em className="text-brand">not your influence.</em>
          </h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-normal text-muted md:text-[20px]">
            Makora is a creator marketplace where your skills get you booked. Set your own prices,
            keep 90%, and get paid in 48 hours.
          </p>
        </Reveal>
        <Reveal
          delay={0.1}
          className="max-w-[520px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <div className="rounded-[24px] bg-surface p-5 shadow-[0_8px_30px_rgba(29,25,22,0.06)] md:p-8">
            <SectionLabel className="text-clay">Sample request</SectionLabel>
            <p className="mt-2 font-serif text-[20px] leading-snug text-ink md:mt-3 md:text-[28px]">
              Outfit shoot in Wynwood, Miami, tonight.
            </p>
            <p className="mt-2 text-[15px] text-muted md:mt-3">
              30 min · $60 · Maya T. is 0.9 mi away
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="lg:col-start-1">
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
      </Container>
    </section>
  );
}
