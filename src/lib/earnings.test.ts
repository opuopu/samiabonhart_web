import { describe, expect, it } from "vitest";
import { calculateEarnings, cleanBookingsInput, cleanRateInput, formatUsd, rateToCents } from "./earnings";

describe("calculateEarnings", () => {
  it("matches the default example: $75 x 5 bookings", () => {
    const e = calculateEarnings(7500, 5);
    expect(e).toEqual({ weeklyCents: 33750, monthlyCents: 146250, annualCents: 1755000 });
    expect([e.weeklyCents, e.monthlyCents, e.annualCents].map(formatUsd)).toEqual(["$337.50", "$1,462.50", "$17,550"]);
  });

  it("is zero for zero, negative or invalid input", () => {
    const zero = { weeklyCents: 0, monthlyCents: 0, annualCents: 0 };
    expect(calculateEarnings(0, 5)).toEqual(zero);
    expect(calculateEarnings(7500, 0)).toEqual(zero);
    expect(calculateEarnings(-7500, 5)).toEqual(zero);
    expect(calculateEarnings(7500, -1)).toEqual(zero);
    expect(calculateEarnings(Number.NaN, Number.NaN)).toEqual(zero);
  });

  it("rounds each result once, from the unrounded weekly amount", () => {
    // $19.99 x 1 x 0.9 = $17.991 a week, $77.961 a month, $935.532 a year
    expect(calculateEarnings(1999, 1)).toEqual({ weeklyCents: 1799, monthlyCents: 7796, annualCents: 93553 });
  });
});

describe("inputs", () => {
  it("accepts money amounts and cleans $ and commas", () => {
    expect(cleanRateInput("$1,250.50")).toBe("1250.50");
    expect(cleanRateInput("")).toBe("");
    expect(cleanRateInput("10000")).toBe("10000");
  });

  it("rejects negatives, letters, extra decimals and amounts over the limit", () => {
    for (const bad of ["-5", "abc", "1e5", "10.999", "10001"]) expect(cleanRateInput(bad)).toBeNull();
    for (const bad of ["-1", "2.5", "x", "101"]) expect(cleanBookingsInput(bad)).toBeNull();
    expect(cleanBookingsInput("12")).toBe("12");
  });

  it("converts to cents without floating point drift", () => {
    expect(rateToCents("19.99")).toBe(1999);
    expect(rateToCents("")).toBe(0);
    expect(rateToCents(".")).toBe(0);
  });
});
