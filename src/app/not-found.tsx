import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/landing/ui/Button";
import { Message, Shell } from "@/components/studio/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false }, alternates: {} };

export default function NotFound() {
  return (
    <Shell>
      <Message title="Page not found">
        <p>This address is not right, or the page is gone.</p>
        <Link href="/" className={buttonClasses("primary")}>
          Go to the home page
        </Link>
      </Message>
    </Shell>
  );
}
