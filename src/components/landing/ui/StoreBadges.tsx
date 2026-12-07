import type { ReactNode } from "react";

// Store links. Set these in Vercel when the apps are approved, then redeploy.
// Until then the badges show but link nowhere.
const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL;
const playStoreUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;

const badgeClass =
  "inline-flex h-14 items-center gap-3 rounded-xl bg-ink px-5 text-left text-cream transition-colors";

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.62c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.18-1.54 2.67-.39 6.62 1.1 8.79.73 1.06 1.6 2.25 2.74 2.21 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.66-2.15.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.3-.88-2.32-3.53ZM14.2 6.12c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.07 1.96-.49 2.56-1.22Z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M4.5 2.6c-.3.3-.5.8-.5 1.4v16c0 .6.2 1.1.5 1.4l.1.1 9-9v-.2l-9-9-.1.3Zm12.4 6.7-3-3-.1-.1-9.2-5.3c-.3-.2-.6-.2-.9 0l9.2 9.2 4-4Zm3.6 2c.6.4.6 1.2 0 1.6l-2.6 1.5-3.4-3.4 3.4-3.4 2.6 1.7Zm-6.4 4.4-9.2 9.2c.3.2.6.2.9 0l9.2-5.3.1-.1 3-3-4-4v3.2Z" />
    </svg>
  );
}

function Badge({ href, label, children }: { href?: string; label: string; children: ReactNode }) {
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener" className={`${badgeClass} hover:bg-inverse`}>
        {children}
      </a>
    );
  return (
    <span role="img" aria-label={`${label}, coming soon`} className={badgeClass}>
      {children}
    </span>
  );
}

/** App Store and Google Play badges. */
export default function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Badge href={appStoreUrl} label="Download on the App Store">
        <AppleGlyph />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px]">Download on the</span>
          <span className="text-[17px] font-semibold">App Store</span>
        </span>
      </Badge>
      <Badge href={playStoreUrl} label="Get it on Google Play">
        <PlayGlyph />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px]">Get it on</span>
          <span className="text-[17px] font-semibold">Google Play</span>
        </span>
      </Badge>
    </div>
  );
}
