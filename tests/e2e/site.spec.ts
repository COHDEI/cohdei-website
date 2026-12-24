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

  test("unpublished collections stay unavailable", async ({ page }) => {
    const projects = await page.goto("/projects/");
    expect(projects?.status()).toBe(404);
    const stories = await page.goto("/stories/");
    expect(stories?.status()).toBe(404);
    const media = await page.goto("/media/");
    expect(media?.status()).toBe(404);
  });
});
