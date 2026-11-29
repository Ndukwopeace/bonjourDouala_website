import assert from "node:assert/strict";
import { copyFile, glob, readFile, rm, writeFile } from "node:fs/promises";
import { brandLogo, business, faviconPath, siteUrl, websiteJsonLd } from "../src/config/business.ts";
import { isPublicIndexingEnabled } from "../src/config/indexing.ts";
import { defaultLocale, locales, pagePath, pages } from "../src/config/routes.ts";

// These documents are deliberately served with native browser navigation and a
// standalone behavior script. Fail the build if pages acquire React clients.
for await (const file of glob("src/**/*.{ts,tsx,js,jsx}")) {
  const source = await readFile(file, "utf8");
  assert.doesNotMatch(source, /^\s*["']use client["'];?|["']next\/link["']/m, `Static export cannot drop the runtime for ${file}`);
}

const frameworkScript = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const scriptPreload = /<link\b(?=[^>]*\bas=["']script["'])(?=[^>]*\bhref=["']\/_next\/static\/)[^>]*>/gi;

for (const locale of locales) {
  for (const page of pages) {
    const route = pagePath(locale, page);
    const path = `out${route}index.html`;
    const html = await readFile(path, "utf8");
    assert.match(html, /<script\b[^>]*\bsrc="\/site-interactions\.js"/, `${route} needs its behavior script`);
    assert.doesNotMatch(html, /<template\b[^>]*\bid=["'](?:B:|P:)|<!--\$\?-->/, `${route} contains unfinished streamed markup`);
    let removed = 0;
    const staticHtml = html.replace(frameworkScript, (tag, attributes, body) => {
      if (/\bsrc=["']\/_next\/static\//.test(attributes) ||
          (!attributes.trim() && /^(?:\(self\.__next_f=self\.__next_f\|\|\[\]\)|self\.__next_f)\.push\(/.test(body.trim()))) {
        removed += 1;
        return "";
      }
      return tag;
    }).replace(scriptPreload, "");
    assert.ok(removed > 0 && !staticHtml.includes("self.__next_f"), `${route} has an unexpected Next.js runtime format`);
    await writeFile(path, staticHtml);
  }
}

// Serve domain-level brand signals even though the root hands visitors to a locale.
const home = pagePath(defaultLocale, "home");
const sharingImage = new URL(brandLogo.sharing.url, siteUrl);
const protectedMeta = isPublicIndexingEnabled() ? "" : '<meta name="robots" content="noindex, nofollow">';
await writeFile("out/index.html", `<!doctype html>
<html lang="${defaultLocale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${protectedMeta}
  <meta http-equiv="refresh" content="0;url=${home}">
  <title>${business.name}</title>
  <link rel="icon" href="${faviconPath}">
  <meta property="og:site_name" content="${business.name}">
  <meta property="og:url" content="${siteUrl}">
  <meta property="og:title" content="${business.name}">
  <meta property="og:image" content="${sharingImage}">
  <meta property="og:image:alt" content="${brandLogo.sharing.alt}">
  <meta property="og:image:width" content="${brandLogo.sharing.width}">
  <meta property="og:image:height" content="${brandLogo.sharing.height}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${business.name}">
  <meta name="twitter:image" content="${sharingImage}">
  <meta name="twitter:image:alt" content="${brandLogo.sharing.alt}">
  <script type="application/ld+json">${websiteJsonLd}</script>
</head>
<body>
  <main>
    <a href="${home}">Continue to ${business.name}</a>
  </main>
</body>
</html>
`);

await copyFile(new URL("./404.html", import.meta.url), "out/404.html");
// Protected artifacts publish no sitemap. An empty URL set is not useful to crawlers.
if (!isPublicIndexingEnabled()) await rm("out/sitemap.xml");
