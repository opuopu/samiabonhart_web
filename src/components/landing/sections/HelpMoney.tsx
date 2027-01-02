"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Container from "../ui/Container";
import Icon, { type IconName } from "../ui/Icon";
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
    body: "Your card is held, not charged. Maya has 20 minutes to respond.",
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
  return (
    <span aria-hidden="true" className="absolute left-[13px] top-9 -bottom-5 w-0.5 bg-stone">
      {filled && (
        <motion.span
          className="block h-full w-full bg-brand"
          style={{ transformOrigin: "top" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.5, ease: "easeOut" }}
        />
      )}
    </span>
  );
}

function Detail({ title, body }: { title: string; body: string }) {
  return (
    <>
      <h4 className="font-serif text-[22px] leading-tight text-ink">{title}</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
    </>
  );
}

function VerifiedPanel() {
  return (
    <>
      <div className="mb-5 rounded-[20px] bg-sunken p-4 sm:p-5">
        <div className="flex items-center gap-3 rounded-2xl bg-surface p-3">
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
      <Detail
        title="A real person, checked"
        body="Trusted badge: earned by creators with 20 bookings, 10 different clients, a 4.5 rating or better and a verified ID. The blue check means a creator’s ID has been verified."
      />
    </>
  );
}

function PaymentPanel() {
  return (
    <>
      <Detail
        title="Your money waits until you’re happy."
        body="Here is a real $90 booking with Maya, step by step. Makora holds the money in the middle, so nobody gets paid for a session that didn’t happen."
      />
      <ol className="mt-6 grid gap-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-12">
            <div className="absolute left-0 top-0">
              <Dot state={s.state} />
            </div>
            {i < steps.length - 1 && <Segment index={i} filled={s.state === "done"} />}
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
              {s.time}
            </p>
            <h5
              className={`mt-1 font-serif text-[20px] leading-tight ${
                s.state === "todo" ? "text-muted" : "text-ink"
              }`}
            >
              {s.title}
            </h5>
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
      <div className="mt-8 border-t border-stone pt-6">
        <div className="mb-5 rounded-[20px] bg-sunken p-4 sm:p-5">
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
        <Detail
          title="Plans change. That’s fine."
          body="Cancel free until the creator accepts. If a creator cancels or doesn’t show, you get a full refund."
        />
      </div>
    </>
  );
}

function ChatPanel() {
  return (
    <>
      <div className="mb-5 rounded-[20px] bg-sunken p-4 sm:p-5">
        <p className="inline-block max-w-full rounded-2xl bg-brand px-3.5 py-2.5 text-[13px] text-cream">
          Text me on 305 ••• •••• instead
        </p>
        <p className="mt-3 flex items-start gap-3 rounded-2xl bg-surface p-3 text-[12px] leading-snug text-muted">
          <Icon name="lock" size={16} className="mt-0.5 shrink-0" />
          Not sent. Phone numbers stay hidden so your booking stays protected.
        </p>
      </div>
      <Detail
        title="Contact details stay hidden"
        body="Phone numbers and outside links are blocked in chat, bios and notes, so every booking stays covered."
      />
    </>
  );
}

const safetyTools: { icon: IconName; text: string }[] = [
  { icon: "flag", text: "Report or block anyone from Settings." },
  { icon: "lock", text: "Visit the Safety center any time." },
  {
    icon: "check",
    text: "Every session has a 4-digit code so you know you’re meeting the right person.",
  },
];

function ReportPanel() {
  return (
    <ul className="grid gap-3">
      {safetyTools.map((t) => (
        <li
          key={t.text}
          className="flex items-start gap-3 rounded-[20px] bg-sunken p-4 text-[15px] leading-snug text-ink"
        >
          <Icon name={t.icon} size={18} strokeWidth={2} className="mt-px shrink-0 text-brand" />
          {t.text}
        </li>
      ))}
    </ul>
  );
}

const items: { id: string; icon: IconName; lead: string; rest: string; panel: ReactNode }[] = [
  {
    id: "verified",
    icon: "shield",
    lead: "Verified creators.",
    rest: "Every creator checks their ID before going live.",
    panel: <VerifiedPanel />,
  },
  {
    id: "payment",
    icon: "card",
    lead: "Pay only when a creator accepts.",
    rest: "If no one accepts, you’re not charged.",
    panel: <PaymentPanel />,
  },
  {
    id: "chat",
    icon: "lock",
    lead: "Payment and chat stay in the app.",
    rest: "Phone numbers stay hidden.",
    panel: <ChatPanel />,
  },
  {
    id: "report",
    icon: "flag",
    lead: "Report or block anyone,",
    rest: "any time, from Settings.",
    panel: <ReportPanel />,
  },
];

export default function HelpMoney() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <section id="safe" className="bg-sunken py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-20">
          <Reveal>
            <SectionLabel className="text-brand">Safety</SectionLabel>
            <h2 className="mt-4 font-serif text-[40px] leading-[1.1] text-ink md:text-[48px] lg:text-[56px]">
              Book with <em className="italic text-brand">confidence.</em>
            </h2>
            <p className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-muted">
              Makora is built so you know who you’re meeting and your money is protected.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <ul className="grid gap-3">
              {items.map((item) => {
                const isOpen = !!open[item.id];
                return (
                  <li key={item.id} className="rounded-[24px] bg-surface">
                    <h3>
                      <button
                        type="button"
                        id={`safe-${item.id}-button`}
                        aria-expanded={isOpen}
                        aria-controls={`safe-${item.id}-panel`}
                        onClick={() => setOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className="flex w-full cursor-pointer items-center gap-4 rounded-[24px] p-5 text-left text-[16px] leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-cream">
                          <Icon name={item.icon} size={20} />
                        </span>
                        <span className="min-w-0 flex-1 text-pretty">
                          <span className="font-semibold">{item.lead}</span> {item.rest}
                        </span>
                        <Icon
                          name="chevron-down"
                          size={20}
                          className={`shrink-0 text-brand transition-transform duration-300 motion-reduce:transition-none ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`safe-${item.id}-panel`}
                      role="region"
                      aria-labelledby={`safe-${item.id}-button`}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="px-5 pb-6 pt-2">{item.panel}</div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
