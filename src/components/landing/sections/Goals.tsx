import Container from "../ui/Container";
import Icon, { type IconName } from "../ui/Icon";
import Reveal from "../ui/Reveal";

const GOALS: { icon: IconName; label: string; tile: string; chip: string }[] = [
  { icon: "camera", label: "Pics for my feed", tile: "bg-marigold text-ink", chip: "bg-white/40" },
  { icon: "reel", label: "A Reel or TikTok", tile: "bg-blush text-ink", chip: "bg-white/40" },
  { icon: "trend", label: "Nail a trend", tile: "bg-lime text-ink", chip: "bg-white/40" },
  { icon: "flame", label: "Go viral", tile: "bg-clay text-cream", chip: "bg-white/25" },
  { icon: "scissors", label: "Edit my footage", tile: "bg-sage text-ink", chip: "bg-white/40" },
  { icon: "bag", label: "Content for my business", tile: "bg-brand text-cream", chip: "bg-white/25" },
];

export default function Goals() {
  return (
    <section id="goals" className="bg-page py-16 md:py-20 lg:py-[100px]">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="font-serif text-[34px] leading-[1.1] tracking-[-0.015em] text-ink md:text-[44px] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-0.02em]">
              What do you want to <em className="text-brand">make?</em>
            </h2>
            <p className="text-[17px] leading-normal text-muted lg:pb-2">
              Pick a goal. We show who nearby is good at it.
            </p>
          </div>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:mt-10 lg:grid-cols-6">
          {GOALS.map((g, i) => (
            <li key={g.label}>
              <Reveal delay={i * 0.06} className="h-full">
                <div
                  className={`flex h-[140px] flex-col justify-between rounded-lg p-4 md:h-[160px] lg:h-[180px] ${g.tile}`}
                >
                  <span className={`flex size-11 items-center justify-center rounded-sm ${g.chip}`}>
                    <Icon name={g.icon} size={20} />
                  </span>
                  <span className="font-serif text-[18px] leading-[1.2] md:text-[20px]">
                    {g.label}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
