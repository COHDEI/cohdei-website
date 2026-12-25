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
