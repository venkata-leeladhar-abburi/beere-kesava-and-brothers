"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE = [
  { text: "Weaving", italic: false, color: "#F5E8D0" },
  { text: "Heritage", italic: true, color: "#E3B85C" },
  { text: "Into Every Thread", italic: false, color: "#F5E8D0" },
];

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "#0D0207", minHeight: "min(860px, 92vh)" }}
    >
      <motion.img
        src="/images/hero-showroom.webp"
        alt="Beere Kesava & Brothers Silks showroom"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-y-0 right-0 hidden h-full w-[62%] object-cover md:block"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, #0D0207 0%, #0D0207 32%, rgba(13,2,7,0.97) 40%, rgba(13,2,7,0.88) 48%, rgba(13,2,7,0.55) 58%, rgba(13,2,7,0.18) 72%, rgba(13,2,7,0) 80%)",
        }}
      />
      <img
        src="/images/hero-showroom.webp"
        alt="Beere Kesava & Brothers Silks showroom"
        className="absolute inset-0 h-full w-full object-cover opacity-25 md:hidden"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{ background: "rgba(13,2,7,0.72)" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-center gap-6 px-5 py-20 md:w-1/2 md:px-10 md:py-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-7 bg-gold-500/70" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-500/90">
            Since 1999 &middot; Heritage Craftsmanship
          </span>
        </motion.div>

        <div className="flex flex-col">
          {HEADLINE.map((line, i) => (
            <div key={line.text} className="overflow-hidden leading-[1.1]">
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35 + i * 0.15, ease: EASE }}
                className="font-[family-name:var(--font-display)] text-[13vw] leading-[1.1] sm:text-[52px] md:text-[64px]"
                style={{
                  color: line.color,
                  fontStyle: line.italic ? "italic" : "normal",
                }}
              >
                {line.text}
              </motion.div>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="max-w-md text-[16px] leading-[1.8] text-[rgba(245,232,208,0.88)] md:text-[18px]"
        >
          From the finest raw silk to masterful craftsmanship, we deliver
          excellence at every step &mdash; for four generations, from our
          looms in Dharmavaram to your family&apos;s special occasions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
          className="flex flex-wrap items-center gap-3"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 rounded-2xl px-7 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#F5E8D0] shadow-[0_8px_32px_rgba(110,15,45,0.40)] transition-transform hover:scale-[1.03]"
            style={{ background: "linear-gradient(135deg,#6E0F2D 0%,#4A061B 100%)" }}
          >
            View Our Collection
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[rgba(245,232,208,0.14)]">
              <ChevronRight size={13} />
            </span>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/10 px-[22px] py-[13px] text-[13px] font-medium text-[rgba(245,232,208,0.92)] transition-colors hover:bg-white/16"
          >
            Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
