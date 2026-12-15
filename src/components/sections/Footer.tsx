"use client";

import { motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number) => void } })
      .__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05070a]/95 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]" />
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.fullName}
          </p>
          <span className="text-slate-600">·</span>
          <p className="font-mono text-xs text-slate-400">
            Software Developer
          </p>
        </div>

        <p className="font-mono text-xs text-slate-400">
          © {new Date().getFullYear()} {PROFILE.fullName}
        </p>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-[#d4af37]/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </motion.button>
      </div>
    </footer>
  );
}
