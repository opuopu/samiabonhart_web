"use client";

import { useId } from "react";
import { motion } from "motion/react";

export type Audience = "creator" | "create";

const tabs: { id: Audience; label: string }[] = [
  { id: "creator", label: "I’m a creator" },
  { id: "create", label: "I want to create" },
];

export default function AudienceTabs({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Audience;
  onChange: (value: Audience) => void;
}) {
  const pillId = useId();
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-full bg-sunken p-1">
      {tabs.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={`relative h-10 cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-colors sm:px-5 ${
              active ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-surface shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
