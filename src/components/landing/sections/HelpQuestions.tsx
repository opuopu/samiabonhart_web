"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { buttonClasses } from "../ui/Button";

type QA = { q: string; a: string };
type TabId = "create" | "creator";

const tabs: { id: TabId; label: string }[] = [
  { id: "create", label: "I want to create" },
  { id: "creator", label: "I’m a creator" },
];

const faq: Record<TabId, { open: QA[]; more: QA[] }> = {
  create: {
    open: [
      {
        q: "Do I need to be a pro to use it?",
        a: "No. Makora is for anyone who wants to make content, from your first Reel to a month of posts for your business. Creators meet you where you are.",
      },
      {
        q: "What does it cost?",
        a: "Joining is free and there is no booking fee. You pay the creator’s session price. Creators set their own rates and keep 90%.",
      },
    ],
    more: [
      {
        q: "Is my payment safe?",
        a: "Makora holds your money until you approve the session. The creator is paid only after that, or automatically 48 hours later if you don’t report a problem.",
      },
      {
        q: "What if I need to cancel?",
        a: "Free until the creator accepts. After that, 48 hours or more ahead you get credit minus 10%; under 48 hours, 50%. If the creator cancels, you get everything back.",
      },
      {
        q: "Why book inside the app?",
        a: "Your payment, chat and refunds are only protected when you book and talk through Makora. Phone numbers and outside links are hidden for that reason.",
      },
      {
        q: "Can creators teach me?",
        a: "Yes. Pick “Teach me” and learn light, angles and editing on your own phone.",
      },
      {
        q: "Where can I get it?",
        a: "On the App Store and Google Play. Free to download.",
      },
      {
        q: "What is Makora Plus?",
        a: "An optional membership. See creators up to 100 miles away, explore other cities before a trip, message creators ahead of time, see who viewed you and join meetups. Try it free for 3 days. Safety features are free for everyone.",
      },
    ],
  },
  creator: {
    open: [
      { q: "Who can join?", a: "Anyone 18+ with a phone and a photo ID. No follower minimum." },
      {
        q: "How do I get paid?",
        a: "You keep 90%. Money is released when the client approves or after 48 hours, and reaches your bank in 24–48 hours.",
      },
    ],
    more: [
      { q: "Can I set my own prices?", a: "Yes, your prices, your hours." },
      {
        q: "Do I need to verify my ID?",
        a: "Yes, once. A quick ID + selfie video check gives you the blue check. Until then your profile stays hidden and you can’t take bookings.",
      },
    ],
  },
};

function Logo() {
  return (
    <span
      aria-hidden="true"
      className="mb-1 grid size-8 shrink-0 place-items-center rounded-lg bg-brand font-serif text-[18px] font-semibold leading-none text-cream"
    >
      m
    </span>
  );
}

export default function HelpQuestions() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<TabId>("create");
  const [added, setAdded] = useState<Record<TabId, QA[]>>({ create: [], creator: [] });

  const thread = [...faq[tab].open, ...added[tab]];
  const remaining = faq[tab].more.filter((m) => !added[tab].includes(m));

  // Keep initial/animate even with reduced motion so the server's hidden
  // first frame is always animated to visible; only the duration changes.
  const bubble = (delay = 0) => ({
    initial: { opacity: 0, y: 12, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="faq" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-20">
          <Reveal>
            <SectionLabel className="text-brand">Questions</SectionLabel>
            <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
              Ask us <em className="italic text-brand">anything.</em>
            </h2>
            <p className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-muted">
              These are the questions people asked us most while we built Makora. The answers
              come from us, not a bot.
            </p>
            <div className="mt-8 rounded-[28px] bg-blush p-5 md:p-5">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/creator-3.jpg"
                  alt="The Makora founder"
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold text-ink">
                    Still stuck? Ask the founder.
                  </h3>
                  <p className="mt-0.5 text-[13px] text-muted">
                    DM @makora · usually replies the same day
                  </p>
                </div>
              </div>
              <a
                href="https://instagram.com/makora"
                target="_blank"
                rel="noopener"
                className={buttonClasses("primary", "mt-5 h-[42px] px-5")}
              >
                Message us on Instagram
                <Icon name="arrow-right" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <LayoutGroup>
              <div
                role="tablist"
                aria-label="Question audience"
                className="inline-flex rounded-full bg-sunken p-1"
              >
                {tabs.map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(t.id)}
                      className={`relative h-10 cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-colors sm:px-5 ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="faq-pill"
                          className="absolute inset-0 rounded-full bg-surface shadow-sm"
                          transition={
                            reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }
                          }
                        />
                      )}
                      <span className="relative">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            <div
              role="log"
              aria-live="polite"
              aria-label="Questions and answers"
              className="mt-4 flex flex-col gap-3 rounded-[28px] border border-stone bg-page/70 p-4 sm:p-6"
            >
              {thread.map((qa, i) => {
                const fresh = i >= faq[tab].open.length;
                const props = fresh ? bubble() : {};
                return (
                  <div key={`${tab}-${qa.q}`} className="flex flex-col gap-3">
                    <motion.p
                      {...props}
                      className="max-w-[85%] self-end rounded-[20px] bg-inverse px-5 py-3 text-[15px] text-cream"
                    >
                      {qa.q}
                    </motion.p>
                    <motion.div
                      {...(fresh ? bubble(0.25) : {})}
                      className="flex items-end gap-3 self-start"
                    >
                      <Logo />
                      <p className="rounded-[20px] bg-sunken px-5 py-3 text-[15px] leading-relaxed text-ink">
                        {qa.a}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {remaining.length > 0 && (
              <div className="mt-6">
                <p className="text-[13px] text-muted">More questions</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  <AnimatePresence initial={false}>
                    {remaining.map((m) => (
                      <motion.li
                        key={m.q}
                        layout={!reduce}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setAdded((prev) => ({ ...prev, [tab]: [...prev[tab], m] }))
                          }
                          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-brand px-4 py-2 text-left text-[13px] font-semibold text-ink transition-colors hover:bg-tint"
                        >
                          {m.q}
                          <Icon name="arrow-right" size={14} className="shrink-0 text-brand" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
