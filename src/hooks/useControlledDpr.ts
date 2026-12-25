"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("resize", onStoreChange);
  window.visualViewport?.addEventListener("resize", onStoreChange);
  return () => {
    window.removeEventListener("resize", onStoreChange);
    window.visualViewport?.removeEventListener("resize", onStoreChange);
  };
}

export function useControlledDpr(cap: number) {
  return useSyncExternalStore(
    subscribe,
    () => Math.min(Math.max(window.devicePixelRatio || 1, 1), cap),
    () => 1,
  );
}
