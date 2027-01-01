"use client";

import { useState, type FormEvent } from "react";
import Button, { buttonClasses } from "@/components/landing/ui/Button";
import { useLock, useResource } from "@/components/studio/hooks";
import {
  card,
  ErrorText,
  Field,
  LoadFailed,
  Message,
  Skeleton,
  Title,
} from "@/components/studio/ui";
import { dateTime, studioApi, type PublicContract } from "@/lib/studio";

const CONSENT =
  "I have read this contract. I agree to it and to signing it electronically.";
const secondary = "!border !border-brand !bg-transparent !text-brand";

function Document({ contract }: { contract: PublicContract }) {
  const pdf =
    contract.pdfUrl && /^https?:\/\//.test(contract.pdfUrl)
      ? contract.pdfUrl
      : null;
  if (pdf) {
    return (
      <div className={`mt-6 ${card}`}>
        <p className="text-ink/80">
          The contract is a PDF. Read all of it before you sign.
        </p>
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("primary", `mt-4 ${secondary}`)}
        >
          Open the contract
        </a>
      </div>
    );
  }
  return (
    <div className={`mt-6 ${card}`}>
      <p className="text-[15px] leading-relaxed break-words whitespace-pre-wrap text-ink">
        {contract.bodyText}
      </p>
    </div>
  );
}

export default function ContractView({ token }: { token: string | null }) {
  const { result, reload, retry } = useResource<PublicContract>(
    token ? `/public/studio/contract/${token}` : null,
  );
  const { busy, take, release } = useLock();
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!result) return <Skeleton />;
  if (!result.ok) {
    return result.status === 404 ? (
      <Message title="Contract not found">
        <p>
          Check that you opened the full link from the email, or ask the sender
          for a new one.
        </p>
      </Message>
    ) : (
      <LoadFailed message={result.message} onRetry={retry} />
    );
  }
  const c = result.data;
  const from = c.businessName || c.creatorName;
  const decided = c.decidedAt ? ` on ${dateTime(c.decidedAt, c.timeZone)}` : "";

  if (c.status === "SIGNED") {
    return (
      <>
        <Message title="Contract signed">
          <p>
            {c.signerName || c.clientName} signed &ldquo;{c.title}&rdquo;
            {decided}. A signed copy is sent by email to you and {from}.
          </p>
        </Message>
        <Document contract={c} />
      </>
    );
  }
  if (c.status === "DECLINED") {
    return (
      <Message title="Contract declined">
        <p>
          &ldquo;{c.title}&rdquo; was declined{decided}. To change your mind,
          ask {from} to send it again.
        </p>
      </Message>
    );
  }
  if (c.status === "VOID") {
    return (
      <Message title="This contract was cancelled">
        <p>{from} cancelled it. There is nothing to sign.</p>
      </Message>
    );
  }
  // eslint-disable-next-line react-hooks/purity -- the API decides; this only hides a form it would refuse
  if (
    c.status === "EXPIRED" ||
    (c.expiresAt && Date.parse(c.expiresAt) < Date.now())
  ) {
    return (
      <Message title="This link has expired">
        <p>Ask {from} to send the contract again.</p>
      </Message>
    );
  }

  const act = async (action: "sign" | "decline", body: object) => {
    if (!take()) return;
    setError(null);
    const res = await studioApi(
      `/public/studio/contract/${token}/${action}`,
      body,
    );
    if (!res.ok) setError(res.message);
    // The new state comes from the API, never from the button that was pressed.
    await reload();
    setAsking(false);
    release();
  };

  const paused = c.canSign === false;
  const sign = (e: FormEvent) => {
    e.preventDefault();
    if (paused) return;
    const fullName = name.trim();
    if (fullName.length < 2) return setError("Type your full name.");
    if (!agree) return setError("Tick the box to agree before signing.");
    void act("sign", { fullName, agree: true, hash: c.hash });
  };

  return (
    <article>
      <Title>{c.title}</Title>
      <p className="mt-3 break-words text-base text-ink/80">
        From {from} to {c.clientName}
      </p>
      {c.expiresAt && (
        <p className="mt-1 text-sm text-muted">
          Open until {dateTime(c.expiresAt, c.timeZone)}
        </p>
      )}

      <Document contract={c} />

      <form onSubmit={sign} noValidate className={`mt-6 ${card}`}>
        {paused ? (
          <p className="text-sm text-ink">
            This contract cannot be signed right now. Please contact {from}.
          </p>
        ) : (
          <>
            <Field
              label="Your full name"
              autoComplete="name"
              maxLength={120}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label className="mt-4 flex min-h-10 cursor-pointer items-start gap-3 py-2 text-sm leading-relaxed text-ink">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-brand"
              />
              <span>{c.consentText || CONSENT}</span>
            </label>
          </>
        )}
        <ErrorText>{error}</ErrorText>
        {asking ? (
          <div
            role="alertdialog"
            aria-label="Decline this contract?"
            className="mt-6 rounded-md bg-sunken p-4"
          >
            <p className="text-sm text-ink">
              Decline this contract? {from} will be told, and you cannot sign it
              after.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button
                autoFocus
                disabled={busy}
                onClick={() => act("decline", {})}
                className="disabled:opacity-60"
              >
                {busy ? "Declining..." : "Yes, decline"}
              </Button>
              <Button
                disabled={busy}
                onClick={() => setAsking(false)}
                className={secondary}
              >
                Keep it
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {!paused && (
              <Button
                type="submit"
                disabled={busy}
                className="disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? "Signing..." : "Sign contract"}
              </Button>
            )}
            <Button
              disabled={busy}
              onClick={() => setAsking(true)}
              className={secondary}
            >
              Decline
            </Button>
          </div>
        )}
      </form>
    </article>
  );
}
