import type { ReactNode } from "react";

export default function SectionLabel({
  children,
  className = "text-muted",
}: {
  children: ReactNode;
  /** Colour/spacing classes, e.g. "text-lime" on dark sections. */
  className?: string;
}) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${className}`}>
      {children}
    </p>
  );
}
