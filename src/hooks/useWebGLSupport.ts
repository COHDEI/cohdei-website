"use client";

import { useSyncExternalStore } from "react";

export type WebGLCapabilities = {
  supported: boolean;
  webgl2: boolean;
  maxTextureSize: number;
  maxAnisotropy: number;
};

const unsupported: WebGLCapabilities = {
  supported: false,
  webgl2: false,
  maxTextureSize: 0,
  maxAnisotropy: 1,
};

let cached: WebGLCapabilities | null = null;

function releaseContext(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement) {
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  canvas.width = 0;
  canvas.height = 0;
}

function detectWebGLCapabilities(): WebGLCapabilities {
  if (cached) return cached;
  if (typeof document === "undefined") return unsupported;

  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (device.connection?.saveData || (device.deviceMemory ?? Infinity) < 2) {
    return unsupported;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      failIfMajorPerformanceCaveat: false,
      powerPreference: "default",
    });

    if (!gl) {
      cached = unsupported;
      return cached;
    }

    const maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 0;
    const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");
    const maxAnisotropy = anisotropy
      ? Number(gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) || 1
      : 1;

    releaseContext(gl, canvas);

    cached = {
      webgl2: true,
      maxTextureSize,
      maxAnisotropy,
      supported: maxTextureSize >= 2048,
    };
    return cached;
  } catch {
    cached = unsupported;
    return cached;
  }
}

function subscribe() {
  return () => undefined;
}

export function useWebGLCapabilities() {
  return useSyncExternalStore(subscribe, detectWebGLCapabilities, () => unsupported);
}

export function useWebGLSupport() {
  return useWebGLCapabilities().supported;
}
