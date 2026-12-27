import { expect, test } from "@playwright/test";

test("the hero and its header fill one viewport through resize and rotation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator(".home-hero");
  const photo = hero.locator(".hero-photo");
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [390, 724],
    [430, 932],
    [768, 1024],
    [844, 390],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(hero).toHaveCSS("height", height + "px");
    const bounds = await hero.evaluate((node) => {
      const rect = node.getBoundingClientRect();
      return [rect.top, rect.bottom, node.scrollHeight];
    });
    expect(bounds, `${width}x${height}`).toEqual([0, height, height]);
    await expect(photo).toBeVisible();
    await expect(hero.getByRole("link").last()).toBeInViewport({ ratio: 1 });
  }
  await expect(photo.locator("picture")).toHaveCSS("animation-name", "none");
});

test("white circular reveal closes the menu on button and link activation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const menu = page.getByRole("dialog");
  const open = page.getByRole("button", { name: "Open menu" });
  for (const exit of ["Close menu", "About"]) {
    await open.click();
    await menu.evaluate((dialog) => {
      dialog.removeAttribute("data-reveal-colour");
      dialog.addEventListener("animationstart", (event) => {
        if (event instanceof AnimationEvent && event.pseudoElement === "::after") {
          const colour = getComputedStyle(dialog, "::after").backgroundColor;
          dialog.setAttribute("data-reveal-colour", colour);
        }
      });
    });
    if (exit === "Close menu") await menu.getByRole("button", { name: exit }).click();
    else await menu.getByRole("link", { name: exit }).click();
    await expect(menu).toBeHidden();
    const dialog = page.locator(".mobile-menu");
    await expect(dialog).toHaveAttribute("data-reveal-colour", "rgb(255, 255, 255)");
    if (exit === "Close menu") await expect(open).toBeFocused();
    else await expect(page).toHaveURL(/\/about\/?$/);
  }
});

test("motion follows the direction of the One Health story", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const story = page.locator(".health-story");
  await story.scrollIntoViewIfNeeded();
  await expect(story).toHaveClass(/is-revealed/);
  const tabs = story.getByRole("tab");
  await tabs.first().press("ArrowLeft");
  await expect(story).toHaveAttribute("data-direction", "backward");
  await expect(tabs.last()).toBeFocused();
  const photo = story.locator(".chapter-photo img");
  await expect(photo).toHaveCSS("animation-name", "chapter-photo-in");
  await tabs.last().press("ArrowRight");
  await expect(story).toHaveAttribute("data-direction", "forward");
  await expect(tabs.first()).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(photo).toHaveCSS("animation-name", "none");
});
