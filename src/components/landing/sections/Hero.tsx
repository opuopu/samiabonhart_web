import Image from "next/image";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { buttonClasses } from "../ui/Button";
import RequestSentence from "./hero/RequestSentence";

export default function Hero() {
  return (
    <section id="hero" className="bg-page pb-12 pt-10 md:pt-14 lg:pb-16 lg:pt-8">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,43%)] lg:items-start">
        <div className="px-5 md:px-10 lg:pl-[max(2.5rem,calc((100vw-1200px)/2))] lg:pr-10 lg:pt-20">
          <Reveal>
            <h1 className="font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[56px] xl:text-[72px] xl:leading-none">
              A creator down the street,{" "}
              <em className="text-brand">not a studio across town.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 md:mt-12">
            <p className="text-xs font-medium text-muted">Say what you need</p>
            <div className="mt-2">
              <RequestSentence />
            </div>
            <p className="mt-2 text-[13px] text-muted">Tap an underlined word to change it.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 max-w-[520px]">
            <div className="flex flex-wrap gap-3">
              <a href="#download" className={buttonClasses("primary")}>
                Get Makora
                <Icon name="arrow-right" size={18} />
              </a>
              <a href="#how" className={buttonClasses("light", "border border-stone")}>
                See how it works
              </a>
            </div>
            <p className="mt-4 text-[13px] text-muted">
              Free to download · iPhone and Android · Creators, you can sign up too
            </p>
          </Reveal>
        </div>
        <figure className="mt-10 lg:mt-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/10] lg:aspect-[620/680]">
            <Image
              src="/images/hero.jpg"
              alt="A photographer crouching to shoot a person posing against a sunlit warehouse wall in Wynwood."
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 max-w-[400px] px-5 text-xs leading-[1.45] text-muted md:px-10 lg:px-0">
            Wynwood, 6:40 pm. Ana is shooting Leo’s new jacket against the warehouse wall. One hour,
            $90, booked that afternoon.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
