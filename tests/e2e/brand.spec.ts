import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator } from "@playwright/test";
import { expectPageFits } from "../pages";

test.use({ reducedMotion: "reduce" });

// These controls and their surrounding surfaces use opaque sRGB colours.
function relativeLuminance(color: string) {
  const rgb = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color);
  if (!rgb) throw new Error("Expected an opaque sRGB colour, received " + color);
  const linear = (channel: string) => {
    const c = Number(channel) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const [r = 0, g = 0, b = 0] = rgb.slice(1).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: string, second: string) {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

async function expectFocusRing(link: Locator, surface: Locator) {
  await expect(link).toBeFocused();
  await expect(link).toBeInViewport();
  const ring = await link.evaluate((element) => {
    const style = getComputedStyle(element);
    return { color: style.outlineColor, width: parseFloat(style.outlineWidth) };
  });
  const background = await surface.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(ring.width).toBeGreaterThanOrEqual(2);
  expect(contrast(ring.color, background)).toBeGreaterThanOrEqual(3);
}

async function expectTouchTargets(targets: Locator) {
  await expect(targets.first()).toBeVisible();
  const undersized = await targets.evaluateAll((elements) =>
    elements.flatMap((element) => {
      const { width, height } = element.getBoundingClientRect();
      const name = element.getAttribute("aria-label") ?? element.textContent?.trim();
      return width < 44 || height < 44 ? [{ name, width, height }] : [];
    }),
  );
  expect(undersized).toEqual([]);
}

test("keyboard focus on both surfaces and Donate contrast", async ({ page }) => {
  await page.goto("/contact/");
  const primary = page.getByRole("navigation", { name: "Primary" });
  const donate = primary.getByRole("link", { name: "Donate" });
  await primary.getByRole("link", { name: "Get involved" }).press("Tab");
  await expectFocusRing(donate, page.getByRole("banner"));
  await expect(donate).toHaveCSS("height", "44px");
  await expect(donate).toHaveCSS("background-color", "rgb(73, 33, 101)");
  expect((await donate.boundingBox())?.width).toBeLessThan(132);

  const textContrast = async () => {
    const colors = await donate.evaluate((link) => {
      const { color, backgroundColor } = getComputedStyle(link);
      return { color, backgroundColor };
    });
    return contrast(colors.color, colors.backgroundColor);
  };
  expect(await textContrast()).toBeGreaterThanOrEqual(4.5);
  await donate.hover();
  expect(await textContrast()).toBeGreaterThanOrEqual(4.5);
  await page.mouse.down();
  expect(await textContrast()).toBeGreaterThanOrEqual(4.5);
  await page.mouse.move(0, 0);
  await page.mouse.up();

  const links = page.getByRole("navigation", { name: "Footer" }).getByRole("link");
  await links.first().press("Tab");
  await expectFocusRing(links.nth(1), page.locator("footer"));
});

test.describe("expanded touch menu", () => {
  test.use({ isMobile: true, hasTouch: true });

  for (const [width, height] of [
    [320, 568],
    [844, 390],
  ] as const) {
    test(`menu targets, contrast and last link at ${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/our-work/");
      await page.getByRole("button", { name: "Open menu" }).tap();
      const menu = page.getByRole("dialog", { name: "Menu" });
      await menu.locator("summary").tap();
      await expect(menu.getByRole("link", { name: "Community Empowerment" })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expectTouchTargets(menu.locator("a, summary, button"));
      const donate = menu.getByRole("link", { name: "Donate" });
      await expect(donate).toHaveCSS("height", "44px");
      await expect(donate).toHaveCSS("background-color", "rgb(255, 255, 255)");
      await expect(donate).toHaveCSS("color", "rgb(73, 33, 101)");
      const nav = await menu.locator(".mobile-nav").boundingBox();
      expect((await donate.boundingBox())?.width).toBe(nav?.width);
      const report = await new AxeBuilder({ page })
        .include("dialog[open]")
        .withRules(["color-contrast"])
        .analyze();
      expect(report.violations).toEqual([]);
      const last = menu.getByRole("link", { name: "Partnerships" });
      await last.scrollIntoViewIfNeeded();
      await expect(last).toBeInViewport({ ratio: 1 });
      await last.tap();
      await expect(page).toHaveURL(/\/get-involved\/partnerships\/$/);
    });
  }
});

// A 1280 × 1024 window at 400% page zoom has a 320 × 256 CSS pixel viewport.
for (const route of ["/", "/one-health/", "/our-work/community-empowerment/", "/donate/"]) {
  test(`reflow and touch targets at 320 CSS pixels on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 256 });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await expectPageFits(page);
    await expectTouchTargets(
      page.locator('footer a, main :is(.cohdei-action, .cohdei-link, [role="tab"]):visible'),
    );
  });
}

test("404 recovery works by keyboard with 200% text", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  const response = await page.goto("/not-found/");
  expect(response?.status()).toBe(404);
  await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
  await page.evaluate(() => document.fonts.ready);
  await expectPageFits(page);
  const report = await new AxeBuilder({ page }).include("main").analyze();
  const serious = report.violations.filter(
    (rule) => rule.impact === "serious" || rule.impact === "critical",
  );
  expect(serious).toEqual([]);
  const main = page.getByRole("main");
  const home = main.getByRole("link", { name: "Return home" });
  await main.press("Tab");
  await expect(home).toBeFocused();
  await expect(home).toBeInViewport();
  await home.press("Enter");
  await expect(page).toHaveURL("/");
});

test("homepage actions use a consistent button height", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => document.fonts.ready);
    const actions = page.locator(".cohdei-action, .health-actions button");
    await expect(actions.first()).toBeVisible();
    for (const action of await actions.all()) {
      await expect(action).toHaveCSS("height", "44px");
    }
  }
});
