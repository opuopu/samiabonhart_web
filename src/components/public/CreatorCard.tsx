import Link from "next/link";
import type { PublicCreator } from "@/lib/publicApi";

/* eslint-disable @next/next/no-img-element -- remote avatars; no image host config needed */
export function Avatar({ creator, size }: { creator: PublicCreator; size: number }) {
  return creator.photo ? (
    <img src={creator.photo} alt={creator.name} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <div
      aria-hidden="true"
      className="flex items-center justify-center rounded-full bg-tint font-serif text-brand"
      style={{ width: size, height: size, fontSize: size / 2.5 }}
    >
      {creator.name.slice(0, 1).toUpperCase()}
    </div>
  );
}

export function Rating({ creator }: { creator: PublicCreator }) {
  if (creator.rating === null) return null;
  return <span>{creator.rating.toFixed(1)} rating</span>;
}

export default function CreatorCard({ creator }: { creator: PublicCreator }) {
  return (
    <Link href={`/c/${creator.handle}`} className="flex gap-4 rounded-2xl bg-surface p-5 transition-colors hover:bg-tint">
      <Avatar creator={creator} size={64} />
      <div className="min-w-0">
        <h3 className="font-serif text-xl text-ink">{creator.name}</h3>
        <p className="mt-1 text-sm text-muted">
          <Rating creator={creator} />
          {creator.rating !== null ? " · " : ""}
          {creator.sessionCount} sessions
        </p>
        {creator.tags.length > 0 && <p className="mt-2 text-sm text-ink/80">{creator.tags.slice(0, 4).join(" · ")}</p>}
      </div>
    </Link>
  );
}
