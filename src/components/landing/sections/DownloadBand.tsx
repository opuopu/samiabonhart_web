import { buttonClasses } from "../ui/Button";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import StoreBadges from "../ui/StoreBadges";

export default function DownloadBand() {
  return (
    <section id="download" className="bg-blush py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[800px] font-serif text-[36px] leading-[1.1] text-ink md:text-[56px] lg:text-[64px]">
            Good things happen when <em className="text-brand">creatives connect.</em>
          </h2>
          <p className="mt-5 text-base text-ink md:text-lg">
            Find your next creator, your next collaboration or your next way to earn.
          </p>
          <p className="mt-3 font-serif text-[20px] leading-snug text-brand md:text-[24px]">
            Make content. Make connections. Make money.
          </p>
        </Reveal>
        {/* The other buttons on the page lead here, so these two go to the matching section instead. */}
        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#creators" className={buttonClasses("primary")}>
            Become a Creator
          </a>
          <a href="#modes" className={buttonClasses("light")}>
            Find a Creator
          </a>
        </Reveal>
        <Reveal delay={0.15} className="mt-6">
          <StoreBadges className="justify-center" />
        </Reveal>
      </Container>
    </section>
  );
}
