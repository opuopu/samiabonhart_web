// Makora Studio public pages: the shapes the API answers with, small helpers and the one fetch call.
// No cookies and no referrer go with any request, and nothing is cached.

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

type From = { creatorName: string; businessName?: string | null; timeZone?: string | null };

export type PublicInvoice = From & {
  number: string;
  status: "SENT" | "PARTIAL" | "PAID" | "VOID";
  overdue?: boolean;
  logoUrl?: string | null;
  address?: string | null;
  taxId?: string | null;
  clientName: string;
  lines: { description: string; qty: number; unitPriceCents: number }[];
  subtotalCents: number;
  discountCents: number;
  taxBp: number;
  taxCents: number;
  totalCents: number;
  depositCents: number;
  paidCents: number;
  /** Missing on an older server. */
  refundedCents?: number;
  balanceCents: number;
  dueDate: string | null;
  notes?: string | null;
  payments?: { amountCents: number; paidAt: string }[];
  /** False when the creator cannot take card payments. */
  cardPayments?: boolean;
};

export type ContractDocument = {
  number: string;
  title: string;
  notice: string;
  /** `fill` marks what the creator filled in. */
  clauses: { n: number; heading: string; runs: { text: string; fill: boolean }[] }[];
};

export type PublicContract = From & {
  title: string;
  status: "SENT" | "SIGNED" | "DECLINED" | "EXPIRED" | "VOID";
  clientName: string;
  bodyText?: string | null;
  pdfUrl?: string | null;
  hash: string | null;
  /** False while the creator's account is paused. Missing on an older server. */
  canSign?: boolean;
  consentText?: string | null;
  expiresAt?: string | null;
  decidedAt?: string | null;
  signerName?: string | null;
  /** The fields below are missing on an older server. `document` is also null for an uploaded PDF. */
  document?: ContractDocument | null;
  consentShort?: string | null;
  creatorSignerName?: string | null;
  creatorSignedAt?: string | null;
  asksPortfolio?: boolean;
  noPortfolio?: boolean | null;
};

/** The signed PDF of a contract, opened with the same link. */
export const signedCopyUrl = (token: string) => `${API}/public/studio/contract/${token}/pdf`;

export type BookingService = { id: string; name: string; durationMin: number; priceCents: number; depositPct: number };

export type BookingPage = From & { handle: string; photo?: string | null; services: BookingService[] };

export type BookingRequest = From & {
  /** The creator cancelled it after accepting. */
  cancelled?: boolean;
  status: "AWAITING_DEPOSIT" | "PENDING" | "ACCEPTED" | "DECLINED" | "EXPIRED";
  handle?: string | null;
  serviceName: string;
  durationMin: number;
  priceCents: number;
  depositCents: number;
  depositPaid: boolean;
  name: string;
  startsAt: string;
  /** Only while the deposit is still unpaid. */
  checkoutUrl?: string | null;
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; message: string };

