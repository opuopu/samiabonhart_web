import { privateMetadata } from "@/components/studio/privateMetadata";
import { Shell } from "@/components/studio/ui";
import { checkoutReturn, looksLikeToken } from "@/lib/studio";
import RequestView from "./RequestView";

// Where a booking request stands. The token is the key, so the page is never cached.

export const dynamic = "force-dynamic";
export const metadata = privateMetadata("Booking request");

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ checkout?: string | string[] }> };

export default async function RequestPage({ params, searchParams }: Props) {
  const { token } = await params;
  const { checkout } = await searchParams;
  return (
    <Shell>
      <RequestView token={looksLikeToken(token) ? token : null} returned={checkoutReturn(checkout)} />
    </Shell>
  );
}
