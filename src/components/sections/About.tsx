"use client";

import { SpatialCard } from "@/components/shared/SpatialCard";
import { motion } from "motion/react";
import { PRINCIPLES, PROFILE } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="About"
        title="Software Engineer, UI to Production"
        subtitle={PROFILE.aboutIntro}
      >
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {PRINCIPLES.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090e18]/80 p-5 backdrop-blur-md transition-colors hover:border-[#d4af37]/45 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <span className="font-mono text-sm font-bold text-[#d4af37]">
                    {item.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 transition-colors group-hover:border-[#d4af37]/30 group-hover:text-[#fef08a]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#fef08a] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SpatialCard>
    </section>
  );
}
