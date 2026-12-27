import { expect, test } from "@playwright/test";
import { disableWebGL, expectPageFits, routes } from "../pages";

test.describe("public routes", () => {
  for (const route of routes) {
    test(`renders ${route}`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("main")).toBeVisible();
      await expectPageFits(page);
      const text = page.locator("a, summary, button, h1, h2, h3");
      const underlined = await text.evaluateAll((nodes) =>
        nodes
          .filter((node) => getComputedStyle(node).textDecorationLine.includes("underline"))
          .map((node) => node.textContent),
      );
      expect(underlined).toEqual([]);
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /https?:\/\//);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute(
        "content",
        /\/brand\/social\.png$/,
      );
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 5000 });
    });
  }

  test("homepage presents the Earth experience", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("homepage keeps Earth maps out of the initial hero load", async ({ page }) => {
    const earthMaps: string[] = [];
    page.on("request", (request) => {
      const url = request.url();
      if (
        url.includes("/earth/earth-color-") ||
        url.includes("/earth/earth-bump") ||
        url.includes("/earth/earth-clouds") ||
        url.includes("/earth/earth-night")
      ) {
        earthMaps.push(url);
      }
    });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForTimeout(400);
    expect(earthMaps).toEqual([]);
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    expect(earthMaps.some((url) => url.includes("/earth/earth-color-2k.jpg"))).toBeTruthy();
  });

  test("desktop Earth remains available when the 4K colour map fails", async ({ page }) => {
    await page.route("**/earth/earth-color-4k.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("optional Earth maps do not block the scene", async ({ page }) => {
    await page.route("**/earth/earth-bump.jpg", (route) => route.abort());
    await page.route("**/earth/earth-clouds.png", (route) => route.abort());
    await page.route("**/earth/earth-night.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("homepage suspends Earth rendering when the panel is offscreen", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('[data-earth-render="active"]')).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator('[data-earth-render="paused"]')).toBeAttached({ timeout: 8000 });
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth-render="active"]')).toBeVisible({ timeout: 8000 });
  });

  test("leaving the homepage disposes the Earth canvas", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    await page.locator('header a[href="/about/"]:visible').first().click();
    await expect(page).toHaveURL(/\/about\/?$/);
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("homepage caps Earth pixel ratio and geometry", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    const scene = page.locator('[data-earth="webgl"]');
    await expect(scene.locator("canvas")).toBeVisible({ timeout: 15000 });
    const desktopDpr = Number(await scene.getAttribute("data-earth-dpr"));
    const desktopSegments = Number(await scene.getAttribute("data-earth-segments"));
    expect(desktopDpr).toBeGreaterThanOrEqual(1);
    expect(desktopDpr).toBeLessThanOrEqual(1.75);
    expect([64, 128]).toContain(desktopSegments);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(scene.locator("canvas")).toBeVisible({ timeout: 15000 });
    await expect(scene).toHaveAttribute("data-earth-segments", "64");
    const mobileDpr = Number(await scene.getAttribute("data-earth-dpr"));
    const mobileSegments = Number(await scene.getAttribute("data-earth-segments"));
    expect(mobileDpr).toBeGreaterThanOrEqual(1);
    expect(mobileDpr).toBeLessThanOrEqual(1.25);
    expect(mobileSegments).toBe(64);
  });

  test("mobile menu opens as a full navigation surface", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("button", { name: "Close menu" })).toBeFocused();
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    for (const url of [
      "/about/",
      "/one-health/",
      "/our-work/",
      "/contact/",
      "/get-involved/",
      "/donate/",
    ]) {
      await expect(menu.locator(`a[href="${url}"]`).first()).toBeVisible();
    }
    await expectPageFits(page);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    const open = page.getByRole("button", { name: "Open menu" });
    await expect(open).toBeFocused();
    await open.click();
    await menu.locator('summary[aria-label="Show Our work links"]').click();
    await menu.locator('a[href="/our-work/animal-health/"]').click();
    await expect(page).toHaveURL(/\/our-work\/animal-health\/?$/);
    await expect(menu).toBeHidden();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("homepage presents the Earth fallback when WebGL is unavailable", async ({ page }) => {
    await disableWebGL(page);
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await expect(page.locator(".earth-fallback")).toBeVisible({ timeout: 8000 });
    await page.locator("#one-health-tab-water").click();
    await expect(page.locator('[data-photo="water"] img')).toBeVisible();
    await expect(page.locator("#one-health-panel canvas")).toHaveCount(0);
  });

  test("homepage shows the Earth fallback after WebGL context loss", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    const extension = await page.locator("#one-health-panel canvas").evaluateHandle((canvas) => {
      if (!(canvas instanceof HTMLCanvasElement)) throw new Error("No Earth canvas");
      const gl = canvas.getContext("webgl2");
      const loss = gl?.getExtension("WEBGL_lose_context");
      if (!loss) throw new Error("Missing WebGL test extension");
      return loss;
    });
    await extension.evaluate((loss) => loss.loseContext());
    await expect(page.locator(".earth-fallback")).toBeVisible({ timeout: 8000 });
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await extension.evaluate((loss) => loss.restoreContext());
    await extension.dispose();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("homepage shows the Earth fallback when colour textures fail", async ({ page }) => {
    const blocked = page.waitForEvent("requestfailed", (req) => req.url().includes("earth-color-"));
    await page.route("**/earth/earth-color-*.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await blocked;
    await expect(page.locator(".earth-fallback")).toBeVisible({ timeout: 8000 });
    await expect(page.locator("#one-health-panel canvas")).toHaveCount(0);
  });

  test("reduced motion keeps the Earth fallback available", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.locator("#one-health-panel").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await expect(page.locator(".earth-fallback")).toBeVisible({ timeout: 8000 });
    await expect(page.locator("#one-health-panel canvas")).toHaveCount(0);
  });

  test("unpublished collections stay unavailable", async ({ page }) => {
    const projects = await page.goto("/projects/");
    expect(projects?.status()).toBe(404);
    const stories = await page.goto("/stories/");
    expect(stories?.status()).toBe(404);
    const media = await page.goto("/media/");
    expect(media?.status()).toBe(404);
  });
});
