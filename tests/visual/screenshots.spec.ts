import { test, type Page } from "@playwright/test";

const viewports = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

const routes = ["/", "/about/", "/one-health/", "/get-involved/", "/contact/"];

async function revealPage(page: Page) {
  await page.evaluate(async () => {
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 520) {
      window.scrollTo(0, y);
      await delay(140);
    }
    window.scrollTo(0, 0);
    await delay(500);
  });
}

for (const viewport of viewports) {
  for (const route of routes) {
    test(`screenshot ${viewport.name} ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      await revealPage(page);
      const slug = route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-|-$/g, "");
      await page.screenshot({
        path: `screenshots/${viewport.name}/${slug}.png`,
        fullPage: true,
      });
    });
  }
}
