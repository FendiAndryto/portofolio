"use client";

import { MotionConfig } from "motion/react";
import { type ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScroll>
  );
}
