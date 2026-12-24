"use client";

import { Component, type ReactNode } from "react";
import { EarthFallback } from "@/components/three/EarthFallback";

export class EarthErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <EarthFallback />;
    return this.props.children;
  }
}
