import { buttonClasses } from "@/components/landing/ui/Button";
import StoreBadges from "@/components/landing/ui/StoreBadges";
import { appScheme } from "@/lib/site";

/** "Open in app" button (custom scheme fallback) with store badges for people without the app. */
export default function OpenInApp({ path, label = "Open in app" }: { path: string; label?: string }) {
  return (
    <div className="mt-8 flex flex-col gap-4">
      <a href={`${appScheme}://${path.replace(/^\//, "")}`} className={buttonClasses("primary", "self-start")}>
        {label}
      </a>
      <div>
        <p className="mb-3 text-sm text-muted">Do not have Makora yet?</p>
        <StoreBadges />
      </div>
    </div>
  );
}
