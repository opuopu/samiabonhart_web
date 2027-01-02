import { describe, expect, it, vi } from "vitest";
import {
  calendarDate,
  checkoutReturn,
  dateTime,
  isRefundedInFull,
  isTokenPath,
  looksLikeToken,
  money,
  payOptions,
  safeCheckoutUrl,
  slotTimes,
  studioApi,
  todayIn,
} from "./studio";

describe("safeCheckoutUrl", () => {
  it("allows only Stripe Checkout over https", () => {
    expect(safeCheckoutUrl("https://checkout.stripe.com/c/pay/cs_1#x")).toBe("https://checkout.stripe.com/c/pay/cs_1#x");
    for (const bad of [
      "http://checkout.stripe.com/c",
      "https://checkout.stripe.com.evil.com/c",
      "https://checkout.stripe.com@evil.com/c",
      "https://user@checkout.stripe.com/c",
      "https://checkout.stripe.com:444/c",
      "javascript:alert(1)",
      "/pay",
      null,
    ]) {
      expect(safeCheckoutUrl(bad)).toBeNull();
    }
  });
});

describe("isRefundedInFull", () => {
  it("is true only once all the money went back", () => {
    const paid = { status: "PAID" as const, paidCents: 10000, balanceCents: 0 };
    expect(isRefundedInFull({ ...paid, refundedCents: 10000 })).toBe(true);
    expect(isRefundedInFull({ ...paid, refundedCents: 4000 })).toBe(false);
    expect(isRefundedInFull(paid)).toBe(false);
    expect(isRefundedInFull({ ...paid, status: "PARTIAL", paidCents: 3000, refundedCents: 3000 })).toBe(true);
  });
});

describe("payOptions", () => {
  const base = { status: "SENT" as const, depositCents: 3000, paidCents: 0, balanceCents: 10000 };
  it("offers the deposit and the full amount first", () => {
    expect(payOptions(base)).toEqual([
      { part: "DEPOSIT", cents: 3000 },
      { part: "FULL", cents: 10000 },
    ]);
  });
  it("offers the balance once the deposit is in", () => {
    expect(payOptions({ ...base, status: "PARTIAL", paidCents: 3000, balanceCents: 7000 })).toEqual([{ part: "BALANCE", cents: 7000 }]);
  });
  it("offers one button without a deposit and none when closed", () => {
    expect(payOptions({ ...base, depositCents: 0 })).toEqual([{ part: "FULL", cents: 10000 }]);
    expect(payOptions({ ...base, status: "PAID", balanceCents: 0 })).toEqual([]);
    expect(payOptions({ ...base, status: "VOID" })).toEqual([]);
  });
});

describe("links and return", () => {
  it("checks the token and knows the private paths", () => {
    expect(looksLikeToken("a".repeat(32))).toBe(true);
    expect(looksLikeToken("../admin")).toBe(false);
    expect(isTokenPath("/pay/abc")).toBe(true);
    expect(isTokenPath("/book/request/abc")).toBe(true);
    expect(isTokenPath("/book/mia")).toBe(false);
  });
  it("reads only the two known return values", () => {
    expect(checkoutReturn("success")).toBe("success");
    expect(checkoutReturn("cancel")).toBe("cancel");
    expect(checkoutReturn("paid")).toBeNull();
  });
});

describe("formats", () => {
  it("shows money and the creator's zone", () => {
    expect(money(123456)).toBe("$1,234.56");
    expect(dateTime("2027-01-05T20:00:00Z", "America/New_York")).toMatch(/Jan 5, 2027.*3:00.*EST/);
    expect(dateTime("2027-01-05T20:00:00Z", "Nowhere/Nothing")).toMatch(/UTC/);
    expect(calendarDate("2027-01-05")).toBe("Jan 5, 2027");
    expect(todayIn("Pacific/Auckland", new Date("2027-01-01T20:00:00Z"))).toBe("2027-01-02");
  });
  it("reads slots in either shape", () => {
    expect(slotTimes({ slots: [{ startsAt: "a" }, "b", 1] })).toEqual(["a", "b"]);
    expect(slotTimes(null)).toEqual([]);
  });
});

describe("studioApi", () => {
  it("posts without cookies and returns the data", async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ data: { token: "t" } }), { status: 200 }));
    expect(await studioApi("/x", { a: 1 }, fetcher as typeof fetch)).toEqual({ ok: true, data: { token: "t" } });
    expect(fetcher).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ method: "POST", credentials: "omit", cache: "no-store" }));
  });
  it("reports a wrong link and a lost connection", async () => {
    const missing = vi.fn(async () => new Response("{}", { status: 404 }));
    expect(await studioApi("/x", undefined, missing as typeof fetch)).toMatchObject({ ok: false, status: 404 });
    const down = vi.fn(async () => {
      throw new Error("offline");
    });
    expect(await studioApi("/x", undefined, down as typeof fetch)).toMatchObject({ ok: false, status: 0 });
  });
});
