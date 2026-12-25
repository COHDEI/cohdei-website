import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about/",
  "/one-health/",
  "/our-work/",
  "/our-work/human-health/",
  "/our-work/animal-health/",
  "/our-work/environmental-health/",
  "/our-work/community-empowerment/",
  "/get-involved/",
  "/get-involved/volunteer/",
  "/get-involved/partnerships/",
  "/contact/",
  "/privacy/",
  "/accessibility/",
];

test.describe("public routes", () => {
  for (const route of routes) {
    test(`renders ${route}`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 5000 });
    });
  }

  test("homepage presents the Earth experience", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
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
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    expect(earthMaps.some((url) => url.includes("/earth/earth-color-2k.jpg"))).toBeTruthy();
  });

  test("desktop Earth remains available when the 4K colour map fails", async ({ page }) => {
    await page.route("**/earth/earth-color-4k.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("optional Earth maps do not block the scene", async ({ page }) => {
    await page.route("**/earth/earth-bump.jpg", (route) => route.abort());
    await page.route("**/earth/earth-clouds.png", (route) => route.abort());
    await page.route("**/earth/earth-night.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
  });

  test("homepage suspends Earth rendering when the panel is offscreen", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('[data-earth-render="active"]')).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator('[data-earth-render="paused"]')).toBeAttached({ timeout: 8000 });
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth-render="active"]')).toBeVisible({ timeout: 8000 });
  });

  test("leaving the homepage disposes the Earth canvas", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    await page.goto("/about/");
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("homepage caps Earth pixel ratio and geometry", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    const scene = page.locator('[data-earth="webgl"]');
    await expect(scene.locator("canvas")).toBeVisible({ timeout: 15000 });
    const desktopDpr = Number(await scene.getAttribute("data-earth-dpr"));
    const desktopSegments = Number(await scene.getAttribute("data-earth-segments"));
    expect(desktopDpr).toBeGreaterThanOrEqual(1);
    expect(desktopDpr).toBeLessThanOrEqual(1.75);
    expect([64, 128]).toContain(desktopSegments);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(scene.locator("canvas")).toBeVisible({ timeout: 15000 });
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
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "About" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "One Health" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Our Work" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Contact" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Get Involved" })).toBeVisible();
  });

  test("homepage presents the Earth fallback when WebGL is unavailable", async ({ page }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function getContext(
        this: HTMLCanvasElement,
        contextId: string,
        options?: unknown,
      ) {
        if (contextId === "webgl" || contextId === "webgl2" || contextId === "experimental-webgl") {
          return null;
        }
        return original.call(this, contextId as "2d", options as CanvasRenderingContext2DSettings);
      } as typeof HTMLCanvasElement.prototype.getContext;
    });
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await expect(page.locator('[data-earth="fallback"]')).toBeVisible({ timeout: 8000 });
  });

  test("homepage shows the Earth fallback after WebGL context loss", async ({ page }) => {
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-earth="webgl"] canvas')).toBeVisible({ timeout: 15000 });
    await page.evaluate(() => {
      const canvas = document.querySelector('[data-earth="webgl"] canvas');
      if (!(canvas instanceof HTMLCanvasElement)) return;
      const gl = canvas.getContext("webgl2");
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    });
    await expect(page.locator('[data-earth="fallback"]')).toBeVisible({ timeout: 8000 });
    await expect(page.locator("#one-health-heading")).toBeVisible();
  });

  test("homepage shows the Earth fallback when colour textures fail", async ({ page }) => {
    await page.route("**/earth/earth-color-*.jpg", (route) => route.abort());
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await expect(page.locator('[data-earth="fallback"]')).toBeVisible({ timeout: 8000 });
  });

  test("reduced motion keeps the Earth fallback available", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await expect(page.locator("#one-health-heading")).toBeVisible();
    await expect(page.locator('[data-earth="fallback"]')).toBeVisible({ timeout: 8000 });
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
