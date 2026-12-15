"use client";

import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "motion/react";
import { useState } from "react";
import { NAV_LINKS, PROFILE, RESUME_PATH } from "@/data/portfolio";

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (!mobileOpen) {
      setHidden(latest > previous && latest > 160);
    }
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      variants={{ visible: { y: 0 }, hidden: { y: "-110%" } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ type: "spring", stiffness: 280, damping: 32 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 will-change-transform ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#05070a]/92 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20"
      >
        <motion.a
          href="#top"
          onClick={handleLinkClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
        >
          <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37] transition-transform group-hover:scale-125" />
          <span className="font-display text-base font-bold tracking-tight text-white transition-colors group-hover:text-[#fef08a] sm:text-lg">
            {PROFILE.fullName}
          </span>
        </motion.a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ y: -2 }}
              className="rounded text-xs font-mono uppercase tracking-[0.14em] text-slate-300 transition-colors hover:text-[#d4af37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] font-mono text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#d4af37] opacity-75 transition-opacity hover:opacity-100" />
            <span className="relative flex items-center gap-1.5 rounded-full bg-[#0a0e17] px-4 py-2 text-white transition-colors hover:bg-transparent hover:text-black">
              Resume ↗
            </span>
          </motion.a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          data-mobile-menu-button="true"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-[#d4af37]/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] md:hidden"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="h-0.5 w-5 rounded-full bg-current"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="h-0.5 w-5 rounded-full bg-current"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="h-0.5 w-5 rounded-full bg-current"
          />
        </button>
      </nav>

      {/* Mobile Menu Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-[#070b14]/96 px-6 pt-2 pb-6 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1.5 pt-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-slate-200 transition-colors hover:bg-white/5 hover:text-[#d4af37]"
                >
                  <span>{link.name}</span>
                  <span className="text-[10px] text-slate-500">0{idx + 1}</span>
                </motion.a>
              ))}

              <div className="mt-3 border-t border-white/10 pt-3">
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#d4af37] p-[1px] font-mono text-xs font-semibold"
                >
                  <span className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#0a0e17] px-4 py-3 text-white transition-colors hover:bg-transparent hover:text-black">
                    View Resume PDF ↗
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
