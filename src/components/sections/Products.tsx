"use client";

import { motion } from "motion/react";
import { SpatialCard } from "@/components/shared/SpatialCard";
import { LIVE_DEPLOYMENTS, SELF_HOSTED_INFRA } from "@/data/portfolio";

export function Products() {
  return (
    <section id="deployments" className="relative z-10 px-4 sm:px-6">
      <SpatialCard
        badge="Live Deployments"
        title="Running in Production"
        subtitle="Active web services currently online—built, containerized, and maintained end-to-end on self-hosted Linux infrastructure."
      >
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {LIVE_DEPLOYMENTS.map((deployment, i) => (
            <motion.div
              key={deployment.domain}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="group relative flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#090e18]/85 p-5 backdrop-blur-md transition-colors hover:border-[#d4af37]/45 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    {deployment.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      Live
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#fef08a] sm:text-xl">
                  {deployment.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {deployment.blurb}
                </p>
              </div>

              <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <a
                  href={`https://${deployment.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-2 font-mono text-xs text-slate-300 transition-colors hover:text-[#fef08a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
                >
                  <span className="truncate">{deployment.domain}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                {deployment.repoUrl && (
                  <a
                    href={deployment.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#d4af37]/40 hover:text-[#fef08a]"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Self-Hosted Infrastructure Highlight */}
        <div className="mt-6 rounded-2xl border border-[#d4af37]/25 bg-[#090e18]/90 p-5 sm:mt-8 sm:p-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#d4af37]">
                Infrastructure
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                {SELF_HOSTED_INFRA.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {SELF_HOSTED_INFRA.description}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {SELF_HOSTED_INFRA.stack.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </SpatialCard>
    </section>
  );
}
