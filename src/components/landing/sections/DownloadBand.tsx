import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import StoreBadges from "../ui/StoreBadges";

export default function DownloadBand() {
  return (
    <section id="download" className="bg-blush py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[800px] font-serif text-[36px] leading-[1.1] text-ink md:text-[56px] lg:text-[64px]">
            Make something good, <em className="text-brand">together.</em>
          </h2>
          <p className="mt-5 text-base text-ink md:text-lg">
            Book a creator near you, or turn your skills into income. Free to download.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <StoreBadges className="justify-center" />
        </Reveal>
      </Container>
    </section>
  );
}
