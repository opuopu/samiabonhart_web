"use client";

// Shows the booking time in the reader's own time zone. The server render falls back to UTC.
export default function LocalTime({ iso }: { iso: string }) {
  const d = new Date(iso);
  const opts = typeof window === "undefined" ? { timeZone: "UTC" } : {};
  const date = d.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", ...opts });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short", ...opts });
  return (
    <>
      <dd className="mt-1 text-base text-ink" suppressHydrationWarning>
        {date}
      </dd>
      <dd className="text-base text-ink" suppressHydrationWarning>
        {time}
      </dd>
    </>
  );
}
