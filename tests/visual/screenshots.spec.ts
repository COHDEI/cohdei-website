import { test } from "@playwright/test";

const viewports = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

const routes = ["/", "/about/", "/one-health/", "/get-involved/", "/contact/"];

for (const viewport of viewports) {
  for (const route of routes) {
    test(`screenshot ${viewport.name} ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(800);
      const slug = route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-|-$/g, "");
      await page.screenshot({
        path: `screenshots/${viewport.name}/${slug}.png`,
        fullPage: true,
      });
    });
  }
}
