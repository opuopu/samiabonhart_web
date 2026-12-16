"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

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
        q: "How old do I need to be?",
        a: "You must be 18 or older to use Makora.",
      },
      {
        q: "Is my payment safe?",
        a: "Makora holds your money until you approve the session. The creator is paid only after that, or automatically 48 hours later if you don’t report a problem.",
      },
      {
        q: "What if I need to cancel?",
        a: "Cancel for free until the creator accepts. After that: cancel 48 hours or more before the session and you get a refund as Makora credit, minus the 10% service charge. Cancel less than 48 hours before and you get 50% back and the creator keeps 50%.",
      },
      {
        q: "Why book inside the app?",
        a: "Your payment, chat and refunds are only protected when you book and talk through Makora. Phone numbers and outside links are hidden for that reason.",
      },
      {
        q: "Can I book a creator while traveling?",
        a: "Yes. Makora shows creators near where you are. With Makora Plus you can also see creators in other cities and message them before your trip.",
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
        a: "Makora Plus is an optional paid upgrade. With Plus you can see creators in other cities and other states, message creators before a trip, see who viewed your profile, browse privately, join meetups, and add more than 6 photos and videos of your work. Plus is not a badge. You can cancel anytime in the App Store or Google Play.",
      },
    ],
  },
  creator: {
    open: [
      {
        q: "Who can join?",
        a: "Anyone with a phone. No follower minimum. You must be 18 or older to use Makora.",
      },
      {
        q: "Do I need a large following?",
        a: "No. There is no minimum follower count. People book you for your work, your rates and your availability.",
      },
    ],
    more: [
      {
        q: "Do I need professional camera equipment?",
        a: "No. You can start with your phone. Your profile shows what you can make with the gear you have.",
      },
      {
        q: "Can I set my own rates?",
        a: "Yes. You set your own rates and hours. The minimum is $15 per offer.",
      },
      {
        q: "How much of my earnings do I keep?",
        a: "You keep 90% of the session price. Makora keeps a 10% service fee, and payment processing costs are covered by us.",
      },
      {
        q: "How and when do I get paid?",
        a: "Payment is released when the client approves, or automatically after 48 hours. It usually reaches your bank 24 to 48 hours after that.",
      },
      {
        q: "Do I need Makora Plus to earn?",
        a: "No. You can take bookings and get paid on the free plan. Makora Plus is an optional upgrade.",
      },
      {
        q: "Can I offer services in different cities?",
        a: "You choose how far you’ll travel for bookings from the city on your profile. If you’re based somewhere else for a while, update your city in the app.",
      },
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
  const [tab, setTab] = useState<TabId>("create");
  const [added, setAdded] = useState<Record<TabId, QA[]>>({ create: [], creator: [] });

  const thread = [...faq[tab].open, ...added[tab]];
  const remaining = faq[tab].more.filter((m) => !added[tab].includes(m));

  const bubble = (delay = 0) => ({
    initial: { opacity: 0, y: 12, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="faq" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-20">
          <Reveal>
            <SectionLabel className="text-brand">Questions</SectionLabel>
            <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
              Common <em className="italic text-brand">questions.</em>
            </h2>
            <p className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-muted">
              These are the questions people asked us most while we built Makora.
            </p>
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
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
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
                        layout
                        exit={{ opacity: 0, scale: 0.9 }}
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

        <Reveal className="mt-10 md:mt-14">
          <div className="rounded-[28px] bg-sage p-6 md:p-8">
            <h3 className="font-serif text-[28px] leading-[1.2] text-ink md:text-[34px]">
              Ask us anything.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink md:text-[17px]">
              Email{" "}
              <a
                href="mailto:hello@getmakora.app"
                className="font-semibold text-brand underline underline-offset-4"
              >
                hello@getmakora.app
              </a>{" "}
              or message us on Instagram{" "}
              <a
                href="https://www.instagram.com/getmakora"
                target="_blank"
                rel="noopener"
                className="font-semibold text-brand underline underline-offset-4"
              >
                @getmakora
              </a>
              .
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
