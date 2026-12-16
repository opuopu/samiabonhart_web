/** Creators keep 90% of every booking. Makora's service fee is 10%. */
const CREATOR_SHARE_PERCENT = 90;
const WEEKS_PER_YEAR = 52;
const MONTHS_PER_YEAR = 12;

export const MAX_RATE = 10_000;
export const MAX_BOOKINGS = 100;

export type Earnings = { weeklyCents: number; monthlyCents: number; annualCents: number };

/**
 * Weekly = rate x bookings x 0.90, annual = weekly x 52, average monthly = annual / 12.
 * Works in whole cents and rounds each result once, at the end.
 */
export function calculateEarnings(rateCents: number, bookingsPerWeek: number): Earnings {
  const rate = Number.isFinite(rateCents) ? Math.max(0, Math.round(rateCents)) : 0;
  const bookings = Number.isFinite(bookingsPerWeek) ? Math.max(0, Math.floor(bookingsPerWeek)) : 0;
  const weeklyTimes100 = rate * bookings * CREATOR_SHARE_PERCENT;
  return {
    weeklyCents: Math.round(weeklyTimes100 / 100),
    monthlyCents: Math.round((weeklyTimes100 * WEEKS_PER_YEAR) / (100 * MONTHS_PER_YEAR)),
    annualCents: Math.round((weeklyTimes100 * WEEKS_PER_YEAR) / 100),
  };
}

/** "$337.50", "$17,550". Cents are left out when they are zero. */
export function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

/** Cleans typed text. Returns null when it is not a valid amount from 0 to the limit, so the change is ignored. */
export function cleanRateInput(text: string): string | null {
  const t = text.replace(/[$,\s]/g, "");
  return /^\d{0,5}(\.\d{0,2})?$/.test(t) && Number(t === "." ? 0 : t) <= MAX_RATE ? t : null;
}

export function cleanBookingsInput(text: string): string | null {
  const t = text.trim();
  return /^\d{0,3}$/.test(t) && Number(t) <= MAX_BOOKINGS ? t : null;
}

export function rateToCents(text: string): number {
  const n = Number(text);
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}
