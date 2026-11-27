import { expect, test } from "@playwright/test";
import { business, contactLinks } from "../src/config/business";
import { locales, pagePath, pages } from "../src/config/routes";

const origin = `https://${business.domain}`;
const widths = [320, 390, 768, 1024, 1440, 1920];

test.describe("static root entry", () => {
  test.use({ javaScriptEnabled: false, locale: "en-US" });

  test("opens the French homepage and refreshes in French", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/fr\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("main h1")).toBeVisible();
    expect((await page.reload())?.status()).toBe(200);
    await expect(page).toHaveURL(/\/fr\/$/);
  });

  test("provides a keyboard-accessible French fallback", async ({ page }) => {
    // Suppress automatic navigation to exercise the original fallback markup.
    await page.route("/", async (route) => {
      const response = await route.fetch();
      expect(response.status()).toBe(200);
      const body = (await response.text()).replace(/<meta http-equiv="refresh"[^>]*>/, "");
      await route.fulfill({ response, body });
    });
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const fallback = page.getByRole("link", { name: "Accéder à l’accueil de Bonjour Douala" });
    await page.keyboard.press("Tab");
    await expect(fallback).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/fr\/$/);
  });
});

for (const locale of locales) {
  for (const name of pages) {
    test(`${locale} ${name} export metadata, assets and responsive layout`, async ({ page }) => {
      const route = pagePath(locale, name);
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect((await page.goto(route))?.status()).toBe(200);
      expect((await page.reload())?.status()).toBe(200);
      await expect(page).toHaveURL(originURL => originURL.pathname === route);
      await expect(page.locator("main h1")).toHaveCount(1);
      await expect(page).toHaveTitle(new RegExp(`\\| ${business.name}$`));
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + route);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + route);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", `${locale}_CM`);
      await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.ico");
      for (const language of locales) {
        await expect(page.locator(`head link[hreflang="${language}"]`)).toHaveAttribute("href", origin + pagePath(language, name));
      }
      await expect(page.locator("footer")).toContainText(`${business.address}, ${business.city}`);
      for (const area of ["footer", ...(name === "contact" || name === "wholesale" ? ["main"] : [])]) {
        await expect(page.locator(`${area} a[href="${contactLinks.whatsapp}"]`)).toHaveCount(1);
        await expect(page.locator(`${area} a[href="${contactLinks.email}"]`)).toHaveCount(1);
      }
      await expect(page.locator('a[href^="tel:" i]')).toHaveCount(0);
      await expect(page.locator("nextjs-portal")).toHaveCount(0);
      await expect(page.locator('script[src^="/_next/"]')).toHaveCount(0);
      await expect(page.locator('script[src="/site-interactions.js"]')).toHaveCount(1);
      await expect(page.locator("main")).not.toContainText(/description pending|description à venir|development image placeholder/i);

      await page.evaluate(() => document.fonts.ready);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 844 });
        const layout = await page.evaluate(() => {
          const header = document.querySelector("header")!;
          const bounds = header.getBoundingClientRect();
          return {
            viewport: window.innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            headerTop: bounds.top,
            headerHeight: bounds.height,
            mainTop: document.querySelector("main")!.getBoundingClientRect().top,
            fixed: getComputedStyle(header).position,
          };
        });
        expect(layout).toEqual({ viewport: width, scrollWidth: width, headerTop: 0, headerHeight: width < 1024 ? 74 : 83, mainTop: width < 1024 ? 74 : 83, fixed: "fixed" });
      }

      const active = page.locator("header nav:not([data-language-switcher]) a[aria-current=page]:visible");
      await expect(active).toHaveAttribute("href", route);
      const images = page.locator("main img");
      for (const image of await images.all()) {
        await expect(image).toHaveAttribute("alt", /.+/);
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((element: HTMLImageElement) => element.decode());
      }
      expect(errors).toEqual([]);
    });
  }
}

test("mobile menu and skip link are operable by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/fr/");
  await page.keyboard.press("Tab");
  const skip = page.locator('a[href="#main"]');
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const summary = page.locator("header summary");
  await summary.press("Enter");
  const links = page.locator("header details nav a");
  await expect(links.first()).toBeVisible();
  expect(await links.evaluateAll((anchors) => anchors.every((anchor) => anchor instanceof HTMLElement && anchor.offsetHeight >= 44))).toBe(true);
  await links.first().focus();
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await expect(links.first()).toBeHidden();

  await page.goto("/fr/#home-story");
  await expect(page.locator("header")).toHaveAttribute("data-scrolled", "");
  await expect.poll(async () => {
    const position = await page.locator("#home-story").boundingBox();
    const header = await page.locator("header").boundingBox();
    return !!position && !!header && header.y === 0 && position.y >= header.height - 1;
  }).toBe(true);
});

test("export includes crawl metadata, favicon and a 404 document", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const locale of locales) {
    for (const page of pages) expect(xml).toContain(`<loc>${origin}${pagePath(locale, page)}</loc>`);
  }
  const titles = await Promise.all(locales.flatMap((locale) => pages.map(async (page) => {
    const response = await request.get(pagePath(locale, page));
    return (await response.text()).match(/<title>([^<]+)<\/title>/)?.[1];
  })));
  expect(titles.every(Boolean)).toBe(true);
  expect(new Set(titles).size).toBe(titles.length);
  expect((await request.get("/favicon.ico")).status()).toBe(200);
  expect((await request.get("/404.html")).status()).toBe(200);
  expect((await request.get("/en/missing-qa-page/")).status()).toBe(404);
});
