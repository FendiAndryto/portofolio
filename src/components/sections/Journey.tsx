"use client";

import { SpatialCard } from "@/components/shared/SpatialCard";
import { motion } from "motion/react";
import { TIMELINE } from "@/data/portfolio";

export function Journey() {
  return (
    <section id="experience" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="Experience & Education"
        title="Background"
        subtitle="Professional software development experience alongside my Informatics Engineering foundation."
      >
        <div className="relative">
          {/* Vertical accent line connecting timeline entries */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 hidden w-[2px] bg-gradient-to-b from-[#d4af37] via-[#f59e0b]/40 to-transparent md:block"
          />

          <div className="space-y-6 sm:space-y-8">
            {TIMELINE.map((entry, index) => (
              <motion.article
                key={`${entry.organization}-${entry.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative grid gap-4 rounded-2xl border border-white/10 bg-[#090e18]/80 p-5 backdrop-blur-md transition-colors hover:border-[#d4af37]/40 sm:gap-6 sm:p-6 md:grid-cols-[200px_1fr] md:p-8"
              >
                {/* Left Column: Period & Category */}
                <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-start">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#d4af37] bg-[#05070a]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#fef08a]" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-white sm:text-sm">
                      {entry.period}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#fef08a]">
                    {entry.type}
                  </span>
                  {entry.meta && (
                    <span className="font-mono text-xs text-slate-300">
                      {entry.meta}
                    </span>
                  )}
                </div>

                {/* Right Column: Details */}
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium text-[#fef08a] sm:text-sm">
                    {entry.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {entry.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {entry.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </SpatialCard>
    </section>
  );
}
