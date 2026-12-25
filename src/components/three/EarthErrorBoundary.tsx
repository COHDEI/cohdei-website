"use client";

import { type ReactNode } from "react";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { EarthFallback } from "@/components/three/EarthFallback";

export function EarthErrorBoundary({
  children,
  resetKey,
}: {
  children: ReactNode;
  resetKey?: string | number;
}) {
  return (
    <ErrorBoundary fallback={<EarthFallback />} resetKey={resetKey}>
      {children}
    </ErrorBoundary>
  );
}
