import type { Metadata } from "next";
import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Container from "@/components/landing/ui/Container";
import ResetForm from "./ResetForm";

// The page the password reset email links to. On a phone with Makora installed the same link
// opens the app instead (see /.well-known). The token is single use and lasts 30 minutes.

export const metadata: Metadata = {
  title: "Reset your password",
  description: "Choose a new password for your Makora account.",
  robots: { index: false, follow: false },
  // The address carries the token, so it is never passed on to other sites.
  referrer: "no-referrer",
  alternates: { canonical: "/reset-password" },
};

type Props = { searchParams: Promise<{ token?: string | string[] }> };

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token } = await searchParams;
  return (
    <>
      <Nav />
      <main className="flex-1 bg-page py-12 md:py-20">
        <Container>
          <div className="mx-auto max-w-[480px]">
            <ResetForm token={typeof token === "string" ? token : null} />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
