"use client";

import { motion } from "motion/react";
import { SpatialCard } from "@/components/shared/SpatialCard";
import { SKILL_GROUPS } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="Skills"
        title="Tools & Technologies"
        subtitle="The stack I use across mobile apps, full-stack web platforms, Linux self-hosting, and practical AI pipelines."
      >
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((cluster, i) => (
            <motion.div
              key={cluster.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#090e18]/80 p-5 backdrop-blur-md transition-colors hover:border-[#d4af37]/40 sm:p-6"
            >
              <div>
                <div className="border-b border-white/10 pb-3.5">
                  <h3 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                    {cluster.group}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                    {cluster.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {cluster.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-[#d4af37]/45 hover:bg-[#d4af37]/10 hover:text-[#fef08a] sm:text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SpatialCard>
    </section>
  );
}
