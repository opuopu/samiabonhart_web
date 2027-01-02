"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/landing/ui/Button";
import { goToCheckout, usePoll, useResource } from "@/components/studio/hooks";
import { card, ErrorText, LoadFailed, Message, Notice, Skeleton, Title } from "@/components/studio/ui";
import { dateTime, money, type BookingRequest, type CheckoutReturn } from "@/lib/studio";

const states: Record<BookingRequest["status"], { title: string; note: string }> = {
  AWAITING_DEPOSIT: { title: "Deposit needed", note: "Your request is sent once the deposit is paid." },
  PENDING: { title: "Request sent", note: "Waiting for a reply. We will email you." },
  ACCEPTED: { title: "Booking confirmed", note: "Your time is booked." },
  DECLINED: { title: "Request declined", note: "This time was not accepted." },
  EXPIRED: { title: "Request expired", note: "It was not confirmed in time." },
};

export default function RequestView({ token, returned }: { token: string | null; returned: CheckoutReturn }) {
  const { result, reload, retry } = useResource<BookingRequest>(token ? `/public/studio/request/${token}` : null);
  const [error, setError] = useState<string | null>(null);
  const request = result?.ok ? result.data : null;
  const confirming = returned === "success" && request?.status === "AWAITING_DEPOSIT" && !request.depositPaid;
  const { gaveUp, again } = usePoll(confirming, reload);

  if (!result) return <Skeleton />;
  if (!result.ok) {
    return result.status === 404 ? (
      <Message title="Request not found">
        <p>Check that you opened the full link from the email.</p>
      </Message>
    ) : (
      <LoadFailed message={result.message} onRetry={retry} />
    );
  }
  const r = result.data;
  const who = r.businessName || r.creatorName;
  const { title, note } = r.cancelled
    ? { title: "Session cancelled", note: `${who} cancelled this session.` }
    : (states[r.status] ?? states.PENDING);
  const closed = r.status === "DECLINED" || r.status === "EXPIRED";
  const unpaid = r.status === "AWAITING_DEPOSIT" && !r.depositPaid;

  const facts: [string, string][] = [
    ["With", who],
    ["Service", `${r.serviceName}, ${r.durationMin} min`],
    ["When", dateTime(r.startsAt, r.timeZone)],
    ["Price", money(r.priceCents)],
  ];
  if (r.depositCents > 0) facts.push(["Deposit", `${money(r.depositCents)} ${!r.depositPaid ? "not paid" : closed ? "goes back to your card" : "paid"}`]);

  return (
    <section aria-live="polite">
      <Title>{confirming ? "Checking your payment" : title}</Title>
      <p className="mt-3 text-base text-ink/80">
        {confirming ? (gaveUp ? "No confirmation yet. Do not pay again. Check in a few minutes." : "This can take a moment.") : note}
      </p>
      {confirming && gaveUp && (
        <Button className="mt-4" onClick={again}>
          Check again
        </Button>
      )}
      {returned === "cancel" && unpaid && <Notice tone="bg-sunken">You left the payment page before finishing.</Notice>}

      <dl className={`mt-6 space-y-3 ${card}`}>
        {facts.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="min-w-0 text-right break-words text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      {unpaid && !confirming && r.checkoutUrl && (
        <Button
          className="mt-6 w-full"
          onClick={() => {
            if (!goToCheckout(r.checkoutUrl)) setError("We could not open the payment page.");
          }}
        >
          Pay {money(r.depositCents)} deposit
        </Button>
      )}
      <ErrorText>{error}</ErrorText>
      {r.handle && (closed || (unpaid && !confirming && !r.checkoutUrl)) && (
        <Link href={`/book/${encodeURIComponent(r.handle)}`} className="mt-4 inline-flex h-10 items-center font-semibold text-brand">
          Choose another time
        </Link>
      )}
    </section>
  );
}
