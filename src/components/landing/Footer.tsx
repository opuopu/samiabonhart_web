import Image from "next/image";
import Container from "./ui/Container";

const columns = [
  {
    title: "Makora",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "For creators", href: "/#creators" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Creator terms", href: "/creator-terms" },
      { label: "Refund policy", href: "/refunds" },
      { label: "Community guidelines", href: "/guidelines" },
    ],
  },
];

export default function Footer() {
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
                <ul className="mt-4 space-y-3.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[15px] text-cream hover:text-lime">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-[13px] text-cream/70 sm:flex-row sm:justify-between">
          <p>© 2026 Makora. You must be 18 or older to use Makora.</p>
          <p>Miami, FL</p>
        </div>
      </Container>
    </footer>
  );
}
