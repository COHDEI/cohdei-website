import { expect, test, type Page } from "@playwright/test";
import { disableWebGL, expectPageFits, routes } from "../pages";

const matrix = [
  { width: 390, height: 844, name: "mobile", batch: "preview" },
  { width: 1440, height: 900, name: "desktop", batch: "preview" },
  { width: 768, height: 1024, name: "tablet", batch: "details" },
  { width: 1280, height: 800, name: "laptop", batch: "details" },
];

async function capture(page: Page, path: string, fullPage = false) {
  await page.screenshot({ path: `screenshots/${path}.jpg`, fullPage, quality: 92 });
  await expectPageFits(page);
}

async function revealPage(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.8) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images]
        .filter((img) => img.getClientRects().length)
        .map((img) => img.decode().catch(() => null)),
    );
  });
  // Allow the final intersection and page entrance transitions to finish.
  await page.waitForTimeout(1100);
}

for (const { width, height, name, batch } of matrix) {
  for (const route of [...routes, "/not-found/"]) {
    test(`@${batch} ${name} ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const result = await page.goto(route);
      expect(result?.status()).toBe(route === "/not-found/" ? 404 : 200);
      await revealPage(page);
      const slug = route.split("/").at(-2) || "home";
      await capture(page, `${batch}/${name}-${width}/${slug}`);
      await capture(page, `${batch}/${name}-${width}-full/${slug}`, true);
    });
  }
}

for (const [width, height] of [
  [320, 568],
  [360, 800],
  [375, 812],
  [414, 896],
  [430, 932],
  [844, 390],
  [1024, 768],
  [1366, 768],
  [1920, 1080],
] as const) {
  test(`responsive homepage ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await revealPage(page);
    const kind = width < 600 ? "mobile" : "wide";
    await capture(page, `details/${kind}-hero/${width}x${height}`);
    await capture(page, `details/${kind}-full/${width}x${height}`, true);
  });
}

for (const { width, height, name } of matrix.slice(0, 2)) {
  const folder = `details/${name}-states`;

  test(`${name} community slideshow`, async ({ page }) => {
    // Three real eight-second intervals plus page load and screenshot encoding.
    test.setTimeout(75000);
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const hero = page.locator(".home-hero");
    await expect(hero.getByRole("button")).toHaveCount(0);
    for (const id of ["outreach", "community", "visit"]) {
      const slide = hero.locator(`[data-scene="${id}"][data-active="true"]`);
      await expect(slide).toHaveCSS("opacity", "1", { timeout: 14000 });
      await capture(page, `details/${name}-slides/${id}`);
    }
  });

  test(`${name} chapters and live Earth`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const story = page.locator('[data-section="one-health"]');
    await story.evaluate((el) => el.scrollIntoView());
    await expect(story.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 20000 });
    for (let stage = 0; stage < 6; stage++) {
      await story.getByRole("tab").nth(stage).click();
      await expect(story).toHaveAttribute("data-earth-stage", String(stage));
      await story.locator("[data-photo] img").evaluate((image: HTMLImageElement) => image.decode());
      await page.waitForTimeout(1100);
      await story.screenshot({ path: `screenshots/${folder}/chapter-${stage}.jpg`, quality: 93 });
      await expectPageFits(page);
    }
  });

  test(`${name} artwork and menu states`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await disableWebGL(page);
    await page.goto("/");
    for (const key of [
      "challenge",
      "one-health",
      "focus",
      "approach",
      "communities",
      "involved",
      "donations",
      "footer",
    ]) {
      const section = page.locator(key === "footer" ? "footer" : `[data-section="${key}"]`).first();
      await section.evaluate((el) => el.scrollIntoView());
      await page.waitForTimeout(1100);
      await capture(page, `${folder}/${key}`);
    }
    if (width < 1024) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.waitForTimeout(330);
      await capture(page, `${folder}/menu-opening`);
      await page.waitForTimeout(760);
      await capture(page, `${folder}/menu`);
      await page.locator(".mobile-nav summary").hover();
      await capture(page, `${folder}/work-hover`);
    }
    await page.locator('summary[aria-label="Show Our work links"]:visible').click();
    await page.waitForTimeout(500);
    await capture(page, `${folder}/submenu`);
    if (width < 1024) {
      await page.getByRole("button", { name: "Close menu" }).click();
      await page.waitForTimeout(125);
      await capture(page, `${folder}/menu-closing`);
      await expect(page.getByRole("dialog")).toBeHidden();
    }
  });

  test(`${name} reduced motion and emblem detail`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await revealPage(page);
    await capture(page, `details/${name}-${width}-full/reduced-motion`, true);
    await page.goto("/one-health/");
    const emblem = page.locator("fieldset[data-emblem]");
    await emblem.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await emblem.getByRole("radio", { checked: true }).press("ArrowLeft");
    await capture(page, `${folder}/emblem`);
  });
}

test("Earth loading state", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/earth/earth-color-2k.jpg", async (route) => {
    await pending;
    await route.continue();
  });
  await page.goto("/");
  const request = page.waitForRequest("**/earth/earth-color-2k.jpg");
  await page.locator('[data-section="one-health"]').evaluate((section) => section.scrollIntoView());
  await request;
  try {
    const globe = page.locator(".earth-fallback img");
    await expect(globe).toBeVisible();
    await globe.evaluate((image: HTMLImageElement) => image.decode());
    await capture(page, "details/desktop-states/loading");
  } finally {
    release();
  }
  await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
});
