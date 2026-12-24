import { test } from "@playwright/test";
import { mkdirSync } from "node:fs";

test.use({
  video: { mode: "on", size: { width: 1440, height: 900 } },
});

test("homepage motion recording", async ({ page }) => {
  mkdirSync("screenshots/motion", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(800);
  await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await page.getByRole("tab").nth(2).click();
  await page.waitForTimeout(1000);
  await page.locator('[data-section="focus"]').scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Animal Health/ }).hover();
  await page.waitForTimeout(800);
  const video = page.video();
  await page.close();
  await video?.saveAs("screenshots/motion/homepage-desktop.webm");
});

test("mobile menu and scroll recording", async ({ page }) => {
  mkdirSync("screenshots/motion", { recursive: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: "Close menu" }).click();
  await page.mouse.wheel(0, 1200);
  await page.waitForTimeout(800);
  const video = page.video();
  await page.close();
  await video?.saveAs("screenshots/motion/homepage-mobile.webm");
});
