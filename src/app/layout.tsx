import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import StoreProvider from "@/redux/StoreProvider";
import { StudioFlagProvider } from "@/components/landing/StudioFlag";
import { studioEnabled } from "@/lib/studioStatus";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const appleAppId = process.env.NEXT_PUBLIC_APPLE_APP_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s · Makora" },
  description: siteDescription,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
  // Safari smart app banner. Only added once the App Store id is set.
  ...(appleAppId ? { itunes: { appId: appleAppId } } : {}),
  icons: {
    icon: [
      { url: "/brand/android-chrome-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/android-chrome-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon-180.png",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-page text-ink">
        <StudioFlagProvider value={await studioEnabled()}>
          <StoreProvider>{children}</StoreProvider>
        </StudioFlagProvider>
      </body>
    </html>
  );
}
