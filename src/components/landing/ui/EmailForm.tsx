"use client";

import { useId, useState, type FormEvent } from "react";
import Icon from "./Icon";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Pill email input with a submit button. Validates on the client only for now;
 * it will post to the waitlist endpoint once that API is wired up.
 */
export default function EmailForm({
  buttonLabel,
  arrow = false,
  className = "",
}: {
  buttonLabel: string;
  arrow?: boolean;
  className?: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <p
        role="status"
        className={`flex h-12 items-center gap-2 text-[15px] font-semibold text-brand ${className}`}
      >
        <Icon name="check" size={18} />
        You’re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          autoComplete="email"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="h-12 w-full min-w-0 shrink-0 rounded-full sm:w-auto sm:flex-1 border border-stone bg-surface px-5 text-[15px] text-ink outline-none placeholder:text-muted focus:border-brand"
        />
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-inverse"
        >
          {buttonLabel}
          {arrow && <Icon name="arrow-right" size={18} />}
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-2 pl-5 text-[13px] text-clay-text">
          {error}
        </p>
      )}
    </form>
  );
}
