"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    let animationFrameId = 0;
    let isTabVisible = !document.hidden;

    function raf(time: number) {
      if (!isTabVisible) return;
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        animationFrameId = requestAnimationFrame(raf);
      } else {
        cancelAnimationFrame(animationFrameId);
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const destination = document.querySelector<HTMLElement>(hash);
      if (!destination) return;
      e.preventDefault();
      lenis.scrollTo(destination, { offset: 0 });
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("click", onAnchorClick);
    animationFrameId = requestAnimationFrame(raf);

    // Expose lenis instance globally for scroll-to triggers if needed
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("click", onAnchorClick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return <>{children}</>;
}
