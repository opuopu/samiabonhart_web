import { privateMetadata } from "@/components/studio/privateMetadata";
import { Shell } from "@/components/studio/ui";
import { checkoutReturn, looksLikeToken } from "@/lib/studio";
import InvoiceView from "./InvoiceView";

// The link in the invoice email. No login: the token is the key, so the page is never cached.

export const dynamic = "force-dynamic";
export const metadata = privateMetadata("Invoice");

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ checkout?: string | string[] }> };

export default async function PayPage({ params, searchParams }: Props) {
  const { token } = await params;
  const { checkout } = await searchParams;
  return (
    <Shell>
      <InvoiceView token={looksLikeToken(token) ? token : null} returned={checkoutReturn(checkout)} />
    </Shell>
  );
}
