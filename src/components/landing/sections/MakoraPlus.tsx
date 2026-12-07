import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { buttonClasses } from "../ui/Button";

const perks = [
  "See creators in other cities and other states",
  "Message creators before your trip",
  "See who viewed your profile",
  "Browse privately",
  "Join meetups",
  "Add more than 6 photos and videos of your work",
];

export default function MakoraPlus() {
  return (
    <section id="plus" className="bg-page py-16 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-24">
        <Reveal>
          <SectionLabel className="text-brand">Makora Plus</SectionLabel>
          <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
            Broaden your <em className="text-brand">reach.</em>
          </h2>
          <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-muted">
            Makora Plus is an optional upgrade that opens up the whole app.
          </p>
          <p className="mt-6 max-w-[480px] text-[15px] leading-relaxed text-ink">
            Try Plus free for 3 days. Then $4.99 a week, $9.99 a month or $59.99 a year. Cancel
            anytime in the App Store or Google Play.
          </p>
          <a href="#download" className={buttonClasses("primary", "mt-8")}>
            Get Makora
            <Icon name="arrow-right" size={18} />
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[28px] bg-surface p-6 shadow-[0_8px_30px_rgba(29,25,22,0.06)] md:p-8">
            <h3 className="font-serif text-[22px] text-ink">With Makora Plus you can:</h3>
            <ul className="mt-5 divide-y divide-stone">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 py-3.5 text-[15px] text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tint text-brand">
                    <Icon name="check" size={13} strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
