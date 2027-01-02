"use client";

import { useEffect, useState } from "react";
import Button from "@/components/landing/ui/Button";
import { goToCheckout, useLock, usePoll, useResource } from "@/components/studio/hooks";
import { card, ErrorText, LoadFailed, Message, Notice, Skeleton, Title } from "@/components/studio/ui";
import {
  calendarDate,
  dateOf,
  isRefundedInFull,
  money,
  payOptions,
  studioApi,
  zoneLabel,
  type CheckoutReturn,
  type PayPart,
  type PublicInvoice,
} from "@/lib/studio";

const partLabel: Record<PayPart, string> = { DEPOSIT: "Pay deposit", BALANCE: "Pay balance", FULL: "Pay in full" };

// What had been paid when we left for Stripe, so a new payment can be told from an older one.
const paidKey = (token: string) => `studio-paid:${token}`;

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${strong ? "font-semibold text-ink" : "text-ink/80"}`}>
      <dt>{label}</dt>
      <dd className="text-right tabular-nums">{value}</dd>
    </div>
  );
}

export default function InvoiceView({ token, returned }: { token: string | null; returned: CheckoutReturn }) {
  const { result, reload, retry } = useResource<PublicInvoice>(token ? `/public/studio/invoice/${token}` : null);
  const { busy, take, release } = useLock();
  const [error, setError] = useState<string | null>(null);
  const [before, setBefore] = useState<number | null>(null);

  useEffect(() => {
    if (returned !== "success" || !token) return;
    const saved = sessionStorage.getItem(paidKey(token));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- session storage is only there in the browser
    if (saved !== null) setBefore(Number(saved));
  }, [returned, token]);

  const invoice = result?.ok ? result.data : null;
  const confirmed = !!invoice && (invoice.status === "PAID" || (before !== null && invoice.paidCents > before));
  const refundedInFull = !!invoice && isRefundedInFull(invoice);
  const confirming = returned === "success" && !!invoice && invoice.status !== "VOID" && !refundedInFull && !confirmed;
  const { gaveUp, again } = usePoll(confirming, reload);

  if (!result) return <Skeleton />;
  if (!result.ok) {
    return result.status === 404 ? (
      <Message title="Invoice not found">
        <p>Check that you opened the full link from the email, or ask the sender for a new one.</p>
      </Message>
    ) : (
      <LoadFailed message={result.message} onRetry={retry} />
    );
  }
  const i = result.data;
  const from = i.businessName || i.creatorName;

  if (i.status === "VOID") {
    return (
      <Message title="This invoice was cancelled">
        <p>
          {from} cancelled invoice {i.number}. There is nothing to pay.
        </p>
      </Message>
    );
  }

  const pay = async (part: PayPart) => {
    if (!take()) return;
    setError(null);
    const res = await studioApi<{ checkoutUrl: string }>(`/public/studio/invoice/${token}/pay`, { part });
    if (res.ok) {
      sessionStorage.setItem(paidKey(token!), String(i.paidCents));
      if (goToCheckout(res.data?.checkoutUrl)) return;
      setError("We could not open the payment page. Try again, or ask the sender.");
    } else {
      setError(res.message);
      void reload();
    }
    release();
  };

  const refunded = i.refundedCents ?? 0;
  const options = confirming ? [] : payOptions(i);

  return (
    <article>
      {i.logoUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- a short-lived signed address
        <img src={i.logoUrl} alt="" referrerPolicy="no-referrer" className="mb-4 max-h-16 max-w-[180px] object-contain" />
      )}
      <Title>Invoice {i.number}</Title>
      <p className="mt-3 break-words text-base text-ink/80">
        From {from} to {i.clientName}
      </p>
      {i.address && <p className="mt-1 text-sm whitespace-pre-line text-muted">{i.address}</p>}
      {i.taxId && <p className="mt-1 text-sm break-words text-muted">Tax ID {i.taxId}</p>}
      {i.dueDate && i.status !== "PAID" && !refundedInFull && (
        <p className={`mt-1 text-sm ${i.overdue ? "font-semibold text-clay-text" : "text-muted"}`}>
          {i.overdue ? "Overdue. Was due" : "Due"} {calendarDate(i.dueDate)} ({zoneLabel(i.timeZone)})
        </p>
      )}

      {refundedInFull ? (
        <Notice tone="bg-sunken">Your payment was refunded. There is nothing to pay.</Notice>
      ) : i.status === "PAID" ? (
        refunded > 0 ? (
          <Notice tone="bg-sunken">
            This invoice is paid. {money(refunded)} was refunded to you.
          </Notice>
        ) : (
          <Notice tone="bg-sage">This invoice is paid. Thank you.</Notice>
        )
      ) : confirming ? (
        <Notice>
          {gaveUp ? (
            <>
              <p>We have not had confirmation of your payment yet. Do not pay again. Check in a few minutes.</p>
              <Button className="mt-3" onClick={again}>
                Check again
              </Button>
            </>
          ) : (
            <p>Checking your payment. This can take a moment.</p>
          )}
        </Notice>
      ) : returned === "success" ? (
        <Notice tone="bg-sage">Your payment arrived. Thank you.</Notice>
      ) : returned === "cancel" ? (
        <Notice tone="bg-sunken">You left the payment page before finishing. You can pay below.</Notice>
      ) : null}

      <div className={`mt-6 ${card}`}>
        <ul className="divide-y divide-stone">
          {i.lines.map((l, n) => (
            <li key={n} className="flex items-start justify-between gap-4 py-3 first:pt-0">
              <div className="min-w-0">
                <p className="break-words text-ink">{l.description}</p>
                <p className="text-sm text-muted tabular-nums">
                  {l.qty} × {money(l.unitPriceCents)}
                </p>
              </div>
              <p className="text-ink tabular-nums">{money(l.qty * l.unitPriceCents)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t border-stone pt-4">
          <Row label="Subtotal" value={money(i.subtotalCents)} />
          {i.discountCents > 0 && <Row label="Discount" value={`-${money(i.discountCents)}`} />}
          {i.taxCents > 0 && <Row label={`Tax (${i.taxBp / 100}%)`} value={money(i.taxCents)} />}
          <Row label="Total" value={money(i.totalCents)} strong />
          {i.depositCents > 0 && <Row label="Deposit" value={money(i.depositCents)} />}
          {i.paidCents > 0 && <Row label="Paid" value={money(i.paidCents)} />}
          {refunded > 0 && <Row label="Refunded" value={money(refunded)} />}
          <Row label="Balance due" value={money(i.balanceCents)} strong />
        </dl>
        {!!i.payments?.length && (
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {i.payments.map((p, n) => (
              <li key={n}>
                {money(p.amountCents)} paid {dateOf(p.paidAt, i.timeZone)}
              </li>
            ))}
          </ul>
        )}
        {options.length > 0 &&
          (i.cardPayments === false ? (
            <p className="mt-6 text-sm text-muted">Card payment is not available. Ask {from} how to pay.</p>
          ) : (
            <div className="mt-6 flex flex-col gap-3">
              {options.map((o, n) => (
                <Button
                  key={o.part}
                  disabled={busy}
                  onClick={() => pay(o.part)}
                  className={`w-full disabled:cursor-not-allowed disabled:opacity-60 ${n ? "!border !border-brand !bg-transparent !text-brand" : ""}`}
                >
                  {partLabel[o.part]} · {money(o.cents)}
                </Button>
              ))}
              {busy && <p className="text-center text-sm text-muted">Opening payment...</p>}
            </div>
          ))}
        <ErrorText>{error}</ErrorText>
      </div>

      {i.notes && (
        <section className="mt-6">
          <h2 className="text-sm font-semibold text-ink">Notes</h2>
          <p className="mt-2 text-sm break-words whitespace-pre-line text-ink/80">{i.notes}</p>
        </section>
      )}

      {i.cardPayments !== false && (
        <p className="mt-6 text-center text-sm text-muted">
          Payments are processed securely by Stripe. Your card details are not stored by the creator or Makora.
        </p>
      )}
    </article>
  );
}
