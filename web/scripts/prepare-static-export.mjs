import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { glob } from "node:fs/promises";
import { locales, pagePath, pages } from "../src/config/routes.ts";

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
