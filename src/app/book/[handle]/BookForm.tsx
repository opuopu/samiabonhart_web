"use client";

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/landing/ui/Button";
import { goToCheckout, useLock, useResource } from "@/components/studio/hooks";
import { card, ErrorText, Field, Honeypot, LoadFailed, Message, Skeleton, TextArea, Title } from "@/components/studio/ui";
import {
  looksLikeEmail,
  money,
  slotTimes,
  studioApi,
  timeOnly,
  todayIn,
  zoneLabel,
  type ApiResult,
  type BookingPage,
  type BookingService,
} from "@/lib/studio";

const deposit = (s: BookingService) => Math.round((s.priceCents * s.depositPct) / 100);

const choice =
  "cursor-pointer rounded-md border border-stone bg-surface has-checked:border-brand has-checked:bg-tint has-focus-visible:ring-2 has-focus-visible:ring-brand";

export default function BookForm({ handle }: { handle: string }) {
  const path = `/public/studio/book/${encodeURIComponent(handle)}`;
  const { result, retry } = useResource<BookingPage>(path);
  const { busy, take, release } = useLock();
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [slots, setSlots] = useState<{ key: string; result: ApiResult<unknown> } | null>(null);
  const [round, setRound] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);

  const query = serviceId && date ? `${path}/slots?${new URLSearchParams({ serviceId, date })}` : null;
  const key = `${query}#${round}`;

  useEffect(() => {
    if (!query) return;
    let live = true;
    studioApi(query).then((r) => live && setSlots({ key: `${query}#${round}`, result: r }));
    return () => {
      live = false;
    };
  }, [query, round]);

  if (!result) return <Skeleton />;
  if (!result.ok) {
    return result.status === 404 ? (
      <Message title="Booking is not open">
        <p>This booking link is not right, or it is switched off.</p>
      </Message>
    ) : (
      <LoadFailed message={result.message} onRetry={retry} />
    );
  }
  const page = result.data;
  const who = page.businessName || page.creatorName;
  if (!page.services.length) {
    return (
      <Message title={`Book ${who}`}>
        <p>There is nothing to book right now.</p>
      </Message>
    );
  }

  const service = page.services.find((s) => s.id === serviceId);
  const current = slots?.key === key ? slots.result : null;
  const times = current?.ok ? slotTimes(current.data) : [];
  const due = service ? deposit(service) : 0;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!service) return setError("Choose a service.");
    if (!date || !startsAt) return setError("Choose a date and a time.");
    if (!name.trim()) return setError("Enter your name.");
    if (!looksLikeEmail(email)) return setError("Enter an email address like name@example.com.");
    if (!take()) return;
    setError(null);
    const res = await studioApi<{ token: string; checkoutUrl: string | null }>(path, {
      serviceId,
      startsAt,
      name: name.trim(),
      email: email.trim(),
      message: message.trim() || undefined,
      website,
    });
    if (!res.ok) {
      setError(res.message);
      // Only a taken time is dropped and the list asked for again. After any other fault the choice stays.
      if (res.status === 409) {
        setStartsAt("");
        setRound((n) => n + 1);
      }
      return release();
    }
    if (res.data?.checkoutUrl) {
      if (goToCheckout(res.data.checkoutUrl)) return;
      setError("We could not open the payment page. Your time is not booked yet. Try again later.");
      return release();
    }
    // A hidden field that was filled in gets an OK with no token.
    // A full load, not a client transition, so error reporting never sees the token in the address.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the full load is wanted
    if (res.data?.token) return window.location.assign(`/book/request/${encodeURIComponent(res.data.token)}`);
    setError("Something went wrong. Please try again.");
    release();
  };

  return (
    <section>
      <Title>Book {who}</Title>
      <p className="mt-3 text-sm text-muted">Times are in {zoneLabel(page.timeZone)}.</p>
      <form onSubmit={submit} noValidate className={`mt-6 space-y-6 ${card}`}>
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-ink">Service</legend>
          <div className="mt-2 space-y-2">
            {page.services.map((s) => (
              <label key={s.id} className={`flex items-center gap-3 p-4 ${choice}`}>
                <input
                  type="radio"
                  name="service"
                  checked={serviceId === s.id}
                  onChange={() => {
                    setServiceId(s.id);
                    setStartsAt("");
                  }}
                  className="size-5 shrink-0 accent-brand"
                />
                <span className="min-w-0 flex-1">
                  <span className="block break-words text-ink">{s.name}</span>
                  <span className="block text-sm text-muted">
                    {s.durationMin} min{s.depositPct > 0 ? ` · ${money(deposit(s))} deposit` : ""}
                  </span>
                </span>
                <span className="text-ink tabular-nums">{money(s.priceCents)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          label="Date"
          type="date"
          required
          min={todayIn(page.timeZone)}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setStartsAt("");
          }}
        />

        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-ink">Time</legend>
          <div className="mt-2" aria-live="polite">
            {!query ? (
              <p className="text-sm text-muted">Choose a service and a date to see free times.</p>
            ) : !current ? (
              <div aria-busy="true" aria-label="Loading times" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {[0, 1, 2, 3].map((n) => (
                  <div key={n} className="h-11 rounded-md bg-sunken" />
                ))}
              </div>
            ) : !current.ok ? (
              <div className="text-sm text-clay-text">
                <p>{current.message}</p>
                <button type="button" onClick={() => setRound((n) => n + 1)} className="h-10 cursor-pointer font-semibold text-brand">
                  Try again
                </button>
              </div>
            ) : !times.length ? (
              <p className="text-sm text-muted">No free times that day. Try another date.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {times.map((t) => (
                  <label key={t} className={`flex h-11 items-center justify-center text-sm text-ink ${choice}`}>
                    <input type="radio" name="time" checked={startsAt === t} onChange={() => setStartsAt(t)} className="sr-only" />
                    {timeOnly(t, page.timeZone)}
                  </label>
                ))}
              </div>
            )}
          </div>
        </fieldset>

        <Field label="Your name" autoComplete="name" maxLength={120} required value={name} onChange={(e) => setName(e.target.value)} />
        <Field label="Email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextArea label="Message (optional)" maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} />
        <Honeypot value={website} onChange={setWebsite} />

        <div>
          <Button type="submit" disabled={busy} className="w-full disabled:cursor-not-allowed disabled:opacity-60">
            {busy ? "Sending..." : due > 0 ? `Pay ${money(due)} deposit` : "Send request"}
          </Button>
          <ErrorText>{error}</ErrorText>
          <p className="mt-3 text-sm text-muted">{who} gets your name, email and message, and then confirms the time.</p>
        </div>
      </form>
    </section>
  );
}
