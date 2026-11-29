import { expect, test } from "@playwright/test";
import { brandLogo, business, contactLinks, websiteSchema } from "../src/config/business";
import { isPublicIndexingEnabled } from "../src/config/indexing";
import { alternatePagePaths, locales, pagePath, pages } from "../src/config/routes";

const origin = `https://${business.domain}`;
const indexing = isPublicIndexingEnabled();
const widths = [320, 390, 768, 1024, 1440, 1920];

test.describe("static root entry", () => {
  test.use({ javaScriptEnabled: false, locale: "fr-CM" });

  test("opens the English homepage even with a French browser locale", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("main h1")).toBeVisible();
    expect((await page.reload())?.status()).toBe(200);
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test("provides a keyboard-accessible English fallback and brand metadata", async ({ page }) => {
    // Suppress automatic navigation to exercise the original fallback markup.
    await page.route("/", async (route) => {
      const response = await route.fetch();
      expect(response.status()).toBe(200);
      const body = (await response.text()).replace(/<meta http-equiv="refresh"[^>]*>/, "");
      await route.fulfill({ response, body });
    });
    await page.goto("/");
    const robots = page.locator('meta[name="robots"]');
    if (indexing) await expect(robots).toHaveCount(0);
    else await expect(robots).toHaveAttribute("content", "noindex, nofollow");
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", business.name);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.ico");
    expect(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "")).toEqual(websiteSchema);
    const fallback = page.getByRole("link", { name: "Continue to Bonjour Douala" });
    await page.keyboard.press("Tab");
    await expect(fallback).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/en\/$/);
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
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description).toBeTruthy();
      for (const channel of ["og", "twitter"]) {
        await expect(page.locator(`meta[content][${channel === "og" ? "property" : "name"}="${channel}:title"]`)).toHaveAttribute("content", title);
        await expect(page.locator(`meta[content][${channel === "og" ? "property" : "name"}="${channel}:description"]`)).toHaveAttribute("content", description!);
      }
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
      for (const tag of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
        await expect(page.locator(tag)).toHaveAttribute("content", origin + brandLogo.sharing.url);
        await expect(page.locator(tag)).toHaveAttribute("content", /^https:\/\/bonjourdouala\.com\/images\/[\w-]+\.png$/);
      }
      for (const area of ["header", "footer"]) {
        const logo = page.locator(`${area} img[src="${brandLogo.primary.src}"]`);
        await expect(logo).toHaveAttribute("alt", business.name);
        await expect(logo).toHaveAttribute("width", String(brandLogo.primary.width));
        await expect(logo).toHaveAttribute("height", String(brandLogo.primary.height));
        await expect(logo).toHaveAttribute("src", /^\/images\/[\w-]+\.svg$/);
        await logo.scrollIntoViewIfNeeded();
        await expect(logo).toBeVisible();
        expect(await logo.evaluate(async (image: HTMLImageElement) => (await image.decode(), image.naturalWidth))).toBeGreaterThan(0);
        // Keep the official logo prominent: at least 56 CSS px tall in both header and footer.
        expect((await logo.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(56);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + route);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + route);
      await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", business.name);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href", origin + pagePath("en", name));
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", `${locale}_CM`);
      await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.ico");
      for (const [language, path] of Object.entries(alternatePagePaths(name))) {
        await expect(page.locator(`head link[hreflang="${language}"]`)).toHaveAttribute("href", origin + path);
      }
      const robots = page.locator('meta[name="robots"]');
      if (indexing) await expect(robots).toHaveCount(0);
      else await expect(robots).toHaveAttribute("content", "noindex, nofollow");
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

      const related = {
        home: ["products", "wholesale", "about"],
        products: ["wholesale", "contact"],
        about: ["products", "contact"],
        wholesale: ["products", "contact"],
        contact: [],
      } as const;
      for (const destination of related[name]) {
        await expect(page.locator(`main a[href="${pagePath(locale, destination)}"]`).first()).toHaveText(/.+/);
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

test("export includes crawl metadata, favicon and a 404 document", async ({ page, request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const rules = await robots.text();
  expect(rules).toContain("Allow: /");
  if (indexing) expect(rules).toContain(`Sitemap: ${origin}/sitemap.xml`);
  else expect(rules).not.toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(indexing ? 200 : 404);
  if (indexing) {
    const urls = await page.evaluate((source) => {
      const doc = new DOMParser().parseFromString(source, "application/xml");
      if (doc.querySelector("parsererror")) throw Error("Invalid sitemap XML");
      return [...doc.getElementsByTagName("loc")].map((item) => item.textContent);
    }, await sitemap.text());
    const expected = locales.flatMap((locale) => pages.map((name) => origin + pagePath(locale, name)));
    expect(urls.sort()).toEqual(expected.sort());
  }
  const titles = await Promise.all(locales.flatMap((locale) => pages.map(async (page) => {
    const response = await request.get(pagePath(locale, page));
    return (await response.text()).match(/<title>([^<]+)<\/title>/)?.[1];
  })));
  expect(titles.every(Boolean)).toBe(true);
  expect(new Set(titles).size).toBe(titles.length);
  for (const [path, type] of [["/favicon.ico", /icon/], [brandLogo.primary.src, /^image\/svg\+xml/], [brandLogo.sharing.url, /^image\/png/]] as const) {
    const asset = await request.get(path);
    expect(asset.status()).toBe(200);
    expect(asset.headers()["content-type"]).toMatch(type);
  }
  expect((await request.get("/404.html")).status()).toBe(200);
  for (const path of ["/missing-qa-page/", "/en/missing-qa-page/", "/images/missing-qa-image.webp"]) {
    const missing = await request.get(path, { maxRedirects: 0 });
    expect(missing.status()).toBe(404);
    expect(missing.headers().location).toBeUndefined();
    expect(await missing.text()).toContain("<h1>Page not found</h1>");
  }
  expect((await page.goto("/en/missing-qa-page/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page).toHaveURL(/\/en\/missing-qa-page\/$/);
  await page.getByRole("link", { name: "Bonjour Douala homepage" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
});