/** One call to the public API. Never throws. Status 0 means we could not reach it. */
export async function studioApi<T>(path: string, body?: unknown, fetcher: typeof fetch = fetch): Promise<ApiResult<T>> {
  try {
    const res = await fetcher(`${API}${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
    const json = (await res.json().catch(() => null)) as { data?: T; message?: string; errorSources?: { message?: string }[] } | null;
    if (res.ok && json) return { ok: true, data: json.data as T };
    if (res.status === 429) return { ok: false, status: 429, message: "Too many tries. Wait a few minutes and try again." };
    const detail = res.status >= 400 && res.status < 500 ? json?.errorSources?.[0]?.message || json?.message : undefined;
    return { ok: false, status: res.status, message: detail || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, status: 0, message: "We could not reach Makora. Check your connection and try again." };
  }
}

/** The shape of a public link token. Anything else is not sent to the API. */
export const looksLikeToken = (token: string) => /^[A-Za-z0-9_-]{32,128}$/.test(token);

/** The paths that carry a private token. Error reporting stays off on them. */
export const isTokenPath = (path: string) => /^\/(pay|sign|book\/request)\//.test(path);

/** The address only when it is Stripe Checkout, otherwise null. We never send anyone elsewhere to pay. */
export function safeCheckoutUrl(url: unknown): string | null {
  if (typeof url !== "string") return null;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.host === "checkout.stripe.com" && !u.username && !u.password ? u.href : null;
  } catch {
    return null;
  }
}

export type CheckoutReturn = "success" | "cancel" | null;

/** What the address says after Stripe. It is only a hint: payment is confirmed by asking the API. */
export const checkoutReturn = (value: unknown): CheckoutReturn =>
  value === "success" ? "success" : value === "cancel" ? "cancel" : null;

export type PayPart = "DEPOSIT" | "BALANCE" | "FULL";

/** All the money went back. A paid invoice stays PAID, a part-paid one has no balance left. */
export const isRefundedInFull = (i: Pick<PublicInvoice, "status" | "paidCents" | "balanceCents" | "refundedCents">) =>
  i.status === "PAID" ? i.paidCents > 0 && (i.refundedCents ?? 0) >= i.paidCents : i.status === "PARTIAL" && i.balanceCents <= 0;

/** The buttons to offer for an invoice, the first one being the main one. */
export function payOptions(i: Pick<PublicInvoice, "status" | "depositCents" | "paidCents" | "balanceCents">): { part: PayPart; cents: number }[] {
  if ((i.status !== "SENT" && i.status !== "PARTIAL") || i.balanceCents <= 0) return [];
  const deposit = Math.min(i.depositCents - i.paidCents, i.balanceCents);
  if (deposit > 0 && deposit < i.balanceCents) {
    return [
      { part: "DEPOSIT", cents: deposit },
      { part: "FULL", cents: i.balanceCents },
    ];
  }
  return [{ part: i.paidCents > 0 ? "BALANCE" : "FULL", cents: i.balanceCents }];
}

export const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

function zone(timeZone?: string | null): string {
  try {
    if (timeZone) {
      new Intl.DateTimeFormat("en-US", { timeZone });
      return timeZone;
    }
  } catch {
    // An unknown zone name falls back to UTC, which is always shown next to the time.
  }
  return "UTC";
}

const fmt = (value: string, options: Intl.DateTimeFormatOptions) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("en-US", options).format(date);
};

/** "Tue, Jan 5, 2027, 3:00 PM EST" in the creator's time zone. */
export const dateTime = (iso: string, timeZone?: string | null) =>
  fmt(iso, { timeZone: zone(timeZone), weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });

export const timeOnly = (iso: string, timeZone?: string | null) => fmt(iso, { timeZone: zone(timeZone), hour: "numeric", minute: "2-digit" });

/** "Jan 5, 2027" for an instant, in the creator's time zone. */
export const dateOf = (iso: string, timeZone?: string | null) =>
  fmt(iso, { timeZone: zone(timeZone), year: "numeric", month: "short", day: "numeric" });

/** A `YYYY-MM-DD` date is already the creator's day, so it is not moved between zones. */
export const calendarDate = (day: string) => fmt(`${day.slice(0, 10)}T00:00:00Z`, { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" });

export const zoneLabel = (timeZone?: string | null) => zone(timeZone).replace(/_/g, " ");

/** Today as `YYYY-MM-DD` where the creator is. */
export const todayIn = (timeZone?: string | null, now: Date = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: zone(timeZone), year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

/** Start times from the slots call, whether it answers with strings or `{ startsAt }`, bare or wrapped. */
export function slotTimes(data: unknown): string[] {
  const list = Array.isArray(data) ? data : (data as { slots?: unknown } | null)?.slots;
  if (!Array.isArray(list)) return [];
  return list
    .map((s) => (typeof s === "string" ? s : (s as { startsAt?: unknown } | null)?.startsAt))
    .filter((s): s is string => typeof s === "string");
}

export const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
