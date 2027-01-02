"use client";

import Image from "next/image";
import Container from "./ui/Container";
import { useStudioOn } from "./StudioFlag";

const columns = [
  {
    title: "Makora",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "For creators", href: "/#creators" },
      { label: "For agencies", href: "/agencies" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Creator Agreement", href: "/creator-terms" },
      { label: "Refund policy", href: "/refunds" },
      { label: "Community guidelines", href: "/guidelines" },
    ],
  },
];

export default function Footer() {
  const studio = useStudioOn();
  return (
    <footer className="bg-inverse text-cream">
      <Container className="pt-14 pb-8 md:pt-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-[340px]">
            <Image
              src="/brand/makora-wordmark-cream.svg"
              alt="Makora"
              width={641}
              height={96}
              className="h-5 w-auto"
            />
            <p className="mt-5 font-serif text-[20px] leading-tight text-cream">
              Make content. Together.
            </p>
            <p className="mt-3 text-[15px] leading-[1.5] text-cream">
              Need someone to take your pic tonight? Creators near you can shoot it, film it, or
              teach you how.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 md:gap-x-[72px]">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-marigold">
                  {c.title}
                </p>
                <ul className="mt-2 md:mt-4 md:space-y-3.5">
                  {c.links.filter((l) => studio || l.href !== "/agencies").map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="inline-flex min-h-10 min-w-10 items-center text-[15px] text-cream hover:text-lime md:min-h-0 md:min-w-0">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-cream/15 pt-6 text-[13px] text-cream/70">
          <p>© {new Date().getFullYear()} Makora Inc. · You must be 18 or older.</p>
        </div>
      </Container>
    </footer>
  );
}
