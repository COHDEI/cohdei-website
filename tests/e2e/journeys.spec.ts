import { expect, test } from "@playwright/test";
import { expectPageFits } from "../pages";

const folder = "/brand/COHDEI-Brand/";
const prefix = folder + "Web/COHDEI-";

test("approved logo, metadata, icon files and social preview", async ({ page, request }) => {
  await page.goto("/");
  const home = page.locator("header").getByRole("link", { name: /cohdei home/i });
  await expect(home).toHaveAttribute("href", "/");
  await expect(home.locator("img")).toHaveAttribute("src", prefix + "Compact.svg");
  await expect(home.locator("img")).toHaveCount(1);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#492165");
  await expect(page.locator("footer")).toHaveCSS("background-color", "rgb(73, 33, 101)");
  await expect(page.locator("footer picture img")).toBeVisible();
  await expect(page.locator("footer picture source")).toHaveAttribute(
    "srcset",
    prefix + "Primary-Reverse.svg",
  );
  expect((await request.get("/favicon.ico")).ok()).toBeTruthy();
  for (const url of [
    prefix + "Favicon.svg",
    folder + "PNG/COHDEI-Favicon.png",
    folder + "Web/favicon.ico",
    folder + "Web/apple-touch-icon.png",
  ]) {
    await expect(page.locator(`link[rel*="icon"][href="${url}"]`)).toBeAttached();
    expect((await request.get(url)).ok()).toBeTruthy();
  }
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.icons).toContainEqual(expect.objectContaining({ src: prefix + "Favicon.svg" }));
  const schema = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(JSON.parse(schema ?? "{}").logo.url).toContain(prefix + "Emblem.svg");
  const size = await page.evaluate(async () => {
    const preview = new Image();
    preview.src = "/brand/social.png";
    await preview.decode();
    return [preview.naturalWidth, preview.naturalHeight];
  });
  expect(size).toEqual([1200, 630]);
});

test("desktop keyboard navigation and primary action", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.locator(".skip-link");
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
  const menu = page.locator('summary[aria-label="Show Our work links"]:visible');
  await menu.press("Enter");
  const submenu = page.locator('header a[href="/our-work/environmental-health/"]:visible');
  await expect(submenu).toBeVisible();
  await submenu.press("Escape");
  await expect(menu).toBeFocused();
  await expect(submenu).toBeHidden();
  await menu.press("Enter");
  await submenu.press("Enter");
  await expect(page).toHaveURL(/\/our-work\/environmental-health\/?$/);
  await page
    .locator("header")
    .getByRole("link", { name: /cohdei home/i })
    .click();
  await page.locator('[data-section="hero"] a[href="/our-work/"]').click();
  await expect(page).toHaveURL(/\/our-work\/?$/);
});

test("scroll draws the path through the approach", async ({ page }) => {
  await page.goto("/");
  const approach = page.locator('[data-section="approach"]');
  const offset = () =>
    approach
      .locator("ol path")
      .first()
      .evaluate((path) => Number.parseFloat(getComputedStyle(path).strokeDashoffset));
  await approach.evaluate((section) => {
    const y = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo(0, y - window.innerHeight * 0.9);
  });
  await expect.poll(offset, { timeout: 10000 }).toBeGreaterThan(0.9);
  await approach.evaluate((section) => {
    const y = window.scrollY + section.getBoundingClientRect().bottom;
    window.scrollTo(0, y - window.innerHeight * 0.5);
  });
  await expect.poll(offset).toBeLessThan(0.1);
});

test("phone rotation keeps the navigation reachable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  const size = await open.boundingBox();
  expect(size?.height).toBeGreaterThanOrEqual(44);
  expect(size?.width).toBeGreaterThanOrEqual(44);
  await open.click();
  await page.setViewportSize({ width: 844, height: 390 });
  await expectPageFits(page);
  const close = page.getByRole("button", { name: "Close menu" });
  await expect(close).toBeInViewport();
  await close.click();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(open).toBeHidden();
  await expectPageFits(page);
});

test("all six chapters are operable with a keyboard and without motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  await tabs.first().click();
  for (let i = 1; i < 6; i++) {
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(i)).toBeFocused();
    await expect(tabs.nth(i)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator('[data-section="one-health"]')).toHaveAttribute(
      "data-earth-stage",
      String(i),
    );
    await expect(page.locator("#one-health-heading")).toBeVisible();
  }
  await expect(page.getByRole("tabpanel").locator(`img[src="${prefix}Emblem.svg"]`)).toBeVisible();
  await page.keyboard.press("Home");
  await expect(tabs.first()).toBeFocused();
  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await page.getByRole("button", { name: /start again/i }).click();
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
});

