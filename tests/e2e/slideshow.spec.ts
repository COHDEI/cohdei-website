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

test("the hero advances and pauses on manual navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator(".home-hero");
  const pause = section.getByRole("button", { name: "Pause slideshow" });
  const play = section.getByRole("button", { name: "Play slideshow" });
  await expect(pause).toBeVisible();
  await expectPhoto(section, 0);
  await expectPhoto(section, 1, 13000);
  await pause.click();
  await expect(play).toBeVisible();
  await play.click();
  await expect(pause).toBeVisible();
  await section.getByRole("button", { name: "Next photo" }).click();
  await expectPhoto(section, 2);
  await expect(play).toBeVisible();
});

test.describe("touch slideshow with reduced motion", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });

  test("starts paused and wraps both ways without changing the hero copy", async ({ page }) => {
    await page.goto("/");
    const section = page.locator(".home-hero");
    const play = section.getByRole("button", { name: "Play slideshow" });
    const previous = section.getByRole("button", { name: "Previous photo" });
    const next = section.getByRole("button", { name: "Next photo" });
    await expect(play).toBeVisible();
    await expect(section.getByRole("button")).toHaveCount(3);
    const trackers = section.locator('progress, [role="progressbar"], [role="tablist"]');
    await expect(trackers).toHaveCount(0);
    for (const control of [play, previous, next]) {
      const size = await control.boundingBox();
      expect(size?.height).toBeGreaterThanOrEqual(44);
      expect(size?.width).toBeGreaterThanOrEqual(44);
    }

    const sources = new Set(hero.slides.map((slide) => slide.src));
    expect(sources.size).toBeGreaterThanOrEqual(3);
    await expectPhoto(section, 0);
    await previous.tap();
    await expectPhoto(section, -1);
    for (let index = 0; index < hero.slides.length; index++) {
      await next.tap();
      await expectPhoto(section, index);
      await expect(play).toBeVisible();
      await expectPageFits(page);
    }
  });
});
