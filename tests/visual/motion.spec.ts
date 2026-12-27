import { test } from "@playwright/test";
import { mkdirSync } from "node:fs";

test.use({
  video: { mode: "on", size: { width: 1440, height: 900 } },
});

test("homepage motion recording", async ({ page }) => {
  mkdirSync("screenshots/motion", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(9900);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(800);
  await page.locator('[data-section="one-health"]').evaluate((section) => section.scrollIntoView());
  await page.locator('[data-earth="webgl"] canvas').waitFor({ timeout: 15000 });
  await page.waitForTimeout(1200);
  for (let index = 1; index < 6; index++) {
    await page.getByRole("tab").nth(index).click();
    await page.waitForTimeout(index === 2 ? 2400 : 1700);
  }
  await page.locator('[data-section="focus"]').evaluate((section) => section.scrollIntoView());
  await page.locator('[data-area="animal-health"]').hover();
  await page.waitForTimeout(800);
  await page.locator('[data-section="donations"]').evaluate((section) => section.scrollIntoView());
  await page.waitForTimeout(1200);
  await page.locator("footer").evaluate((section) => section.scrollIntoView());
  await page.waitForTimeout(1300);
  const video = page.video();
  await page.close();
  await video?.saveAs("screenshots/motion/homepage-desktop.webm");
});
