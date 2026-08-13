"use client";

import { motion } from "motion/react";
import { Sparkles, Users, Factory, Home as HomeIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const ICONS = [Sparkles, Users, Factory, HomeIcon];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function StatsBar() {
  return (
    <div className="relative z-20 mx-auto -mt-10 max-w-6xl px-5 md:-mt-14 md:px-10">
      <div
        className="grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4"
        style={{
          background: "#1D1814",
          boxShadow: "0 30px 80px rgba(0,0,0,0.28), 0 0 0 1px rgba(200,155,71,0.16)",
        }}
      >
        {siteConfig.stats.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="flex items-center gap-3 border-cream-200/10 p-5 md:gap-4 md:p-7"
              style={{
                borderRightWidth: i < 3 ? 1 : 0,
                borderBottomWidth: i < 2 ? 1 : 0,
              }}
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[rgba(245,232,208,0.07)] md:h-12 md:w-12">
                <Icon size={20} className="text-gold-300" />
              </div>
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-display)] text-2xl text-cream-0 md:text-3xl">
                  {s.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-cream-100/60 md:text-[12px]">
                  {s.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
