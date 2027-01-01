"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Container from "./ui/Container";
import Icon from "./ui/Icon";
import { buttonClasses } from "./ui/Button";
import { useStudioOn } from "./StudioFlag";

const allLinks = [
  { href: "/#creators", label: "For creators" },
  { href: "/#find", label: "Find a creator" },
  { href: "/#how", label: "How it works" },
  { href: "/agencies", label: "For agencies" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const studio = useStudioOn();
  const links = allLinks.filter((l) => studio || l.href !== "/agencies");

  return (
    <header className="sticky top-0 z-50 bg-page/95 backdrop-blur">
      <Container className="flex h-[72px] items-center justify-between md:h-[90px]">
        <Link href="/" aria-label="Makora home" onClick={close} className="flex min-h-10 items-center">
          <Image
            src="/brand/makora-wordmark-forest.svg"
            alt="Makora"
            width={641}
            height={96}
            priority
            className="h-[18px] w-auto md:h-5"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-10" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] text-ink hover:text-brand">
              {l.label}
            </Link>
          ))}
          <Link href="/#download" className={buttonClasses("primary", "h-[42px]")}>
            Get Makora
          </Link>
        </nav>
        <button
          type="button"
          className="-mr-2 flex size-10 cursor-pointer items-center justify-center text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-t border-stone bg-page shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="py-3 text-[17px] text-ink"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/#download"
                onClick={close}
                className={buttonClasses("primary", "mt-2 w-full")}
              >
                Get Makora
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
