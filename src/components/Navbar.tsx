"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wa = whatsappUrl("Hello! I'd like to know more about your sarees.");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream-25/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_2px_24px_rgba(29,24,20,0.10)]" : ""
      }`}
    >
      <div className="border-b border-gold-500/20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/brand/new-logo.jpg"
              alt="Beere Kesava & Brothers crest"
              width={40}
              height={40}
              className="h-9 w-9 md:h-10 md:w-10"
              priority
            />
            <span className="flex flex-col leading-tight">
              <span
                className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[0.02em] text-burgundy-900 md:text-lg"
              >
                Beere Kesava &amp; Brothers
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold-700 md:text-[11px]">
                Silks &middot; Est. {siteConfig.since}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[13px] font-medium tracking-[0.03em] text-ink-700 transition-colors hover:text-burgundy-900"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#6E0F2D_0%,#4A061B_100%)] px-5 py-2.5 text-[13px] font-semibold text-cream-0 shadow-[0_8px_20px_rgba(110,15,45,0.28)] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#6E0F2D_0%,#4A061B_100%)] px-5 py-2.5 text-[13px] font-semibold text-cream-0 shadow-[0_8px_20px_rgba(110,15,45,0.28)] transition-transform hover:scale-[1.03]"
              >
                Visit Our Store
              </Link>
            )}
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-burgundy-900 md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="border-b border-gold-500/20 bg-cream-25 px-5 pb-5 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-ink-700 hover:bg-cream-50 hover:text-burgundy-900"
              >
                {l.label}
              </Link>
            ))}
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6E0F2D_0%,#4A061B_100%)] px-5 py-3 text-[14px] font-semibold text-cream-0"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            ) : (
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6E0F2D_0%,#4A061B_100%)] px-5 py-3 text-[14px] font-semibold text-cream-0"
              >
                Visit Our Store
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
