import { expect, type Page } from "@playwright/test";

export const routes = [
  "/",
  "/about/",
  "/one-health/",
  "/our-work/",
  "/our-work/human-health/",
  "/our-work/animal-health/",
  "/our-work/environmental-health/",
  "/our-work/community-empowerment/",
  "/get-involved/",
  "/get-involved/volunteer/",
  "/get-involved/partnerships/",
  "/contact/",
  "/privacy/",
  "/accessibility/",
];

export async function expectPageFits(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
    .toBeLessThanOrEqual(1);
}

export async function disableWebGL(page: Page) {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(
      this: HTMLCanvasElement,
      contextId: string,
      options?: unknown,
    ) {
      if (contextId.includes("webgl")) return null;
      return original.call(this, contextId as "2d", options as CanvasRenderingContext2DSettings);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
}
