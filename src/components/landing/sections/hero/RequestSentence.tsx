"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const FIELDS = {
  mode: ["shoot", "film", "teach me how to shoot"],
  goal: ["outfit pics", "a Reel", "a trend", "my business content", "a birthday dinner"],
  area: ["Wynwood", "Brickell", "Little Havana", "South Beach", "Coconut Grove"],
  time: ["tonight", "tomorrow", "this weekend"],
} as const;

type FieldKey = keyof typeof FIELDS;

function Word({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  // On a narrow screen a word near the right edge would push its list off the page.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!open || !list) return;
    list.style.translate = "";
    const over = list.getBoundingClientRect().right - (document.documentElement.clientWidth - 8);
    if (over > 0) list.style.translate = `${-over}px 0`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const items = listRef.current?.querySelectorAll<HTMLElement>('[role="option"]');
    const idx = Math.max(0, options.indexOf(value));
    items?.[idx]?.focus();
  }, [open, options, value]);

  function close(refocus: boolean) {
    setOpen(false);
    if (refocus) btnRef.current?.focus();
  }

  function onListKey(e: React.KeyboardEvent<HTMLUListElement>) {
    const items = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
    );
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(i + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(i - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <span ref={wrapRef} className="relative inline-block">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${value}. Change`}
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer rounded-sm border-b-[1.5px] border-brand/70 text-brand outline-none hover:border-brand transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand"
      >
        <span className="relative inline-flex overflow-hidden align-bottom">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: "60%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-60%", opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          onKeyDown={onListKey}
          className="absolute left-0 top-full z-20 mt-2 min-w-48 rounded-md border border-stone bg-surface p-1.5 font-sans text-[15px] leading-snug text-ink shadow-lg"
        >
          {options.map((o) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              tabIndex={-1}
              onClick={() => {
                onChange(o);
                close(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onChange(o);
                  close(true);
                }
              }}
              className={`cursor-pointer whitespace-nowrap rounded-sm px-3 py-2 outline-none hover:bg-tint focus:bg-tint ${
                o === value ? "font-semibold text-brand" : ""
              }`}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}

export default function RequestSentence() {
  const [v, setV] = useState<Record<FieldKey, string>>({
    mode: FIELDS.mode[0],
    goal: FIELDS.goal[0],
    area: FIELDS.area[0],
    time: FIELDS.time[0],
  });
  const set = (k: FieldKey) => (val: string) => setV((p) => ({ ...p, [k]: val }));

  return (
    <MotionConfig reducedMotion="never">
      <div className="font-serif text-[24px] leading-[1.25] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[1.1] md:tracking-[-0.015em]">
        I want someone to{" "}
        <Word label="What they do" options={FIELDS.mode} value={v.mode} onChange={set("mode")} />{" "}
        my{" "}
        <Word label="What you want" options={FIELDS.goal} value={v.goal} onChange={set("goal")} />{" "}
        in{" "}
        <span className="whitespace-nowrap">
          <Word label="Area" options={FIELDS.area} value={v.area} onChange={set("area")} />,
        </span>{" "}
        <span className="whitespace-nowrap">
          <Word label="When" options={FIELDS.time} value={v.time} onChange={set("time")} />.
        </span>
      </div>
    </MotionConfig>
  );
}
