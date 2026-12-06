"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import EmailForm from "../ui/EmailForm";
import Icon from "../ui/Icon";

const roles = [
  { id: "create", label: "I want to create" },
  { id: "creator", label: "I’m a creator" },
] as const;

export default function WaitlistBand() {
  const [role, setRole] = useState<(typeof roles)[number]["id"]>("create");
  const reduce = useReducedMotion();
  return (
    <section id="waitlist" className="bg-blush py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[800px] font-serif text-[36px] leading-[1.1] text-ink md:text-[56px] lg:text-[64px]">
            Everyone has something worth <em className="text-brand">making.</em>
          </h2>
          <p className="mt-5 text-base text-ink md:text-lg">
            Join the waitlist. Your first session is fee-free when we launch.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 w-full max-w-[560px]">
          <div
            role="group"
            aria-label="I am joining as"
            className="mb-4 flex flex-wrap justify-center gap-2"
          >
            {roles.map((r) => {
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(r.id)}
                  className={`relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                    active ? "text-cream" : "border border-stone bg-cream text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="waitlist-role-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {active && <Icon name="check" size={14} />}
                    {r.label}
                  </span>
                </button>
              );
            })}
          </div>
          <EmailForm buttonLabel="Join the waitlist" arrow className="text-left" />
        </Reveal>
      </Container>
    </section>
  );
}
