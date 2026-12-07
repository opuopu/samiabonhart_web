"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

type Step = {
  time: string;
  title: string;
  body: string;
  chip: string;
  chipNote: string;
  chipClass: string;
  state: "done" | "active" | "todo";
};

const steps: Step[] = [
  {
    time: "Thu 4:12 PM",
    title: "You send a request",
    body: "Nothing is charged yet. Maya has 2 hours to reply.",
    chip: "$0.00",
    chipNote: "charged",
    chipClass: "bg-sunken",
    state: "done",
  },
  {
    time: "Thu 4:19 PM",
    title: "Maya accepts",
    body: "Makora holds your $90. Maya can’t touch it yet.",
    chip: "$90.00",
    chipNote: "held by Makora",
    chipClass: "bg-marigold",
    state: "done",
  },
  {
    time: "Sat 7:00 PM",
    title: "You make it together",
    body: "Shoot, film or learn. Chat stays in the app.",
    chip: "60 min",
    chipNote: "at Riverside Terrace",
    chipClass: "bg-sunken",
    state: "active",
  },
  {
    time: "Sun 10:30 AM",
    title: "You approve the photos",
    body: "Not happy? Report it within 48 hours and payment pauses.",
    chip: "$81.00",
    chipNote: "to Maya in 24–48 h",
    chipClass: "bg-tint",
    state: "todo",
  },
];

function Dot({ state }: { state: Step["state"] }) {
  if (state === "done")
    return (
      <span className="grid size-7 place-items-center rounded-full bg-brand text-cream">
        <Icon name="check" size={14} strokeWidth={2.5} />
      </span>
    );
  if (state === "active")
    return (
      <span className="grid size-7 place-items-center rounded-full bg-brand">
        <span className="size-2.5 rounded-full bg-cream" />
      </span>
    );
  return <span className="block size-7 rounded-full border-2 border-brand bg-surface" />;
}

function Segment({ index, filled }: { index: number; filled: boolean }) {
  const delay = index * 0.5;
  const fill = (axis: "x" | "y", cls: string) => {
    if (!filled) return null;
    const hidden = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
    const shown = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
    return (
      <motion.span
        className={`block bg-brand ${cls}`}
        style={{ transformOrigin: axis === "x" ? "left" : "top" }}
        initial={hidden}
        whileInView={shown}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
      />
    );
  };
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute left-[13px] top-9 -bottom-5 w-0.5 bg-stone md:hidden"
      >
        {fill("y", "h-full w-full")}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-9 top-[13px] hidden h-0.5 w-[calc(100%-12px)] bg-stone lg:block"
      >
        {fill("x", "h-full w-full")}
      </span>
    </>
  );
}

const safetyTools = [
  { icon: "shield", text: "Report or block anyone from Settings." },
  { icon: "lock", text: "Visit the Safety center any time." },
  { icon: "check", text: "Every session has a 4-digit code so you know you’re meeting the right person." },
] as const;

const proofs = [
  {
    title: "A real person, checked",
    body: "Trusted badge: earned by creators with 20 bookings, 10 different clients, a 4.5 rating or better and a verified ID. The blue check means a creator’s ID has been verified.",
  },
  {
    title: "Contact details stay hidden",
    body: "Phone numbers and outside links are blocked in chat, bios and notes, so every booking stays covered.",
  },
  {
    title: "Plans change. That’s fine.",
    body: "Cancel free until the creator accepts. If a creator cancels or doesn’t show, you get a full refund.",
  },
];

export default function HelpMoney() {
  return (
    <section id="safe" className="bg-sunken py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-[640px]">
              <SectionLabel className="text-brand">Safe by default</SectionLabel>
              <h2 className="mt-4 font-serif text-[36px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
                Your money waits until{" "}
                <em className="italic text-brand">you’re happy.</em>
              </h2>
            </div>
            <p className="max-w-[400px] text-[17px] leading-relaxed text-muted lg:pb-2">
              Here is a real $90 booking with Maya, step by step. Makora holds the money in
              the middle, so nobody gets paid for a session that didn’t happen.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 md:mt-12">
          <ol className="grid gap-x-8 gap-y-10 rounded-[28px] bg-surface p-6 shadow-[0_8px_30px_rgba(29,25,22,0.06)] md:grid-cols-2 md:p-10 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pl-12 md:pl-0">
                <div className="absolute left-0 top-0 md:static">
                  <Dot state={s.state} />
                </div>
                {i < steps.length - 1 && <Segment index={i} filled={s.state === "done"} />}
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted md:mt-6">
                  {s.time}
                </p>
                <h3
                  className={`mt-2 font-serif text-[22px] leading-tight ${
                    s.state === "todo" ? "text-muted" : "text-ink"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.body}</p>
                <p
                  className={`mt-3 inline-flex max-w-full flex-wrap items-baseline gap-x-2 rounded-lg px-3 py-2 text-[13px] ${s.chipClass} ${
                    s.chipClass === "bg-marigold" ? "text-ink" : "text-muted"
                  }`}
                >
                  <span className="text-[15px] font-semibold text-ink">{s.chip}</span>
                  {s.chipNote}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proofs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="h-full rounded-[28px] bg-page/70 p-7 md:p-7">
                <div className="rounded-[20px] bg-sunken p-5">
                  {i === 0 && (
                    <div>
                      <div className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-[0_4px_14px_rgba(29,25,22,0.06)]">
                        <Image
                          src="/images/creator-4.jpg"
                          alt=""
                          width={44}
                          height={44}
                          sizes="44px"
                          className="size-11 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                            Diego Ramos
                            <Icon name="shield" size={16} className="text-brand" />
                          </p>
                          <p className="text-[12px] text-muted">ID verified · Nov 2026</p>
                        </div>
                      </div>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {["Photo ID", "Live selfie", "Payout account"].map((c) => (
                          <li
                            key={c}
                            className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-[12px] font-medium text-ink"
                          >
                            <Icon name="check" size={12} strokeWidth={2.5} className="text-brand" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {i === 1 && (
                    <div>
                      <p className="inline-block max-w-full rounded-2xl bg-brand px-3.5 py-2.5 text-[13px] text-cream">
                        Text me on 305 ••• •••• instead
                      </p>
                      <p className="mt-3 flex items-start gap-3 rounded-2xl bg-surface p-3 text-[12px] leading-snug text-muted">
                        <Icon name="lock" size={16} className="mt-0.5 shrink-0" />
                        Not sent. Phone numbers stay hidden so your booking stays protected.
                      </p>
                    </div>
                  )}
                  {i === 2 && (
                    <div>
                      <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface p-3">
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-ink">Refund sent</p>
                          <p className="text-[12px] text-muted">Creator cancelled · to Apple Pay</p>
                        </div>
                        <p className="shrink-0 font-serif text-[22px] text-brand">+$90.00</p>
                      </div>
                      <p className="mt-3 flex items-center gap-2 text-[12px] text-muted">
                        <Icon name="clock" size={14} />
                        Refunds take 5–10 business days
                      </p>
                    </div>
                  )}
                </div>
                <h3 className="mt-6 font-serif text-[22px] text-ink">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <ul className="grid gap-3 md:grid-cols-3">
            {safetyTools.map((t) => (
              <li
                key={t.text}
                className="flex items-start gap-3 rounded-[20px] bg-page/70 p-5 text-[15px] leading-snug text-ink"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-cream">
                  <Icon name={t.icon} size={15} strokeWidth={2.2} />
                </span>
                {t.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
