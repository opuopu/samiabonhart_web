import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import Button from "@/components/landing/ui/Button";

export function Shell({ children, width = "max-w-[640px]" }: { children: ReactNode; width?: string }) {
  return (
    <>
      <Nav />
      <main className="flex-1 bg-page py-10 md:py-16">
        <Container>
          <div className={`mx-auto ${width}`}>{children}</div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export const card = "rounded-xl bg-surface p-5 shadow-sm ring-1 ring-stone md:p-8";

export function Title({ children }: { children: ReactNode }) {
  return <h1 className="font-serif text-[30px] leading-[1.15] break-words text-ink md:text-[40px]">{children}</h1>;
}

/** A short message that replaces the page: wrong link, closed, done. */
export function Message({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section aria-live="polite">
      <Title>{title}</Title>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

export function Notice({ children, tone = "bg-tint" }: { children: ReactNode; tone?: string }) {
  return (
    <div role="status" className={`mt-6 rounded-md ${tone} p-4 text-sm leading-relaxed text-ink`}>
      {children}
    </div>
  );
}

export function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return children ? (
    <p id={id} role="alert" className="mt-4 text-sm font-medium text-clay-text">
      {children}
    </p>
  ) : null;
}

export function LoadFailed({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Message title="This page did not load">
      <p>{message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </Message>
  );
}

export function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="h-10 w-2/3 rounded-md bg-sunken" />
      <div className={`mt-8 space-y-4 ${card}`}>
        <div className="h-4 w-1/2 rounded bg-sunken" />
        <div className="h-4 w-full rounded bg-sunken" />
        <div className="h-4 w-5/6 rounded bg-sunken" />
        <div className="h-12 w-full rounded-full bg-sunken" />
      </div>
    </div>
  );
}

const control =
  "mt-2 block w-full min-w-0 border border-stone bg-surface text-[16px] text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand";

export const inputClass = `${control} h-12 rounded-full px-5`;

export function Field({ label, hint, ...props }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input id={id} className={inputClass} aria-describedby={hint ? `${id}-hint` : undefined} {...props} />
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, ...props }: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <textarea id={id} rows={4} className={`${control} rounded-md px-5 py-3`} {...props} />
    </div>
  );
}

/** A field people never see. Only bots fill it, and the API then saves nothing. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
