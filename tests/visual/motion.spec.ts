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
  for (let index = 1; index < 6; index++) {
    await page.getByRole("tab").nth(index).click();
    await page.waitForTimeout(index === 2 ? 2400 : 1700);
  }
  await page.locator('[data-section="focus"]').scrollIntoViewIfNeeded();
  await page.locator('[data-section="focus"]').getByText(/animal health/i).first().hover();
  await page.waitForTimeout(800);
  const video = page.video();
  await page.close();
  await video?.saveAs("screenshots/motion/homepage-desktop.webm");
});

test.describe("mobile", () => {
test.use({ video: { mode: "on", size: { width: 390, height: 844 } } });
test("menu and scroll recording", async ({ page }) => {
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
});
