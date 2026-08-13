"use client";

import { motion } from "motion/react";
import { Users, Factory, Store } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const C = {
  darkBg: "#36030B",
  darkBgSoft: "#4A0A16",
  gold: "#C4923A",
  goldBright: "#E3B85C",
};

const FACTS = [
  { label: "250+ Weavers", Icon: Users },
  { label: "Own Factory", Icon: Factory },
  { label: "Retail Store", Icon: Store },
];

function Flourish({ width = 120 }: { width?: number }) {
  return (
    <svg width={width} height="10" viewBox="0 0 132 10" fill="none" aria-hidden="true" className="block">
      <path d="M2 5h44M86 5h44" stroke={C.gold} strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
      <path d="M66 1.2l3.4 3.8-3.4 3.8-3.4-3.8z" fill={C.goldBright} fillOpacity="0.9" />
      <path d="M54 5l4-2.4v4.8zM78 5l-4-2.4v4.8z" fill={C.gold} fillOpacity="0.7" />
    </svg>
  );
}

export default function AboutBrandPanel() {
  return (
    <div
      className="relative flex flex-col items-center justify-center overflow-hidden px-8 py-16 text-center md:sticky md:top-0 md:h-screen md:w-2/5 md:py-20"
      style={{
        background: `radial-gradient(120% 90% at 50% 18%, ${C.darkBgSoft} 0%, ${C.darkBg} 62%, #2A0208 100%)`,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[6%] h-[420px] w-[420px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(196,146,58,0.16) 0%, rgba(196,146,58,0) 68%)",
        }}
      />

      <motion.img
        src="/brand/bk-crest.png"
        alt="Sree Beere Kesava & Brothers Silks crest"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-[2] mb-5 h-[110px] w-[110px] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] md:h-[150px] md:w-[150px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-[2] flex flex-col items-center"
      >
        <div className="mb-2.5 flex items-center gap-3.5">
          <Flourish width={44} />
          <span
            className="pl-2 text-[16px] font-semibold tracking-[7px]"
            style={{ color: C.goldBright, fontFamily: "var(--font-display)" }}
          >
            SREE
          </span>
          <Flourish width={44} />
        </div>

        <div
          className="text-[26px] font-bold leading-tight tracking-[1.5px] md:text-[32px]"
          style={{ color: C.goldBright, fontFamily: "var(--font-display)" }}
        >
          BEERE KESAVA
        </div>
        <div
          className="mt-1 text-[15px] font-medium tracking-[2.5px]"
          style={{ color: C.gold, fontFamily: "var(--font-display)" }}
        >
          &amp; BROTHERS
        </div>

        <div className="my-3.5 flex items-center gap-3.5">
          <span className="h-px w-8" style={{ background: `linear-gradient(90deg, transparent, ${C.gold})`, opacity: 0.6 }} />
          <span className="pl-1 text-[12px] font-semibold tracking-[4px] text-[color:var(--gold)]" style={{ color: C.gold }}>
            SINCE {siteConfig.since}
          </span>
          <span className="h-px w-8" style={{ background: `linear-gradient(270deg, transparent, ${C.gold})`, opacity: 0.6 }} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-[2]"
      >
        <div
          className="text-[24px] font-bold leading-[1.3] text-[#FFFDF9] md:text-[30px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Weaving <span className="italic" style={{ color: C.goldBright }}>Heritage</span>
          <br />
          Into Every Thread
        </div>
      </motion.div>

      <div className="relative z-[2] my-4">
        <Flourish />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-[2] max-w-[340px] text-[14px] leading-[1.75]"
        style={{ color: "rgba(227,184,92,0.78)" }}
      >
        A family business, a factory of our own, and a community of over 250
        weavers &mdash; three generations strong.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-[2] mt-8 flex w-full max-w-[320px] items-stretch justify-center rounded-2xl border px-3 py-4"
        style={{ background: "rgba(28,2,7,0.5)", borderColor: "rgba(196,146,58,0.26)" }}
      >
        {FACTS.map(({ label, Icon }, i) => (
          <div key={label} className="flex flex-1 items-center">
            {i > 0 && (
              <span className="mr-1 h-9 w-px flex-shrink-0" style={{ background: "rgba(196,146,58,0.18)" }} />
            )}
            <div className="flex flex-1 flex-col items-center gap-2 px-1">
              <Icon size={18} color={C.gold} strokeWidth={1.6} />
              <span className="text-center text-[11px] font-medium" style={{ color: "rgba(245,237,208,0.82)" }}>
                {label}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