test("the photo story and footer work on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const story = page.locator('[data-section="one-health"]');
  const tabs = story.getByRole("tab");
  const photo = story.locator("[data-photo] img");
  const sources = new Set<string>();
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click();
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveAttribute("src", /^\/images\/.+\.jpg$/);
    await expect(photo).toHaveAttribute("alt", /\S+/);
    await expect
      .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
    sources.add((await photo.getAttribute("src")) ?? "");
    await expectPageFits(page);
  }
  expect(sources.size).toBe(6);
  await story.getByRole("button", { name: "Previous chapter" }).click();
  await expect(tabs.nth(4)).toHaveAttribute("aria-selected", "true");
  const footer = page.locator("footer");
  await expect(footer.locator(".footer-signature > p:last-child")).toHaveText(
    "Community One Health Development Empowerment Initiative",
  );
  await expect(footer.locator('nav a[href^="/our-work/"]')).toHaveCount(5);
  await footer.locator('nav a[href="/get-involved/volunteer/"]').click();
  await expect(page).toHaveURL(/\/get-involved\/volunteer\/?$/);
});

test("all five emblem choices reveal related reading", async ({ page }) => {
  await page.goto("/one-health/");
  const explorer = page.locator("fieldset[data-emblem]");
  await expect(explorer.getByRole("radio", { checked: true })).toHaveValue("shared");
  for (const topic of ["people", "animals", "plants", "water", "shared"]) {
    await explorer.locator(`label[for="emblem-${topic}"]`).click();
    await expect(explorer.getByRole("radio", { checked: true })).toHaveValue(topic);
    await expect(explorer.locator(`[data-topic="${topic}"] a`)).toBeVisible();
  }
  const sources = page.locator('main a[href^="https://"]');
  expect(await sources.count()).toBeGreaterThan(0);
  for (const link of await sources.all()) {
    const href = new URL((await link.getAttribute("href")) ?? "");
    expect(["www.who.int", "www.fao.org"]).toContain(href.hostname);
    await expect(link).toHaveAccessibleName(/\S+/);
    // Exercise navigation without depending on third-party uptime or sending visitor data.
    await page.route(href.href, (route) => route.fulfill({ contentType: "text/html", body: "OK" }));
    await link.click();
    await expect(page).toHaveURL(href.href);
    await page.goBack();
  }
});

test("responsive photograph retries its original source", async ({ page }) => {
  await page.route("**/hero/hero-farmer-cattle-*.webp", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await route.abort();
  });
  await page.goto("/");
  const photo = page.locator('[data-section="hero"] img[src$="hero-farmer-cattle.jpg"]');
  await expect
    .poll(() =>
      photo.evaluate(
        (img) =>
          img instanceof HTMLImageElement &&
          img.currentSrc.endsWith("/images/hero/hero-farmer-cattle.jpg") &&
          img.naturalWidth > 0,
      ),
    )
    .toBe(true);
});

test("missing photography leaves a readable hero and usable links", async ({ page }) => {
  await page.route(/\/hero\/hero-farmer-cattle.*\.(webp|jpe?g)$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await route.abort();
  });
  await page.goto("/");
  const hero = page.locator('[data-section="hero"]');
  await expect(hero.locator("[data-image-fallback]")).toHaveAttribute("aria-label", /\S+/);
  await expect(hero.getByRole("heading")).toBeVisible();
  await hero.locator('a[href="/get-involved/"]').click();
  await expect(page).toHaveURL(/\/get-involved\/?$/);
});

test("participation pages publish only configured channels", async ({ page }) => {
  for (const path of ["/contact/", "/get-involved/volunteer/", "/get-involved/partnerships/"]) {
    await page.goto(path);
    await expect(page.locator("main form")).toHaveCount(0);
    const links = page.locator('main a[href^="mailto:"], main a[href^="https:"]');
    if ((await links.count()) === 0) {
      await expect(page.locator("[data-contact-unavailable]").first()).toBeVisible();
    }
    const contacts = [
      process.env.NEXT_PUBLIC_CONTACT_EMAIL,
      process.env.NEXT_PUBLIC_VOLUNTEER_EMAIL,
      process.env.NEXT_PUBLIC_PARTNERSHIP_EMAIL,
      process.env.NEXT_PUBLIC_KOBO_VOLUNTEER_URL,
    ].map((value) => value?.trim());
    for (const link of await links.all()) {
      const href = await link.getAttribute("href");
      expect(contacts).toContain(href?.replace(/^mailto:/, ""));
    }
  }
});

test.describe("no JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("mission, chapter transcript and routes remain usable", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    const transcript = page.locator('[data-section="one-health"] ol li');
    await expect(transcript).toHaveCount(6);
    await expect(transcript.last()).toBeVisible();
    await expectPageFits(page);
    await page.locator('footer a[href="/about/"]').first().click();
    await expect(page).toHaveURL(/\/about\/?$/);
  });
});

