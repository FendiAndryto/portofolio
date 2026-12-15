"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface SpatialCardProps {
  children: ReactNode;
  className?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
}

export function SpatialCard({
  children,
  className = "",
  badge,
  title,
  subtitle,
}: SpatialCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative py-6 sm:py-10 md:py-14">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`luxury-card relative mx-auto w-full max-w-6xl min-w-0 overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-8 md:p-12 ${className}`}
      >
        {/* Subtle top gold highlight line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent"
        />

        {/* Ambient corner glow (pure radial-gradient: zero GPU blur filter cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_70%)]"
        />

        {/* Header */}
        {(badge || title || subtitle) && (
          <div className="mb-7 max-w-3xl sm:mb-10">
            {badge && (
              <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#fef08a] sm:text-xs">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                <span className="truncate">{badge}</span>
              </div>
            )}
            {title && (
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base md:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="relative z-10 w-full min-w-0">{children}</div>
      </motion.div>
    </div>
  );
}
