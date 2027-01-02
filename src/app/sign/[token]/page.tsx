import { privateMetadata } from "@/components/studio/privateMetadata";
import { Shell } from "@/components/studio/ui";
import { looksLikeToken } from "@/lib/studio";
import ContractView from "./ContractView";

// The link in the contract email. No login: the token is the key, so the page is never cached.

export const dynamic = "force-dynamic";
export const metadata = privateMetadata("Contract");

export default async function SignPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <Shell width="max-w-[720px]">
      <ContractView token={looksLikeToken(token) ? token : null} />
    </Shell>
  );
}
