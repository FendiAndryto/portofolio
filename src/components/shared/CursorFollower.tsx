"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const INTERACTIVE_SELECTOR = "button, a, input, textarea, [data-magnetic], [role='button']";

function subscribePointerMedia(callback: () => void) {
  const fineQuery = window.matchMedia("(pointer: fine)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);
  return () => {
    fineQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getPointerSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return false;
}

export function CursorFollower() {
  const isEnabled = useSyncExternalStore(
    subscribePointerMedia,
    getPointerSnapshot,
    getServerSnapshot
  );
  const [isHovered, setIsHovered] = useState(false);
  const hoveredRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!isEnabled) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    // Only check interactive ancestors on element boundary crossings, not every mousemove pixel
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const next = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (next !== hoveredRef.current) {
        hoveredRef.current = next;
        setIsHovered(next);
      }
    };

    const onMouseLeave = () => {
      if (hoveredRef.current) {
        hoveredRef.current = false;
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isEnabled, mouseX, mouseY]);

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      {/* Precision gold pointer dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37] will-change-transform"
        style={{
          x: mouseX,
          y: mouseY,
        }}
      />

      {/* Spring follower ring: pure GPU transform scale (no width/height layout thrashing, no backdrop-blur) */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[998] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border bg-[#d4af37]/5 transition-[border-color,box-shadow] duration-200 will-change-transform ${
          isHovered
            ? "border-[#f59e0b]/80 shadow-[0_0_16px_rgba(245,158,11,0.25)]"
            : "border-[#d4af37]/35 shadow-none"
        }`}
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          scale: isHovered ? 1.65 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
      />
    </>
  );
}
