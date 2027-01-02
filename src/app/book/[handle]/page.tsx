import type { Metadata } from "next";
import { Shell } from "@/components/studio/ui";
import BookForm from "./BookForm";

// A creator's booking link. Loaded in the browser so free times are never stale.

export const metadata: Metadata = {
  title: "Book a session",
  robots: { index: false, follow: false },
  alternates: {},
};

export default async function BookPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  return (
    <Shell>
      <BookForm handle={handle} />
    </Shell>
  );
}
