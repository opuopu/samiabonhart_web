import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import StoreProvider from "@/redux/StoreProvider";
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

export const metadata: Metadata = {
  title: "Makora · Book a local content creator",
  description:
    "Need someone to take your pic tonight? Creators near you can shoot it, film it, or teach you how.",
  icons: {
    icon: [
      { url: "/brand/android-chrome-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/android-chrome-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon-180.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-page text-ink">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
