"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  stagger,
  type Variants,
} from "motion/react";
import { PROFILE } from "@/data/portfolio";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.08, { startDelay: 0.04 }),
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardRectRef = useRef<DOMRect | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Mouse tilt tracking with spring physics
  const rawMouseX = useMotionValue(0.5);
  const rawMouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 240, damping: 26, mass: 0.7 };
  const smoothMouseX = useSpring(rawMouseX, springConfig);
  const smoothMouseY = useSpring(rawMouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-7, 7]);

  const sheenX = useTransform(smoothMouseX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothMouseY, [0, 1], ["0%", "100%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle 300px at ${sheenX} ${sheenY}, rgba(212, 175, 55, 0.16) 0%, transparent 78%)`;

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !cardRef.current) return;
    cardRectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRectRef.current ?? cardRef.current.getBoundingClientRect();
    cardRectRef.current = rect;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rawMouseX.set(Math.max(0, Math.min(1, x)));
    rawMouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    cardRectRef.current = null;
    rawMouseX.set(0.5);
    rawMouseY.set(0.5);
  };

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20"
    >
      {/* Ambient background lighting (pure radial-gradient: zero GPU blur filter cost) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[12%] left-[12%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.11)_0%,transparent_68%)]" />
        <div className="absolute right-[10%] bottom-[16%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.07)_0%,transparent_68%)]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-10rem)] max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
        {/* Left Column */}
        <motion.div
          variants={container}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          className="flex w-full min-w-0 flex-col"
        >
          {/* Current Role Badge */}
          <motion.div
            variants={item}
            className="mb-6 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#0d1424]/92 px-3.5 py-1.5"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate font-mono text-[10px] font-medium tracking-[0.08em] text-slate-200 sm:text-xs">
              {PROFILE.status}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.35rem] xl:text-6xl"
          >
            <span className="text-white">{PROFILE.firstName}</span>
            <br />
            <span className="gold-gradient-text">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Grounded Facts Bar */}
          <motion.div
            variants={item}
            className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-4 sm:gap-4 sm:py-5"
          >
            {PROFILE.quickFacts.map((fact, idx) => (
              <div key={fact.label}>
                <p
                  className={`font-display text-lg font-bold sm:text-2xl ${
                    idx === 1 ? "text-[#fef08a]" : "text-white"
                  }`}
                >
                  {fact.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">
                  {fact.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.a
              href="#projects"
              data-magnetic="true"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#d4af37] p-[1px] font-semibold shadow-[0_0_25px_rgba(212,175,55,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
            >
              <span className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#080d16] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-transparent hover:text-black sm:px-7">
                View Projects
                <span aria-hidden="true">↓</span>
              </span>
            </motion.a>
            <motion.a
              href="#contact"
              data-magnetic="true"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex min-h-[46px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d4af37]/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:px-7"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive Profile Code Card */}
        <div
          className="relative flex w-full min-w-0 items-center justify-center"
          style={{ perspective: 1200 }}
        >
          <motion.div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="luxury-card group relative w-full max-w-lg min-w-0 cursor-default select-none overflow-hidden rounded-2xl p-0 shadow-[0_30px_90px_rgba(0,0,0,0.85)] will-change-transform"
          >
            {/* Dynamic Reactive Sheen Glare */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: sheenBackground }}
            />

            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-amber-500/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
                <span className="ml-2 font-mono text-xs font-medium text-slate-400 sm:ml-3">
                  profile.ts
                </span>
              </div>
              <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                TypeScript
              </span>
            </div>

            {/* Code Content */}
            <div className="max-w-full space-y-1.5 overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-6 sm:text-[13px] sm:leading-7">
              {PROFILE.codePreview.map((line, i) => (
                <motion.div
                  key={line.n}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.22 + i * 0.035,
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex min-w-0 gap-2 whitespace-nowrap sm:gap-4"
                >
                  <span className="w-4 shrink-0 select-none text-slate-500 sm:w-5">
                    {line.n}
                  </span>
                  <span
                    className={
                      !line.text
                        ? "text-slate-600"
                        : line.text.includes('"')
                          ? "text-[#fef08a]"
                          : line.text.includes("const") ||
                              line.text.includes("export") ||
                              line.text.includes("default")
                            ? "text-[#d4af37]"
                            : "text-slate-200"
                    }
                  >
                    {line.text || "\u00A0"}
                  </span>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-400 sm:text-xs">
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#d4af37] sm:h-4" />
                <span>{`// ${PROFILE.location}`}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mx-auto mt-6 flex flex-col items-center justify-center gap-2"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
          Scroll
        </span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-5 justify-center rounded-full border border-[#d4af37]/40 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-[#d4af37]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
