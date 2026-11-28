import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { business, contactLinks } from "../src/config/business.ts";
import { isPublicIndexingEnabled } from "../src/config/indexing.ts";
import { alternatePagePaths, locales, pages, pagePath } from "../src/config/routes.ts";

const expectedPaths = [
  "/fr/", "/fr/produits/", "/fr/a-propos/", "/fr/revendeurs/", "/fr/contact/",
  "/en/", "/en/products/", "/en/about/", "/en/wholesale/", "/en/contact/",
];
const expectedProducts = [
  ["bigBread", "BIG bread"], ["smallSlicedBread", "Small Sliced bread"],
  ["kumba", "Kumba"], ["smallRound", "Small round"], ["bigRound", "Big round"], ["banana", "Banana"],
];
const indexing = isPublicIndexingEnabled();
const origin = `https://${business.domain}`;
const output = new URL("../out/", import.meta.url);

function linksIn(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)].map((match) => match[1]);
}

const directories = await readdir(output, { recursive: true });
const frameworkErrorPages = new Set(["404/index.html", "_not-found/index.html"]);
const exportedPaths = directories
  .filter((file) => (file === "index.html" || file.endsWith("/index.html")) && !frameworkErrorPages.has(file))
  .map((file) => `/${file.slice(0, -"index.html".length)}`);
assert.deepEqual(exportedPaths.sort(), ["/", ...expectedPaths].sort(), "Exported route set");
assert.deepEqual(locales.flatMap((locale) => pages.map((page) => pagePath(locale, page))), expectedPaths);

const root = await readFile(new URL("index.html", output), "utf8");
assert.match(root, /<html lang="fr">/, "Root document language");
assert.match(root, /<meta name="robots" content="noindex, nofollow">/, "Root draft noindex");
assert.match(root, /<meta http-equiv="refresh" content="0;url=\/fr\/">/, "Root redirects to French");
assert.deepEqual(linksIn(root), [pagePath("fr", "home")], "Root fallback links to French");
assert.match(root, /<a href="\/fr\/">[^<]+<\/a>/, "Root fallback has visible link text");
assert.doesNotMatch(root, /<script\b/i, "Root works without scripts");

const errorPage = await readFile(new URL("404.html", output), "utf8");
assert.match(errorPage, /<h1>Page introuvable<\/h1>/);
assert.match(errorPage, /<meta name="robots" content="noindex, nofollow">/);
assert.doesNotMatch(errorPage, /http-equiv=["']refresh|<script\b/i);
assert.deepEqual(linksIn(errorPage), ["/fr/", "/fr/contact/", "/en/"]);

const robots = await readFile(new URL("robots.txt", output), "utf8");
assert.match(robots, /^User-Agent: \*\nAllow: \/$/m);
assert.doesNotMatch(robots, /^Disallow:/im);
const sitemapDeclaration = robots.match(/^Sitemap: (.+)$/gm) ?? [];
assert.deepEqual(sitemapDeclaration, indexing ? [`Sitemap: ${origin}/sitemap.xml`] : []);

assert.equal(directories.includes("sitemap.xml"), indexing, "Sitemap exists only for the indexable export");
const sitemap = indexing ? await readFile(new URL("sitemap.xml", output), "utf8") : "";
if (indexing) assert.match(sitemap, /<urlset\b[\s\S]*<\/urlset>/);
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
const sitemapPaths = sitemapEntries.map((entry) => entry.match(/<loc>([^<]+)<\/loc>/)?.[1]);
assert.deepEqual(sitemapPaths.sort(), indexing ? expectedPaths.map((path) => origin + path).sort() : []);

for (const locale of locales) {
  for (const page of pages) {
    const path = pagePath(locale, page);
    const html = await readFile(new URL(`.${path}index.html`, output), "utf8");
    const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
    const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(canonical, [origin + path], `${path} self-canonical`);
    const alternates = Object.entries(alternatePagePaths(page)).map(([lang, href]) => [lang, origin + href]);
    const htmlAlternates = [...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)]
      .map((match) => match.slice(1));
    assert.deepEqual(htmlAlternates.sort(), [...alternates].sort(), `${path} language alternates`);
    const robotsMeta = [...head.matchAll(/<meta name="robots" content="([^"]+)"/gi)].map((match) => match[1]);
    assert.deepEqual(robotsMeta, indexing ? [] : ["noindex, nofollow"], `${path} indexing policy`);
    if (indexing) {
      const entry = sitemapEntries.find((item) => item.includes(`<loc>${origin + path}</loc>`));
      const sitemapAlternates = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
        .map((match) => match.slice(1));
      assert.deepEqual(sitemapAlternates.sort(), [...alternates].sort(), `${path} sitemap alternates`);
    }
    const links = linksIn(html);
    assert.ok(!links.some((link) => /^tel:/i.test(link)), `${path} has no voice-call links`);
    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)].map((match) => match[1]);
    assert.deepEqual(scripts, ["/site-interactions.js"], `${path} standalone behavior only`);
    assert.doesNotMatch(html, /self\.__next_f|<link\b[^>]*\bas="script"[^>]*href="\/_next\/static\//, `${path} has no hydration payload or preload`);

    assert.match(html, new RegExp(`<html\\b[^>]*\\blang="${locale}"`), `${path} HTML language`);

    const switcher = html.match(/<nav\b[^>]*data-language-switcher[^>]*>(.*?)<\/nav>/s);
    assert.ok(switcher, `${path} language switcher`);
    for (const language of locales) {
      const alternate = switcher[1].match(new RegExp(`<a\\b[^>]*hreflang="${language}"[^>]*>`, "i"));
      assert.ok(alternate, `${path} switcher language ${language}`);
      assert.deepEqual(linksIn(alternate[0]), [pagePath(language, page)], `${path} switcher target`);
    }

    const mainNavs = [...html.matchAll(/<nav\b(?![^>]*data-language-switcher)[^>]*>(.*?)<\/nav>/gs)];
    assert.equal(mainNavs.length, 2, `${path} desktop and mobile navigation`);
    for (const nav of mainNavs) {
      assert.deepEqual(linksIn(nav[1]), pages.map((item) => pagePath(locale, item)), `${path} navigation targets`);
    }
    for (const href of links.filter((link) => link.startsWith("/"))) {
      assert.ok(expectedPaths.includes(href), `${path} references unexported page ${href}`);
    }

    if (page === "products") {
      const products = [...html.matchAll(/<li\b[^>]*data-product-id="([^"]+)"[^>]*>[\s\S]*?<h2\b[^>]*>([^<]+)<\/h2>/g)]
        .map((match) => [match[1], match[2]]);
      assert.deepEqual(products, expectedProducts, `${path} catalogue`);
    }

    const enquiryPage = page === "contact" || page === "wholesale";
    for (const [kind, target] of Object.entries(contactLinks)) {
      const prefix = { whatsapp: "https://wa.me/", email: "mailto:" }[kind];
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
      const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
      assert.deepEqual(linksIn(main).filter((link) => link.startsWith(prefix)),
        target && enquiryPage ? [target] : [], `${path} main ${kind} destination`);
      assert.deepEqual(linksIn(footer).filter((link) => link.startsWith(prefix)),
        [target], `${path} footer ${kind} destination`);
    }
  }
}

console.log(`Verified ${indexing ? "public-indexing" : "protected"} export: root, 404, robots, sitemap, ten canonical pages, language alternates, navigation, catalogue and contacts.`);
