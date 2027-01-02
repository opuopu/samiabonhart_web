"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import Button from "@/components/landing/ui/Button";
import OpenInApp from "@/components/public/OpenInApp";
import { looksLikeResetToken, passwordProblem, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, submitPasswordReset } from "@/lib/resetPassword";

type State = "form" | "sending" | "done" | "expired";

const fieldBox =
  "mt-2 flex h-12 items-center rounded-full border border-stone bg-surface px-5 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand";
const fieldInput = "h-full w-full min-w-0 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted";

function Heading({ lead, accent }: { lead: string; accent: string }) {
  return (
    <h1 className="font-serif text-[34px] leading-[1.1] text-ink md:text-[44px]">
      {lead} <em className="text-clay">{accent}</em>
    </h1>
  );
}

export default function ResetForm({ token }: { token: string | null }) {
  const valid = looksLikeResetToken(token);
  const [state, setState] = useState<State>(valid ? "form" : "expired");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const passwordId = useId();
  const confirmId = useId();
  const errorId = useId();

  // The token leaves the address bar, so it is not kept in the browser history or shared by mistake.
  useEffect(() => {
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid || state === "sending") return;
    const problem = passwordProblem(password, confirm);
    if (problem) return setError(problem);
    setError(null);
    setState("sending");
    const res = await submitPasswordReset(token, password);
    if (res.ok) {
      setPassword("");
      setConfirm("");
      return setState("done");
    }
    if (res.expired) return setState("expired");
    setError(res.message);
    setState("form");
  };

  if (state === "done") {
    return (
      <section aria-live="polite">
        <Heading lead="Password" accent="changed" />
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          Your new password is saved. Open the app and log in. For your safety, every device was signed out.
        </p>
        <OpenInApp path="sign-in" label="Open the app" />
      </section>
    );
  }

  if (state === "expired") {
    return (
      <section aria-live="polite">
        <Heading lead="This link has" accent="expired" />
        <p className="mt-4 text-base leading-relaxed text-ink/80">
          A reset link works once and lasts 30 minutes. Open the app, tap &ldquo;Forgot password?&rdquo; on the log in
          screen and we will email you a new one.
        </p>
        <OpenInApp path="forgot" label="Open the app" />
      </section>
    );
  }

  const sending = state === "sending";
  return (
    <section>
      <Heading lead="Reset your" accent="password" />
      <p className="mt-4 text-base leading-relaxed text-ink/80">Choose a new password for your Makora account.</p>

      <form onSubmit={submit} noValidate className="mt-8 rounded-xl bg-surface p-6 shadow-sm ring-1 ring-stone md:p-8">
        <label htmlFor={passwordId} className="text-sm font-semibold text-ink">
          New password
        </label>
        <div className={fieldBox}>
          <input
            id={passwordId}
            name="new-password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            minLength={PASSWORD_MIN_LENGTH}
            maxLength={PASSWORD_MAX_LENGTH}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={error ? errorId : undefined}
            className={fieldInput}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="-mr-2 ml-1 h-10 min-w-12 shrink-0 cursor-pointer text-sm font-semibold text-brand"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">Use {PASSWORD_MIN_LENGTH} or more characters.</p>

        <label htmlFor={confirmId} className="mt-6 block text-sm font-semibold text-ink">
          Confirm new password
        </label>
        <div className={fieldBox}>
          <input
            id={confirmId}
            name="confirm-password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH}
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-describedby={error ? errorId : undefined}
            className={fieldInput}
          />
        </div>

        {error ? (
          <p id={errorId} role="alert" className="mt-4 text-sm font-medium text-clay-text">
            {error}
          </p>
        ) : null}

        <Button type="submit" disabled={sending} className="mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60">
          {sending ? "Saving..." : "Save password"}
        </Button>
      </form>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        Did not ask for this? You can close this page. Your password stays the same.
      </p>
    </section>
  );
}
