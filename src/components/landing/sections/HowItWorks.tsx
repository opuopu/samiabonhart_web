"use client";

import { useState } from "react";
import Image from "next/image";
import AudienceTabs, { type Audience } from "../ui/AudienceTabs";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const journeys: { id: Audience; steps: { title: string; body: string }[] }[] = [
  {
    id: "create",
    steps: [
      {
        title: "Discover local creators",
        body: "See real work, reviews, distance and the price before you tap. Everyone is ID-verified.",
      },
      {
        title: "Choose your experience",
        body: "For me, with me or teach me. Choose now or pick a time, and a public meeting spot.",
      },
      {
        title: "Book, connect and create",
        body: "If the creator doesn’t accept in time, you’re not charged. Meet, create, then approve the work.",
      },
    ],
  },
  {
    id: "creator",
    steps: [
      {
        title: "Create your profile",
        body: "It’s free to join. Tell people who you are and what you make.",
      },
      {
        title: "Showcase your skills and set your rates",
        body: "Add your best work. You choose your prices and your hours.",
      },
      {
        title: "Accept bookings, create and get paid",
        body: "Payment is released when the client approves, or after 48 hours. 90% goes to you.",
      },
    ],
  },
];

export default function HowItWorks() {
  const [tab, setTab] = useState<Audience>("creator");

  return (
    <section id="how" className="bg-surface py-16 md:py-24">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-24">
        <Reveal className="md:sticky md:top-[120px] md:self-start">
          <SectionLabel className="text-brand">How it works</SectionLabel>
          <h2 className="mt-4 font-serif text-[34px] leading-[1.1] text-ink md:text-[40px] lg:text-[48px]">
            Booked in minutes, <em className="text-brand">made in an hour.</em>
          </h2>
          <div className="relative mt-8 aspect-[8/5] w-full max-w-[480px] overflow-hidden rounded-xl">
            <Image
              src="/images/how-group-steps.jpg"
              alt="Four friends in matching streetwear posing together on the steps of a building."
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover object-[center_45%]"
            />
          </div>
        </Reveal>
        <div>
          <AudienceTabs label="How it works for" value={tab} onChange={setTab} />
          {journeys.map((j) => (
            <div key={j.id} hidden={tab !== j.id}>
              <ol className="mt-6 border-t border-stone">
                {j.steps.map((s, i) => (
                  <li key={s.title} className="border-b border-stone py-6">
                    <Reveal delay={i * 0.08} className="flex gap-5 md:gap-8">
                      <span className="w-8 shrink-0 font-serif text-[40px] leading-none text-brand">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-[22px] leading-tight text-ink md:text-[24px]">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-base">
                          {s.body}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
