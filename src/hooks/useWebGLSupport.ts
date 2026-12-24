"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detectWebGL() {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    cached = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
}

function subscribe() {
  return () => undefined;
}

export function useWebGLSupport() {
  return useSyncExternalStore(subscribe, detectWebGL, () => false);
}
