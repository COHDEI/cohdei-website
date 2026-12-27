import { test } from "@playwright/test";
import { mkdirSync } from "node:fs";

const viewport = { width: 390, height: 844 };
test.use({ viewport, hasTouch: true, isMobile: true, video: { mode: "on", size: viewport } });

test("mobile menu and scroll recording", async ({ page }) => {
  mkdirSync("screenshots/motion", { recursive: true });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).tap();
  await page.waitForTimeout(1150);
  await page.locator("dialog summary").tap();
  await page.waitForTimeout(1150);
  await page.getByRole("button", { name: "Close menu" }).tap();
  await page.waitForTimeout(900);
  await page.mouse.wheel(0, 1200);
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "Open menu" }).tap();
  await page.waitForTimeout(1100);
  await page.getByRole("dialog").getByRole("link", { name: "About" }).tap();
  await page.waitForTimeout(1600);
  const video = page.video();
  await page.close();
  await video?.saveAs("screenshots/motion/homepage-mobile.webm");
});
