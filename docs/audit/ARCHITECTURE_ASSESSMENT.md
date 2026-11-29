# BD-P017 — Architecture assessment

**Verdict:** The architecture fits the business, a ten-page bilingual brochure site with direct WhatsApp and email enquiries. It is simple, the stack is preserved, and it is proportionate to the requirements. **No structural change is recommended.** The one architectural rule that needs to be written down is that shared configuration must stay importable by plain Node.js (see [AUD-01](CODEBASE_AUDIT_REPORT.md#aud-01--working-tree-build-and-test-suite-fail-on-svg-module-import)).

## 1. System overview

```
Repository root
├── AGENTS.md, amplify.yml, customHttp.yml   ← instructions, Amplify monorepo build + headers
├── docs/                                    ← requirements, QA, performance, SEO, asset register, audit
└── web/                                     ← Next.js 16 app (appRoot for Amplify)
    ├── src/app/                             ← App Router: [locale]/layout, [locale]/page, [locale]/[slug]/page, robots, sitemap
    ├── src/views/                           ← one view per page type + LocalizedPage shell and pageMetadata()
    ├── src/components/                      ← header, footer, nav, language switcher, cards, UI primitives
    ├── src/config/                          ← business.ts (contacts, logo, JSON-LD), routes.ts (locales, slugs), indexing.ts
    ├── src/content/                         ← en.ts, fr.ts (typed Copy), products.ts, photography.ts
    ├── public/                              ← images, favicon, menu icon, site-interactions.js (only client JS)
    ├── scripts/                             ← prepare-static-export, verify-export, verify-contrast, serve-export.py, 404.html
    ├── tests/                               ← Playwright: production.spec.ts, site.spec.ts (52 tests)
    └── preview/                             ← separate dev-only component preview app (not deployed)
```

**Build pipeline:** `next build --webpack` produces a static export in `out/`. `prepare-static-export.mjs` then strips the hydration runtime from the ten localized documents, writes the root `index.html` (refresh to `/en/` with brand metadata) and installs `404.html`. `verify-export.mjs` asserts routes, canonicals, alternates, robots, sitemap, navigation, catalogue and contact links. Amplify publishes `web/out`, and CloudFront serves it with Brotli.

## 2. Assessment by area

| Area | Assessment | Rating |
| --- | --- | --- |
| Project structure | Clear separation between routing (`app/`), presentation (`views/`, `components/`), data (`content/`, `config/`) and build tooling (`scripts/`). It is easy to navigate at about 1,400 lines. | Strong |
| Separation of concerns | Views receive `locale` and `copy` and contain no hard-coded user-facing strings except proper nouns. `pageMetadata()` centralises SEO. The business data has one owner (`business.ts`). | Strong |
| Component architecture | Small, focused server components. `ui.tsx` holds the design primitives (`ButtonLink`, `TextLink`, `Container`, `SectionHeading`). There is no unnecessary abstraction. `ContactActions` has one unused prop (AUD-14). | Good |
| Content management | Typed `Copy` contract (`content/types.ts`) means a missing translation is a compile error. Products are a single ordered map. Photography is mapped per product with localized alt text. A CMS is not justified (AGENTS.md requires a demonstrated need). | Strong |
| Localization | Path-prefixed locales (`/en/`, `/fr/`) with translated slugs (`produits`, `a-propos`, `revendeurs`). `pagePath()` and `alternatePagePaths()` are the single source for links, canonicals, hreflang and sitemap. The English default and `x-default` are implemented in `routes.ts`. There is no browser-language negotiation, which is good for caching and crawlers. | Strong |
| Configuration | Central `business.ts` satisfies NFR-006 (one WhatsApp setting drives every link). The indexing policy is a single build-time flag. **Weak point:** `business.ts` is consumed by both webpack and plain Node, which is how AUD-01 happened. | Good, with one rule to document |
| Static export strategy | `output: "export"`, `trailingSlash: true` and `images.unoptimized` are the correct choices for Amplify static hosting. Directory-index URLs match the canonicals. | Strong |
| Post-build rewriting | See §3. | Acceptable, retain |
| Client behaviour | One 1.6 kB vanilla script (`public/site-interactions.js`) for header shadow, menu close and Escape, and scroll reveals. It degrades gracefully: the content is visible without JS, and reduced motion is respected. | Strong |
| Dependency management | Three runtime dependencies (next, react, react-dom) and nine dev dependencies. Exact pins for key packages, a lockfile, `npm ci`, a Node version file and an `engines` range. `npm audit`: 0. | Strong |
| Scalability vs needs | It supports adding pages (one slug entry, one view, one `Copy` block), products (one map entry) and a locale (one array entry, one content file). That is ample for the stated roadmap. | Appropriate |
| Unnecessary complexity | The `preview/` app is a second Next.js app for component review. It adds a second `tsconfig` to typecheck and goes stale (its `.next` cache contains obsolete copy). It is useful during design reviews. It is low cost to keep, but could be retired if no longer used. | Minor |

## 3. Custom static-export post-processing

`web/scripts/prepare-static-export.mjs` deliberately turns the Next.js export into plain HTML with no React runtime.

**What it does:** It removes `<script src="/_next/static/…">`, inline `self.__next_f.push(…)` Flight payloads and `<link as="script">` preloads from the ten localized pages.

**Safeguards:**

- It refuses to build if any source file contains `"use client"` or imports `next/link`.
- It asserts each page still includes `site-interactions.js`.
- It asserts there is no unfinished streaming markup (`<template id="B:…">`, `<!--$?-->`).
- It asserts at least one runtime script was removed and none remain.
- `verify-export.mjs` independently re-checks that the only script is `/site-interactions.js`.

**Reliability:** High for the current version. Every assumption is asserted, so a format change fails the build rather than shipping a broken page.

**Maintainability:** Moderate. The regexes encode Next.js 16 internals. The release checklist documents an upgrade procedure: clean build, HTML diff, verifier and full Playwright run.

**Future compatibility:** This is the main long-term risk. A Next.js major upgrade may change the payload format. The guards would catch it and someone would have to update the patterns. If Next.js adds a supported "no runtime" export mode, migrate to it.

**Benefit:** It is measured and large. Per-route JS fell from about 468 kB to 1.6 kB, and the mobile Lighthouse median rose from 60–85 to 88–100 (`docs/PERFORMANCE_REPORT.md`).

**Recommendation:** **Retain.** Replacing it (for example, with Astro or a hand-written generator) would be a stack change. It needs owner approval and is not justified by any observed failure.

## 4. Architectural rule to adopt

> Modules under `web/src/config/` and `web/src/content/` are imported by Node.js build scripts (`scripts/*.mjs`) and Playwright tests as well as by Next.js. They must contain only plain TypeScript and JSON-compatible values. They must not import images, SVGs, CSS or other bundler-only assets. Reference public assets by URL string (for example, `"/images/…"`).

This rule would have prevented AUD-01 and AUD-02. It costs nothing and belongs in the project instructions (see the proposed `CLAUDE.md` in the [handover](PROJECT_HANDOVER.md)).

## 5. Hosting architecture

The Amplify Hosting static app uses `appRoot: web`. It is built from the repository root by `amplify.yml`, which runs nvm to install the Node version in `.nvmrc`, then `npm ci`, `build`, `verify:export` and an `index.html` existence check. CloudFront serves the result with Brotli, `max-age=0, s-maxage=31536000` for HTML and unversioned assets, and `immutable` for fingerprinted CSS and media. Porkbun DNS points the apex and `www` at Amplify. `www` → apex and HTTP → HTTPS are 301s.

This is the right hosting model for the site, at negligible cost and with no servers. **Preserve it.** The gaps are configuration items, not architecture: the 404 rewrite (AUD-04), security headers (AUD-05) and the indexing guard (AUD-08).

## 6. Changes considered and not recommended

| Option | Why not |
| --- | --- |
| Replace post-build stripping with React hydration | It would reintroduce about 468 kB JS per route and regress Lighthouse, with no interactive feature needing it. |
| Adopt `next-intl` or another i18n library | The current 27-line `routes.ts` plus typed content files covers all needs, and a library would add dependency and upgrade surface. |
| Introduce a CMS or database | It is excluded by AGENTS.md without a demonstrated need. Content changes are rare and reviewed in Git. |
| Use Next.js image optimisation or a loader | It is not available on static export without an external service. Images are already hand-optimised WebP. |
| Merge the two layout width systems | The wide hero/header and narrow reading column are intentional. A refactor carries visual regression risk with no user benefit. |
| Upgrade to TypeScript 7 or `@types/node` 26 now | They are major versions with no security driver. Defer to a planned maintenance window. |
