import { expect, test, type Locator } from "@playwright/test";
import { homepageContent } from "../../src/content/homepage";
import { expectPageFits } from "../pages";

const { hero } = homepageContent;

async function expectPhoto(section: Locator, index: number, timeout = 5000) {
  const slide = hero.slides.at(index);
  if (!slide) throw new Error("No hero photo at index " + index);
  const frame = section.locator(".hero-photo");
  const active = frame.locator('[data-active="true"] img');
  await expect(active).toHaveAttribute("src", slide.src, { timeout });
  await active.evaluate((img: HTMLImageElement) => img.decode());
  await expect(active).toHaveAttribute("alt", slide.alt);
  await expect(frame.getByRole("img")).toHaveCount(1);
  await expect(frame.getByRole("img")).toHaveAccessibleName(slide.alt);
  await expect(section.getByRole("heading", { level: 1 })).toHaveText(hero.title);
  await expect(section.getByText(hero.support, { exact: true })).toBeVisible();
  for (const action of [hero.primary, hero.secondary]) {
    await expect(section.getByRole("link", { name: action.label })).toHaveAttribute(
      "href",
      action.href,
    );
  }
}

async function expectUnobstructedHero(section: Locator) {
  await expect(section.getByRole("button")).toHaveCount(0);
  const trackers = section.locator('progress, [role="progressbar"], [role="tablist"]');
  await expect(trackers).toHaveCount(0);
  await expect(section.getByRole("link")).toHaveCount(2);
}

test("the hero rotates automatically without controls or trackers", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator(".home-hero");
  await expectUnobstructedHero(section);
  expect(new Set(hero.slides.map((slide) => slide.src)).size).toBe(4);
  await expectPhoto(section, 0);
  await expectPhoto(section, 1, 13000);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(8500);
  await expectPhoto(section, 1);
  await expectUnobstructedHero(section);
});

test("reduced motion keeps one static photograph on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.locator(".home-hero");
  await expectPhoto(section, 0);
  await expectUnobstructedHero(section);
  await page.waitForTimeout(8500);
  await expectPhoto(section, 0);
  await expect(section.locator(".hero-photo img")).toHaveCount(1);
  await expectPageFits(page);
});
