import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { buttonClasses } from "../ui/Button";

const perks = [
  "See creators in other cities and other states",
  "Message creators before your trip",
  "Book video and phone chats with creators anywhere",
  "See who viewed your profile",
  "Browse privately",
  "Join meetups",
  "Add more than 6 photos and videos of your work",
];

export default function MakoraPlus() {
  return (
    <section id="plus" className="bg-page py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-[760px]">
          <Reveal>
            <SectionLabel className="text-brand">Makora Plus</SectionLabel>
            <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
              Take your Makora experience <em className="text-brand">further.</em>
            </h2>
            <div className="mt-5 max-w-[560px] space-y-3 text-[17px] leading-relaxed text-muted">
              <p>
                Connect with your creative community, unlock exclusive creator meetups and enjoy
                additional benefits with Makora Plus.
              </p>
              <p>
                Makora is free to join. Upgrade your experience whenever you’re ready. You don’t
                need Plus to earn as a creator.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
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
          <Reveal delay={0.1} className="mt-8">
            <h3 className="font-serif text-[22px] text-ink">Try Makora Plus free for 3 days</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              Then $4.99 a week, $9.99 a month or $59.99 a year. Cancel anytime in the App Store or
              Google Play.
            </p>
            <a href="#download" className={buttonClasses("primary", "mt-6")}>
              Get Makora Plus
              <Icon name="arrow-right" size={18} />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
