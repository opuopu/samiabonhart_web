"use client";

import { Fragment, useState, type FormEvent } from "react";
import Button, { buttonClasses } from "@/components/landing/ui/Button";
import { useLock, useResource } from "@/components/studio/hooks";
import { card, ErrorText, Field, LoadFailed, Message, Skeleton, Title } from "@/components/studio/ui";
import { dateTime, signedCopyUrl, studioApi, type ContractDocument, type PublicContract } from "@/lib/studio";

const CONSENT = "I have read this contract. I agree to it and to signing it electronically.";
const secondary = "!border !border-brand !bg-transparent !text-brand";

/** The portfolio box comes in the text as "[ ]". */
function withBox(text: string, ticked: boolean) {
  return text.split("[ ]").flatMap((part, n) =>
    n === 0
      ? [part]
      : [
          <span
            key={n}
            role="img"
            aria-label={ticked ? "Ticked box" : "Empty box"}
            className="inline-flex size-3.5 items-center justify-center border border-ink align-[-2px] text-xs leading-none"
          >
            {ticked && "✓"}
          </span>,
          part,
        ],
  );
}

function Clauses({ doc, ticked }: { doc: ContractDocument; ticked: boolean }) {
  return (
    <div className={`mt-6 ${card}`}>
      {doc.notice && (
        <p className="rounded-md bg-sunken p-4 text-sm leading-relaxed break-words text-ink/80">{doc.notice}</p>
      )}
      <h2 className="mt-6 font-serif text-2xl text-ink">Agreement</h2>
      <ol className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink">
        {doc.clauses.map((clause) => (
          <li key={clause.n} className="flex gap-2">
            <span className="w-7 shrink-0 font-semibold tabular-nums">{clause.n}.</span>
            <p className="min-w-0 wrap-anywhere whitespace-pre-wrap">
              <strong className="font-semibold">{/[.?!:]$/.test(clause.heading) ? clause.heading : `${clause.heading}.`}</strong>{" "}
              {clause.runs.map((run, n) =>
                run.fill ? (
                  <span key={n} className="font-medium underline underline-offset-4">
                    {withBox(run.text, ticked)}
                  </span>
                ) : (
                  <Fragment key={n}>{withBox(run.text, ticked)}</Fragment>
                ),
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Signature({ party, name, detail, signedAt }: { party: string; name: string; detail: string; signedAt?: string | null }) {
  return (
    <div className="min-w-0 rounded-xl bg-surface p-5 ring-1 ring-stone">
      <p className="text-sm font-semibold text-muted">{party}</p>
      <p className="mt-2 border-b border-ink pb-1 font-serif text-2xl wrap-anywhere text-ink italic">{name}</p>
      <p className="mt-2 text-sm wrap-anywhere text-muted">
        {name} · {detail}
      </p>
      {signedAt && <p className="mt-1 text-sm text-muted">Signed {signedAt}</p>}
    </div>
  );
}

/** The creator signs when sending. The client's signature joins it once they have signed. */
function Signatures({ contract: c }: { contract: PublicContract }) {
  const signed = c.status === "SIGNED";
  const creator = c.creatorSignedAt ? c.creatorSignerName || c.creatorName : null;
  if (!creator && !signed) return null;
  return (
    <section className="mt-6">
      <h2 className="font-serif text-2xl text-ink">Signatures</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {creator && (
          <Signature
            party="Creator"
            name={creator}
            detail={c.businessName || "Creator"}
            signedAt={dateTime(c.creatorSignedAt!, c.timeZone)}
          />
        )}
        {signed && (
          <Signature
            party="Client"
            name={c.signerName || c.clientName}
            detail={c.clientName}
            signedAt={c.decidedAt ? dateTime(c.decidedAt, c.timeZone) : null}
          />
        )}
      </div>
      {signed && c.noPortfolio && <p className="mt-4 text-sm text-ink">Client does not allow portfolio use.</p>}
    </section>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: string }) {
  return (
    <label className="mt-4 flex min-h-10 cursor-pointer items-start gap-3 py-2 text-sm leading-relaxed text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-brand"
      />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </label>
  );
}

function Document({ contract }: { contract: PublicContract }) {
  const pdf = contract.pdfUrl && /^https?:\/\//.test(contract.pdfUrl) ? contract.pdfUrl : null;
  if (pdf) {
    return (
      <div className={`mt-6 ${card}`}>
        <p className="text-ink/80">The contract is a PDF.{contract.status === "SENT" && " Read all of it before you sign."}</p>
        <a href={pdf} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", `mt-4 ${secondary}`)}>
          Open the contract
        </a>
      </div>
    );
  }
  return (
    <div className={`mt-6 ${card}`}>
      <p className="text-[15px] leading-relaxed break-words whitespace-pre-wrap text-ink">{contract.bodyText}</p>
    </div>
  );
}

export default function ContractView({ token }: { token: string | null }) {
  const { result, reload, retry } = useResource<PublicContract>(token ? `/public/studio/contract/${token}` : null);
  const { busy, take, release } = useLock();
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [noPortfolio, setNoPortfolio] = useState(false);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!result) return <Skeleton />;
  if (!result.ok) {
    return result.status === 404 ? (
      <Message title="Contract not found">
        <p>Check that you opened the full link from the email, or ask the sender for a new one.</p>
      </Message>
    ) : (
      <LoadFailed message={result.message} onRetry={retry} />
    );
  }
  const c = result.data;
  const from = c.businessName || c.creatorName;
  const decided = c.decidedAt ? ` on ${dateTime(c.decidedAt, c.timeZone)}` : "";

  const doc = c.document;

  if (c.status === "SIGNED") {
    const uploaded = !doc && !c.bodyText;
    return (
      <>
        <Message title="Contract signed">
          <p>
            {c.signerName || c.clientName} signed &ldquo;{c.title}&rdquo;
            {decided}. A signed copy is sent by email to you and {from}.
          </p>
        </Message>
        <a
          href={signedCopyUrl(token!)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("primary", "mt-6 w-full sm:w-auto")}
        >
          Download signed copy
        </a>
        {doc ? (
          <>
            <h2 className="mt-10 font-serif text-[26px] leading-tight break-words text-ink">{doc.title}</h2>
            <p className="mt-2 text-sm break-words text-muted">Document {doc.number}</p>
            <Clauses doc={doc} ticked={!!c.noPortfolio} />
          </>
        ) : (
          !uploaded && <Document contract={c} />
        )}
        <Signatures contract={c} />
      </>
    );
  }
  if (c.status === "DECLINED") {
    return (
      <Message title="Contract declined">
        <p>
          &ldquo;{c.title}&rdquo; was declined{decided}. To change your mind, ask {from} for a new one.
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
  if (c.status === "EXPIRED" || (c.expiresAt && Date.parse(c.expiresAt) < Date.now())) {
    return (
      <Message title="This link has expired">
        <p>Ask {from} for a new one.</p>
      </Message>
    );
  }

  const act = async (action: "sign" | "decline", body: object) => {
    if (!take()) return;
    setError(null);
    const res = await studioApi(`/public/studio/contract/${token}/${action}`, body);
    if (!res.ok) setError(res.message);
    // The new state comes from the API, never from the button that was pressed.
    await reload();
    setAsking(false);
    release();
    // The result is at the top, and the button that was pressed is at the end of a long page.
    if (res.ok) window.scrollTo({ top: 0 });
  };

  const paused = c.canSign === false;
  const sign = (e: FormEvent) => {
    e.preventDefault();
    if (paused) return;
    const fullName = name.trim();
    if (fullName.length < 2) return setError("Type your full name.");
    if (!agree) return setError("Tick the box to agree before signing.");
    void act("sign", { fullName, agree: true, hash: c.hash, ...(c.asksPortfolio && { noPortfolio }) });
  };

  return (
    <article>
      <Title>{doc?.title || c.title}</Title>
      {doc && <p className="mt-3 text-sm break-words text-muted">Document {doc.number}</p>}
      <p className="mt-3 break-words text-base text-ink/80">
        From {from} to {c.clientName}
      </p>
      {c.expiresAt && <p className="mt-1 text-sm text-muted">Open until {dateTime(c.expiresAt, c.timeZone)}</p>}

      {doc ? <Clauses doc={doc} ticked={!!c.noPortfolio} /> : <Document contract={c} />}
      <Signatures contract={c} />

      <form onSubmit={sign} noValidate className={`mt-6 ${card}`}>
        {paused ? (
          <p className="text-sm text-ink">This contract cannot be signed right now. Please contact {from}.</p>
        ) : (
          <>
            <h2 className="mb-4 font-serif text-2xl text-ink">Your signature</h2>
            <Field
              label="Your full name"
              autoComplete="name"
              maxLength={120}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {c.asksPortfolio && (
              <Check checked={noPortfolio} onChange={setNoPortfolio}>
                Client does not allow portfolio use
              </Check>
            )}
            {c.consentShort && (
              <p className="mt-4 text-sm leading-relaxed break-words text-ink/80">{c.consentText || CONSENT}</p>
            )}
            <Check checked={agree} onChange={setAgree}>
              {c.consentShort || c.consentText || CONSENT}
            </Check>
          </>
        )}
        <ErrorText>{error}</ErrorText>
        {asking ? (
          <div role="alertdialog" aria-label="Decline this contract?" className="mt-6 rounded-md bg-sunken p-4">
            <p className="text-sm text-ink">Decline this contract? {from} will be told, and you cannot sign it after.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button autoFocus disabled={busy} onClick={() => act("decline", {})} className="disabled:opacity-60">
                {busy ? "Declining..." : "Yes, decline"}
              </Button>
              <Button disabled={busy} onClick={() => setAsking(false)} className={secondary}>
                Keep it
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {!paused && (
              <Button type="submit" disabled={busy} className="disabled:cursor-not-allowed disabled:opacity-60">
                {busy ? "Signing..." : "Sign contract"}
              </Button>
            )}
            <Button disabled={busy} onClick={() => setAsking(true)} className={secondary}>
              Decline
            </Button>
          </div>
        )}
      </form>
    </article>
  );
}
