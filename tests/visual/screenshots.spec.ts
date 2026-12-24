import { test, type Page } from "@playwright/test";

const viewports = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "laptop-1366", width: 1366, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "desktop-1920", width: 1920, height: 1080 },
];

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
];

const fullMatrix = new Set(["mobile-390", "tablet-768", "desktop-1440", "desktop-1920"]);

async function revealPage(page: Page) {
  await page.evaluate(async () => {
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 520) {
      window.scrollTo(0, y);
      await delay(80);
    }
    window.scrollTo(0, 0);
    await delay(300);
  });
}

async function waitForEarth(page: Page) {
  const section = page.locator('[data-section="one-health"]');
  if ((await section.count()) === 0) return;
  await section.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => {
      if (document.querySelector('[data-earth="webgl"] canvas')) return true;
      const fallback = document.querySelector('[data-earth="fallback"]');
      return Boolean(fallback) && document.querySelectorAll("canvas").length === 0;
    },
    undefined,
    { timeout: 15000 },
  );
  await page.waitForTimeout(600);
}

for (const viewport of viewports) {
  for (const route of routes) {
    if (route !== "/" && !fullMatrix.has(viewport.name)) continue;
    test(`screenshot ${viewport.name} ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      await waitForEarth(page);
      await revealPage(page);
      const slug = route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-|-$/g, "");
      await page.screenshot({
        path: `screenshots/${viewport.name}/${slug}-full.png`,
        fullPage: true,
      });
      await page.screenshot({
        path: `screenshots/${viewport.name}/${slug}-viewport.png`,
        fullPage: false,
      });
    });
  }
}

const sections = [
  { name: "hero", selector: '[data-section="hero"]' },
  { name: "challenge", selector: '[data-section="challenge"]' },
  { name: "one-health", selector: '[data-section="one-health"]' },
  { name: "focus", selector: '[data-section="focus"]' },
  { name: "approach", selector: '[data-section="approach"]' },
  { name: "involved", selector: '[data-section="involved"]' },
  { name: "footer", selector: '[data-section="footer"]' },
];

for (const section of sections) {
  test(`homepage section ${section.name}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator(section.selector).evaluate((node) => {
      const top = node.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo(0, Math.max(0, top));
    });
    if (section.name === "one-health") await waitForEarth(page);
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `screenshots/desktop-1440/section-${section.name}.png` });
  });
}

for (const stage of [0, 1, 2, 3, 4]) {
  test(`one health stage ${stage}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
    await waitForEarth(page);
    await page.getByRole("tab").nth(stage).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `screenshots/desktop-1440/earth-stage-${stage}.png` });
  });
}

test("earth fallback screenshot", async ({ page }) => {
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
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#one-health-heading").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: "screenshots/desktop-1440/earth-fallback.png" });
});

test("mobile menu open", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Contact" })
    .waitFor();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "screenshots/mobile-390/menu-open.png" });
});

test("navigation after scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(400);
  await page.screenshot({ path: "screenshots/desktop-1440/nav-scrolled.png" });
});

test("reduced motion homepage", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: "screenshots/desktop-1440/reduced-motion.png", fullPage: true });
});

test("error and not found pages", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/this-route-does-not-exist/", { waitUntil: "networkidle" });
  await page.screenshot({ path: "screenshots/desktop-1440/not-found.png" });
});
