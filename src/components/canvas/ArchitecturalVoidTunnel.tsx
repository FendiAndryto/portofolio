"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const VoidTunnelCanvas = dynamic(
  () => import("./VoidTunnelCanvas").then((mod) => mod.VoidTunnelCanvas),
  { ssr: false }
);

export function ArchitecturalVoidTunnel() {
  const [shouldMount, setShouldMount] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    // Defer Three.js chunk fetch & WebGL shader compilation until after initial Hero paint
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => setShouldMount(true), { timeout: 350 });
    } else {
      timeoutId = setTimeout(() => setShouldMount(true), 120);
    }

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden transition-opacity duration-700 ${
        isReady ? "opacity-55" : "opacity-0"
      }`}
    >
      {shouldMount && <VoidTunnelCanvas onReady={handleReady} />}
    </div>
  );
}
