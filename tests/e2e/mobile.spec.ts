import { appendFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { expectPageFits } from "../pages";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("touch navigation and One Health chapters", async ({ page }) => {
  await page.goto("/");
  const timings = await page.evaluateHandle(() => {
    const durations = new Map<number, number>();
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const { interactionId, duration } = entry as PerformanceEntry & { interactionId?: number };
        if (interactionId) {
          durations.set(interactionId, Math.max(duration, durations.get(interactionId) ?? 0));
        }
      }
    });
    const options = { type: "event", durationThreshold: 16 };
    observer.observe(options);
    return { observer, durations };
  });

  await page.getByRole("button", { name: "Open menu" }).tap();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await menu.locator("summary").tap();
  await expect(menu.locator('a[href="/our-work/human-health/"]')).toBeInViewport();
  await menu.getByRole("button", { name: "Close menu" }).tap();
  await expect(menu).toBeHidden();

  const chapters = page.locator('[data-section="one-health"]');
  await chapters.evaluate((element) => element.scrollIntoView());
  for (let i = 1; i < 6; i++) {
    await chapters.getByRole("tab").nth(i).tap();
    await expect(chapters).toHaveAttribute("data-earth-stage", String(i));
    await expectPageFits(page);
  }
  // Event Timing batches entries. This small sample is a lab diagnostic, never field INP.
  await page.waitForTimeout(500);
  const sample = await timings.evaluate(({ observer, durations }) => {
    observer.disconnect();
    return [...durations.values()];
  });
  await timings.dispose();
  const report = sample.length
    ? `Slowest reported touch interaction in Chromium CI was ${Math.max(...sample)} ms across ${sample.length} reported interactions. Recordings start at 16 ms.`
    : "No Event Timing samples were reported by Chromium.";
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `${report} This is a lab diagnostic.\n\n`);
  }
});
