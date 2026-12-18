"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { creatorSignupHref } from "@/lib/cta";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import Icon from "../ui/Icon";

const stats = [
  { value: "90%", label: "yours, always" },
  { value: "24–48h", label: "to your bank" },
  { value: "$0", label: "to join" },
];

const benefits = [
  "Keep 90% of your earnings.",
  "Free to join.",
  "Set your own rates.",
  "Offer video and phone consultations to clients anywhere, with Makora Plus.",
  "Choose your own availability.",
  "No minimum follower count.",
];

export default function ForCreators() {
  return (
    <section id="creators" className="bg-brand py-16 md:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-24">
        <Reveal>
          <div className="relative mx-auto h-[360px] w-[300px] min-[400px]:h-[420px] min-[400px]:w-[340px] md:h-[440px] md:w-[360px] lg:h-[540px] lg:w-[540px]">
            <div className="absolute left-0 top-0 h-[280px] w-[220px] overflow-hidden rounded-xl min-[400px]:h-[330px] min-[400px]:w-[250px] lg:h-[440px] lg:w-[320px]">
              <Image
                src="/images/creator-camera-review.jpg"
                alt="A creator checking a studio shot on the back of her camera."
                fill
                sizes="(min-width: 1024px) 320px, 250px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 h-[190px] w-[160px] overflow-hidden rounded-xl min-[400px]:h-[220px] min-[400px]:w-[180px] lg:h-[320px] lg:w-[260px]">
              <Image
                src="/images/creator-frame.jpg"
                alt="A creator in a bucket hat framing the shot with her fingers."
                fill
                sizes="(min-width: 1024px) 260px, 180px"
                className="object-cover object-[center_35%]"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 160, damping: 16, delay: 0.3 }}
              className="absolute right-0 top-[44px] rounded-lg bg-cream px-[18px] py-3 shadow-lg lg:top-[60px]"
            >
              <p className="text-xs text-muted">Paid out</p>
              <p className="font-serif text-2xl leading-tight text-ink">+$81.00</p>
              <p className="text-xs text-muted">Birthday dinner · 60 min</p>
            </motion.div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionLabel className="text-lime">For creators</SectionLabel>
          <h2 className="mt-4 font-serif text-[34px] leading-[1.1] text-cream md:text-[40px] lg:text-[48px]">
            Your creativity <em className="text-marigold">has value.</em>
          </h2>
          <p className="mt-5 max-w-[580px] text-base leading-relaxed text-cream lg:text-lg">
            Turn what you’re already good at into something you get paid for. Set your own rates,
            choose your availability and connect with people looking for your creative talent.
          </p>
          <ul className="mt-6 grid max-w-[580px] gap-x-6 gap-y-3 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-base text-cream">
                <Icon name="check" size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-lime" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[580px] text-[15px] leading-relaxed text-cream/80">
            Creator spots open by invite. Have a creator code? Enter it in the app. No code yet?
            Request access in the app and we’ll get back to you.
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-10">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-serif text-[32px] leading-none text-cream">{s.value}</dd>
                <dt className="mt-1 text-[13px] text-cream">{s.label}</dt>
              </div>
            ))}
          </dl>
          <a
            href={creatorSignupHref}
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-marigold px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-cream"
          >
            Start Earning With Makora
            <Icon name="arrow-right" size={18} />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
