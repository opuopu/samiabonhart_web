"use client";

import { useId, useState } from "react";
import { creatorSignupHref } from "@/lib/cta";
import {
  calculateEarnings,
  cleanBookingsInput,
  cleanRateInput,
  formatUsd,
  rateToCents,
} from "@/lib/earnings";
import { buttonClasses } from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

function Field({
  label,
  prefix,
  value,
  onText,
  sliderMax,
  step,
  inputMode,
}: {
  label: string;
  prefix?: string;
  value: string;
  onText: (text: string) => void;
  sliderMax: number;
  step: number;
  inputMode: "decimal" | "numeric";
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[16px] font-semibold text-ink">
          {label}
        </label>
        <span className="flex h-11 w-[112px] items-center rounded-full border border-stone bg-surface px-4 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
          {prefix && <span className="text-[16px] text-muted">{prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode={inputMode}
            autoComplete="off"
            value={value}
            onChange={(e) => onText(e.target.value)}
            onBlur={() => {
              if (value === "" || value === ".") onText("0");
            }}
            className="h-full w-full min-w-0 bg-transparent text-right text-[16px] font-semibold text-ink outline-none"
          />
        </span>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        min={0}
        max={sliderMax}
        step={step}
        value={Math.min(Number(value) || 0, sliderMax)}
        onChange={(e) => onText(e.target.value)}
        className="mt-2 h-10 w-full cursor-pointer accent-brand"
      />
    </div>
  );
}

export default function EarningsCalculator() {
  const [rate, setRate] = useState("75");
  const [bookings, setBookings] = useState("5");

  const earnings = calculateEarnings(rateToCents(rate), Number(bookings));
  const results = [
    { label: "Weekly", cents: earnings.weeklyCents },
    { label: "Average monthly", cents: earnings.monthlyCents },
    { label: "Annual", cents: earnings.annualCents },
  ];

  return (
    <section id="earnings" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-[860px]">
          <Reveal>
            <SectionLabel className="text-brand">Earnings estimator</SectionLabel>
            <h2 className="mt-4 font-serif text-[34px] leading-[1.1] text-ink md:text-[40px] lg:text-[48px]">
              What could your creativity <em className="text-brand">earn you?</em>
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              Your skills. Your rates. Your earning potential.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="rounded-[28px] bg-page p-5 sm:p-8">
              <div className="grid gap-6">
                <Field
                  label="Rate per booking"
                  prefix="$"
                  value={rate}
                  onText={(t) => {
                    const clean = cleanRateInput(t);
                    if (clean !== null) setRate(clean);
                  }}
                  sliderMax={225}
                  step={5}
                  inputMode="decimal"
                />
                <Field
                  label="Bookings per week"
                  value={bookings}
                  onText={(t) => {
                    const clean = cleanBookingsInput(t);
                    if (clean !== null) setBookings(clean);
                  }}
                  sliderMax={15}
                  step={1}
                  inputMode="numeric"
                />
              </div>
              <dl className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
                {results.map((r) => (
                  <div
                    key={r.label}
                    className="flex min-w-0 items-baseline justify-between gap-3 rounded-[20px] bg-tint p-5 sm:block"
                  >
                    <dt className="text-[14px] text-ink">{r.label}</dt>
                    <dd className="min-w-0 font-serif text-[26px] leading-tight text-brand [overflow-wrap:anywhere] sm:mt-2 lg:text-[30px]">
                      {formatUsd(r.cents)}
                    </dd>
                  </div>
                ))}
              </dl>
              <a href={creatorSignupHref} className={buttonClasses("primary", "mt-6")}>
                Become a Creator
                <Icon name="arrow-right" size={18} />
              </a>
              <p className="mt-5 text-[13px] leading-relaxed text-muted">
                Illustrative earnings before taxes and expenses. Actual earnings depend on demand,
                rates, availability and completed bookings. Earnings are not guaranteed.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
