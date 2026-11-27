import { expect, test } from "@playwright/test";
import { contactLinks } from "../src/config/business";
import { locales, pages, pagePath } from "../src/config/routes";

for (const locale of locales) {
  const alternate = locale === "fr" ? "en" : "fr";

  for (const key of pages) {
    test(`${locale} ${key} opens directly, reloads and switches to its counterpart`, async ({ page }) => {
      const path = pagePath(locale, key);
      expect((await page.goto(path))?.status()).toBe(200);
      expect((await page.reload())?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await page.locator(`[data-language-switcher] a[hreflang="${alternate}"]`).click();
      await expect(page).toHaveURL(new URL(pagePath(alternate, key), page.url()).href);
      await expect(page.locator("html")).toHaveAttribute("lang", alternate);
    });
  }

  test(`${locale} menu reaches the wholesale enquiry actions`, async ({ page, isMobile }) => {
    await page.goto(pagePath(locale, "home"));
    if (isMobile) await page.locator("header summary").press("Enter");
    const wholesalePath = pagePath(locale, "wholesale");
    await page.locator(`header a[href="${wholesalePath}"]:visible`).click();
    await expect(page).toHaveURL(new URL(wholesalePath, page.url()).href);
    await expect(page.locator("main").getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", contactLinks.whatsapp);
  });
}
