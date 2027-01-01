"use client";

import { useId, useState, type FormEvent } from "react";
import Button from "@/components/landing/ui/Button";
import { useLock } from "@/components/studio/hooks";
import { card, ErrorText, Field, Honeypot, inputClass, TextArea } from "@/components/studio/ui";
import { looksLikeEmail, studioApi } from "@/lib/studio";

const ranges = ["1-10", "11-50", "51-200", "200+"];
const empty = { name: "", agencyName: "", workEmail: "", creatorsRange: "", message: "", website: "" };

export default function LeadForm() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { busy, take, release } = useLock();
  const rangeId = useId();
  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.agencyName.trim()) return setError("Enter your name and your agency's name.");
    if (!looksLikeEmail(form.workEmail)) return setError("Enter an email address like name@agency.com.");
    if (!form.creatorsRange) return setError("Choose how many creators you work with.");
    if (!take()) return;
    setError(null);
    const res = await studioApi("/agency/leads", {
      name: form.name.trim(),
      agencyName: form.agencyName.trim(),
      workEmail: form.workEmail.trim(),
      creatorsRange: form.creatorsRange,
      message: form.message.trim() || undefined,
      source: "WEBSITE",
      website: form.website,
    });
    release();
    if (res.ok) {
      setForm(empty);
      return setSent(true);
    }
    // The only 404 here is STUDIO_OFF: switched off while the page was open.
    setError(res.status === 404 ? "We are not taking agency requests right now. Email hello@getmakora.app." : res.message);
  };

  if (sent) {
    return (
      <section aria-live="polite" className={`self-start ${card}`}>
        <h2 className="font-serif text-[26px] text-ink">Request sent</h2>
        <p className="mt-3 text-ink/80">Thank you. We will email you to set a time.</p>
      </section>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Book a call" className={`self-start space-y-5 ${card}`}>
      <h2 className="font-serif text-[26px] text-ink">Book a call</h2>
      <Field label="Your name" autoComplete="name" maxLength={120} required value={form.name} onChange={set("name")} />
      <Field label="Agency name" autoComplete="organization" maxLength={120} required value={form.agencyName} onChange={set("agencyName")} />
      <Field label="Work email" type="email" autoComplete="email" maxLength={254} required value={form.workEmail} onChange={set("workEmail")} />
      <div>
        <label htmlFor={rangeId} className="text-sm font-semibold text-ink">
          Creators you work with
        </label>
        <select id={rangeId} required value={form.creatorsRange} onChange={set("creatorsRange")} className={inputClass}>
          <option value="" disabled>
            Choose
          </option>
          {ranges.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <TextArea label="Message (optional)" maxLength={1000} value={form.message} onChange={set("message")} />
      <Honeypot value={form.website} onChange={(v) => setForm((f) => ({ ...f, website: v }))} />
      <Button type="submit" disabled={busy} className="w-full disabled:cursor-not-allowed disabled:opacity-60">
        {busy ? "Sending..." : "Book a call"}
      </Button>
      <ErrorText>{error}</ErrorText>
    </form>
  );
}
