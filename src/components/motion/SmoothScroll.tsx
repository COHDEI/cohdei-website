"use client";

import { useEffect } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let cleanup: (() => void) | undefined;
    let disposed = false;
    const sync = () => {
      cleanup?.();
      cleanup = undefined;
      if (!query.matches) return;
      void import("lenis")
        .then(({ default: Lenis }) => {
          if (disposed || !query.matches || cleanup) return;
          const lenis = new Lenis({ autoRaf: true, lerp: 0.14 });
          cleanup = () => lenis.destroy();
        })
        .catch(() => undefined);
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      disposed = true;
      query.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);

  return children;
}