for (const width of [320, 390, 768, 1024, 1280, 1440]) {
  test(`logo selection and white header surface at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const header = page.locator(".site-header");
    const logo = header.locator(":scope > .header-bar img");
    const filename = "Compact.svg";
    const source = () => logo.evaluate((img: HTMLImageElement) => new URL(img.currentSrc).pathname);
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(page.locator("html")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect.poll(source).toEqual(prefix + filename);
    const position = await logo.boundingBox();
    const expectedWidth =
      width >= 1024
        ? Math.min(224, Math.max(192, width * 0.165))
        : Math.min(180, Math.max(144, width * 0.42));
    expect(position?.width).toBeCloseTo(expectedWidth, 1);
    expect((await header.boundingBox())?.height).toBe(width >= 1024 ? 80 : 72);
    const frame = await page.locator(".hero-photo").boundingBox();
    expect(frame?.x).toBe(0);
    expect(frame?.width).toBe(width);
    // The header is now inside the first viewport. Only its white strip can sit behind it.
    const bar = await header.boundingBox();
    expect(frame?.y).toBe((bar?.y ?? 0) + (bar?.height ?? 0));
    expect((await page.locator(".home-hero").boundingBox())?.y).toBe(0);
    if (width <= 768) {
      await expect(page.locator(".hero-photo")).toHaveCSS("mask-image", /linear-gradient/);
    }
    await page.locator('[data-section="challenge"]').evaluate((node) => node.scrollIntoView());
    await expect(header).toHaveCSS("background-color", "rgb(255, 255, 255)");
    expect(await logo.boundingBox()).toEqual(position);
    expect(await source()).toBe(prefix + filename);
    const signature = page.locator(".footer-signature");
    await signature.scrollIntoViewIfNeeded();
    const footer = signature.locator("img");
    const full = width >= 608;
    await expect
      .poll(() =>
        footer.evaluate((img: HTMLImageElement) =>
          img.naturalWidth ? new URL(img.currentSrc).pathname : "",
        ),
      )
      .toEqual(prefix + (full ? "Primary-Reverse.svg" : "Compact-Reverse.svg"));
    const size = await footer.boundingBox();
    expect(size?.width).toBeGreaterThanOrEqual(full ? 520 : 200);
    expect((size?.width ?? 0) / (size?.height ?? 1)).toBeCloseTo(full ? 1036 / 267 : 1016 / 204, 1);
    await expect(signature.locator("p")).toBeVisible({ visible: !full });
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    expect(await source()).toBe(prefix + filename);
    await expectPageFits(page);
  });
}

test("the donation path and privacy page match the published channels", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.locator('[data-section="donations"] a[href="/donate/"]').click();
  await expect(page).toHaveURL(/\/donate\/?$/);
  await expect(page.locator("main form")).toHaveCount(0);
  await expect(page.locator('.giving-goals a[href^="/our-work/"]')).toHaveCount(4);
  const link = page.locator("[data-donation-link]");
  if (await link.count()) {
    const url = await link.getAttribute("href");
    expect(url).toBe(process.env.NEXT_PUBLIC_DONATION_URL?.trim());
    expect(url).toMatch(/^https:\/\//);
  } else {
    await expect(page.locator("[data-donation-unavailable]")).toBeVisible();
  }
  if (!process.env.NEXT_PUBLIC_DONATION_EMAIL) {
    await expect(page.locator("[data-donation-enquiry]")).toHaveCount(0);
  }
  await page.locator('footer a[href="/privacy/"]').click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
  await expect(page.locator('a[href="/accessibility/"]')).toHaveCount(0);
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain("/donate/");
  expect(map).not.toContain("/accessibility/");
});

test("mobile navigation respects reduced motion and reaches Donate", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const trigger = page.locator('button[aria-label="Open menu"]');
  await expect(trigger).toHaveText("");
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("button", { name: "Close menu" })).toHaveText("");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(menu).toHaveCSS("background-color", "rgb(73, 33, 101)");
  await expect(menu.locator(".menu-number")).toHaveCount(0);
  await expect(menu.locator("img")).toHaveAttribute("src", prefix + "Compact-Reverse.svg");
  const regular = page.locator(".site-header > .header-bar img");
  expect((await menu.locator("img").boundingBox())?.width).toEqual(
    (await regular.boundingBox())?.width,
  );
  await expect(menu.locator(".nav-title").first()).toHaveCSS("animation-name", "none");
  await menu.getByRole("link", { name: "Donate" }).click();
  await expect(page).toHaveURL(/\/donate\/?$/);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".site-header")).toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("Our work keeps a white arrow on the purple mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const toggle = page.locator(".mobile-nav summary");
  const arrow = toggle.locator("svg");
  async function expectClearArrow() {
    await expect(toggle).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(arrow).toHaveCSS("stroke", "rgb(255, 255, 255)");
    await expect(arrow).toBeVisible();
  }
  await toggle.hover();
  await expectClearArrow();
  await page.mouse.down();
  await expectClearArrow();
  await page.mouse.up();
  await expect(page.locator(".mobile-nav details")).toHaveAttribute("open", "");
  await expectClearArrow();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS("outline-style", "solid");
  await expectClearArrow();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
});
