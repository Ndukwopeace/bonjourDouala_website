# BD-P017 — Codebase audit report

**Audit date:** 29 November 2026
**Scope:** Repository at commit `9e17b0a` (main), the uncommitted working tree, and the live site at `https://bonjourdouala.com`.
**Method:** Source review, local builds, export verification, Playwright suite, browser screenshots and read-only HTTP checks against production. No application source, configuration, hosting or DNS was changed.

**Decision: IMPROVEMENTS RECOMMENDED.** The architecture is sound and production is healthy. The current working tree has one release-blocking defect with a verified one-file fix. Small hosting and process changes would close the rest.

Related documents: [Architecture assessment](ARCHITECTURE_ASSESSMENT.md) · [Technical debt register](TECHNICAL_DEBT_REGISTER.md) · [Improvement roadmap](IMPROVEMENT_ROADMAP.md) · [Project handover](PROJECT_HANDOVER.md)

## 1. Executive summary

The site is a small, well-structured Next.js static export. It has centralised configuration, typed bilingual content, and almost no client JavaScript (one 1.6 kB deferred script). It also has a thorough export verifier and 52 meaningful Playwright checks. Production is live, indexed, served over HTTPS with Brotli compression and correct caching. It matches commit `9e17b0a` byte for byte.

The material problems are in the **uncommitted working tree** and the **hosting configuration**, not in the committed code:

1. **The working tree cannot build.** `business.ts` imports an SVG module. The post-build scripts and the Playwright tests import `business.ts` under plain Node.js, which cannot load `.svg`. The build fails, and the test suite collects zero tests.
2. **The same change breaks social sharing metadata.** It emits `og:image` and `twitter:image` as `https://bonjourdouala.com/[object%20Object]`.
3. **Production is behind the approved work.** Live pages still show the retired crusty-loaf, braided-loaf and baguette photographs that the confirmed product scope excludes. They also use the pre-BD-P013 generic titles. The corrected content exists only in the uncommitted working tree.
4. **Hosting gaps are confirmed live.** Missing pages return HTTP 404 with an empty body. HSTS, clickjacking protection, Permissions-Policy and CSP are absent.

## 2. Project status

| Phase | Evidence | Status |
| --- | --- | --- |
| BD-P006/P007 (site build, QA, performance, owner content approval) | Committed in `efed05b` and later; reports in `docs/` | Complete and deployed |
| BD-P010 (SEO audit) | `docs/seo/SEO_AUDIT_REPORT.md` | Complete (documentation) |
| BD-P011 (technical SEO, indexing flag, sitemap, 404 document) | Commits `baf4ca3`–`3142ff2` | Deployed. The Amplify 404 rewrite rule was **not** applied (empty live 404 body). |
| BD-P011-F (English default, root brand signals, favicon) | Commit `9e17b0a`; live root redirects to `/en/` with WebSite JSON-LD | Complete and deployed |
| BD-P012-R (keyword, competitor and customer research) | Six untracked files in `docs/seo/` | Documentation complete, **uncommitted**. Demand remains unverified by design. |
| BD-P013 (on-page SEO copy, metadata, internal links, image corrections) | Modified `web/src/content/*`, `web/src/views/*`, tests; reports untracked | Implemented and locally verified by its author. **Uncommitted, not deployed.** Now blocked by AUD-01. |
| Logo update (V4 PNG, then SVG) | Modified PNGs, favicon, docs; untracked `web/src/assets/images/Logo/BONJOURDOUALA-LOGO-V1.svg` (added 28 Nov 15:38, after the last export at 13:16) | **Incomplete.** It introduced AUD-01 and AUD-02. The docs name the V4 PNG while the code uses the SVG. |

## 3. Validation results

| Check | Target | Result |
| --- | --- | --- |
| `npm run lint` | Working tree | PASS (no findings) |
| `npm run typecheck` | Working tree | PASS |
| `npm run verify:contrast` | Working tree | PASS (13 pairs; lowest 5.88:1 white on red) |
| `npm run build` | Working tree | **FAIL**: `ERR_UNKNOWN_FILE_EXTENSION ".svg"` in `prepare-static-export.mjs` after `next build` succeeded |
| `npx playwright test --list` | Working tree | **FAIL**: same error, 0 tests collected |
| `npm run build` + `verify:export` | Committed `HEAD`, protected and public modes, scratch copy | PASS in both modes |
| Live vs `HEAD` | `/en/`, `/fr/revendeurs/` | Byte-identical to the `HEAD` public build |
| `npm run build` + `verify:export` | Working tree with the logo reference pointed at the existing PNGs (scratch copy only) | PASS |
| Playwright 52 tests | Same scratch candidate, installed Google Chrome | **52/52 PASS** (1.6 min) |
| `npm audit` (production and full) | Lockfile | 0 vulnerabilities |
| Horizontal overflow | Candidate, 10 routes × 320/390/768/1024/1440 px | None |
| Initial transfer, 390 px cold load | Candidate (loopback, uncompressed) | 107–249 kB. PASS (< 1 MB) |
| Initial transfer, 390 px cold load | Live production | 50–286 kB. PASS |
| Observed LCP / CLS, 390 px, unthrottled | Candidate: 160–628 ms / 0. Live: 440–1,052 ms / 0 | Directional only. This is not a Lighthouse score. |

**Limitations.** Lighthouse is not installed and was not installed. No new performance scores are claimed, and the accepted 88/89 exceptions in `docs/PERFORMANCE_REPORT.md` remain the latest scored evidence. Playwright's bundled Chromium is absent. Tests ran against the system Google Chrome through a scratch-only config. No axe scan was run because axe is not a project dependency. No manual screen-reader test was done. WhatsApp and email handoffs were not exercised on a device. Amplify console settings (environment variables, rewrites) were not inspectable, so they are inferred from live responses. The pre-audit `web/out/` was backed up and restored byte-identical after the failed working-tree build.

## 4. Findings

Severity: Critical / High / Medium / Low / Informational. Type: **Confirmed defect**, **Risk** (plausible, not observed failing), **Improvement** (optional) or **Observation**. Effort: XS < 1 h, S 1–4 h, M 0.5–2 days, L > 2 days.

### AUD-01 — Working-tree build and test suite fail on SVG module import

- **Category:** Build / reliability. **Severity:** High. **Type:** Confirmed defect.
- **Affected:** `web/src/config/business.ts:1`. It is consumed by `web/scripts/prepare-static-export.mjs:3`, `web/scripts/verify-export.mjs:3`, `web/tests/production.spec.ts:2` and `web/tests/site.spec.ts:2`.
- **Evidence:** `npm run build` exits 1 with `TypeError [ERR_UNKNOWN_FILE_EXTENSION]: Unknown file extension ".svg"`. `npx playwright test --list` reports `Total: 0 tests in 0 files`. Replacing only the import with string paths in a scratch copy restores build, verification and 52/52 tests.
- **Current behaviour:** `business.ts` is shared between the webpack-bundled app and plain-Node build scripts. A bundler-only asset import breaks every Node consumer. Amplify's `npm --prefix web run build` would fail, so nothing can be released, including BD-P013.
- **Expected behaviour:** `business.ts` remains importable by Node.js. Build, verifier and tests run.
- **Proposed improvement:** Remove the module import. Reference the logo by public URL string (for example, copy the SVG to `web/public/images/bonjour-douala-logo.svg` and set `primary.src` to that path). Record in the project instructions that `src/config/*` and `src/content/*` must not import non-JS assets.
- **Business impact:** It blocks all releases.
- **Effort:** XS. **Regression risk:** Low, because the existing tests cover header/footer logo attributes. **Confidence:** High.
- **Acceptance criteria:** `npm run build` and `npm run verify:export` pass in both indexing modes. `npx playwright test` collects and passes 52 tests. Header and footer `<img>` resolve with HTTP 200.

### AUD-02 — Open Graph and Twitter image URL is `[object Object]`

- **Category:** SEO / social. **Severity:** High. **Type:** Confirmed defect (working tree).
- **Affected:** `web/src/config/business.ts:29`, where `url` is a template literal wrapping the imported `logoImage` module. It is used at `web/src/views/localized-page.tsx:45`, `:58` and `:60` and at `web/scripts/prepare-static-export.mjs:40`.
- **Evidence:** The Next.js output from the failed build contains `<meta property="og:image" content="https://bonjourdouala.com/[object%20Object]"/>` and the same for `twitter:image`. A webpack image import yields a `StaticImageData` object, not a string.
- **Current behaviour:** Shared links would show no preview image. Even with a correct URL, most social platforms do not render SVG `og:image`.
- **Expected behaviour:** The sharing image is an absolute URL to a raster (PNG/JPEG) that returns 200.
- **Proposed improvement:** Keep `sharing.url` as the existing `/images/bonjour-douala-logo.png` (200 × 200, already in the asset register), independent of the header logo format.
- **Business impact:** Poor link previews on WhatsApp, Facebook and X, which are the main channels for this audience.
- **Effort:** XS (fixed together with AUD-01). **Regression risk:** Low. **Confidence:** High.
- **Acceptance criteria:** All ten pages and the root emit `og:image` and `twitter:image` matching `^https://bonjourdouala\.com/images/.+\.png$`. The URL returns 200 with `content-type: image/png`.

### AUD-03 — Production serves out-of-scope imagery and pre-BD-P013 metadata

- **Category:** Content accuracy / SEO. **Severity:** High. **Type:** Confirmed (live).
- **Affected:** Live deployment of `9e17b0a`. The fix is in the uncommitted `web/src/content/photography.ts`, `en.ts`, `fr.ts` and views.
- **Evidence:** Live `/en/` loads `/images/stock/hero.webp` and `/images/stock/big-round.webp`. Live `/en/wholesale/` loads `/images/stock/wholesale.webp`. `docs/IMAGE_SOURCES.md` (working tree) retires these as crusty, braided and "depicts baguettes". Live titles are `Home | Bonjour Douala` and `Products | Bonjour Douala`. `docs/REQUIREMENTS.md:9` excludes French-style crusty bread and baguettes from public imagery.
- **Current behaviour:** The public site visually suggests products the bakery does not make, and its search snippets are generic.
- **Expected behaviour:** The live site reflects the confirmed soft-white-bread scope and BD-P013 metadata.
- **Proposed improvement:** After AUD-01/02, obtain owner approval, commit BD-P013 with the logo fix and deploy through the existing Amplify pipeline.
- **Business impact:** It misrepresents the product range to retailers and households and weakens search relevance.
- **Effort:** S (release activity). **Regression risk:** Low, because the candidate passed 52/52 tests and export verification. **Confidence:** High.
- **Acceptance criteria:** No live page references `hero.webp`, `big-round.webp`, `wholesale.webp` or `bakery-assortment.webp`. Live titles match `copy.seo` in both locales.

### AUD-04 — Live 404 responses have an empty body

- **Category:** Hosting / UX. **Severity:** Medium. **Type:** Confirmed (live).
- **Affected:** Amplify rewrite rules (console). The rule is documented but unapplied in `docs/seo/SEO_RELEASE_CHECKLIST.md:36-53`.
- **Evidence:** `GET https://bonjourdouala.com/does-not-exist/` returns `HTTP/2 404`, `content-length: 0`. `web/out/404.html` exists and passes local tests.
- **Current behaviour:** Visitors on a mistyped or outdated link see a blank page with no route back.
- **Expected behaviour:** HTTP 404 with the bilingual `404.html` body and links home.
- **Proposed improvement:** Apply the documented Amplify rule `{"source": "/<*>", "status": "404", "target": "/404.html"}` as the last rule. Do not use a 200 SPA fallback. This is a production setting and needs owner approval.
- **Business impact:** Lost visitors from broken or old links (moderate for a 10-page site).
- **Effort:** XS. **Regression risk:** Low–Medium. A misordered rule could shadow real routes, so verify all ten routes, root and assets afterwards. **Confidence:** High.
- **Acceptance criteria:** Missing root, localized and image URLs return 404 with `<h1>Page not found</h1>`. All ten routes, `/`, `robots.txt`, `sitemap.xml` and assets still return 200.

### AUD-05 — Security response headers incomplete

- **Category:** Security. **Severity:** Medium. **Type:** Confirmed (live).
- **Affected:** `customHttp.yml:1-17`.
- **Evidence:** Live responses carry only `X-Content-Type-Options: nosniff` and `Referrer-Policy`. There is no `Strict-Transport-Security`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` or `Content-Security-Policy`. HTTP→HTTPS (301) and www→apex (301) work. `docs/RELEASE_CHECKLIST.md` proposed these headers and deferred HSTS until HTTPS was stable, which it now is.
- **Current behaviour:** The site can be framed (clickjacking surface is small because there are no forms or credentials). The first HTTP visit is not protected by HSTS.
- **Expected behaviour:** The baseline headers proposed in the release checklist are present.
- **Proposed improvement:** Add to the `**` pattern: `Strict-Transport-Security: max-age=300` first, raised to `31536000` after verification. Do not use `includeSubDomains`/`preload` without owner approval, because they affect other subdomains such as email-related records. Also add `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` and a minimal enforced `Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'none'`. That CSP restricts no scripts or styles, so it cannot break inline image styles or the JSON-LD. A stricter script/style CSP is optional (P2).
- **Business impact:** Low direct risk (static, no data entry). It improves trust and audit posture.
- **Effort:** XS–S. **Regression risk:** Low with the minimal CSP. HSTS is hard to roll back at long max-age, hence the staged rollout. **Confidence:** High.
- **Acceptance criteria:** `curl -I` on `/`, `/en/`, a CSS file and `/404.html` shows the four headers. All pages render without console CSP violations.

### AUD-06 — Logo source of truth is inconsistent across code and instructions

- **Category:** Brand / documentation. **Severity:** Medium. **Type:** Confirmed inconsistency, needs an owner decision.
- **Affected:** `AGENTS.md:24`, `docs/REQUIREMENTS.md:7` and `docs/IMAGE_SOURCES.md` name `BONJOURDOUALA-LOGO-V4.png` as definitive. `web/src/config/business.ts:1` uses `BONJOURDOUALA-LOGO-V1.svg`. The audit brief states the owner supplied an official SVG.
- **Evidence:** The SVG (114,248 B) contains 18 vector paths, two embedded 410 × 205 PNGs and a 22,898-character C2PA manifest identifying Canva AI as the creating tool. The current PNG is 149 × 124 and is displayed at 87 × 56 CSS px, which is below 2× density and visibly soft on high-DPI phones.
- **Current behaviour:** Agents following `AGENTS.md` would revert to the PNG. Agents following the brief would use the SVG.
- **Expected behaviour:** One owner-confirmed master, with documented derivatives.
- **Proposed improvement:** Ask the owner to confirm the SVG as master. If confirmed, use the SVG for header and footer (sharper at all densities), keep the PNG for Open Graph, and keep the favicon as is. Update `AGENTS.md:24`, `REQUIREMENTS.md:7` and `IMAGE_SOURCES.md` accordingly. Optionally (with owner approval) strip the C2PA metadata, which is about 20% of the file and unused by browsers, without altering the artwork.
- **Business impact:** Brand consistency and crisp rendering of the primary brand asset.
- **Effort:** XS (docs) + XS (code, with AUD-01). **Regression risk:** Low. **Confidence:** High for the inconsistency. Owner intent is unconfirmed.
- **Acceptance criteria:** The instructions, asset register and code reference the same master. The header logo renders sharply at DPR 3.

### AUD-07 — Desktop and mobile hero images are upscaled in the candidate

- **Category:** UI / image quality. **Severity:** Medium. **Type:** Confirmed (dimensions). The visual softness is a judgement.
- **Affected:** `web/src/content/photography.ts:10-23`, used at `web/src/views/home.tsx:31`.
- **Evidence:** The candidate desktop hero uses `big-bread.webp` (800 × 450) in a full-bleed hero up to about 1,440 CSS px wide. The mobile hero uses `small-sliced-bread.webp` (610 × 450) at about 390 CSS px on DPR 3 screens. The retired `hero.webp` was 1,280 px wide.
- **Current behaviour:** The hero image renders at 1.8–3.6× upscaling on common screens.
- **Expected behaviour:** The hero source is at least about 1,600 px wide (desktop) and about 1,000 px (mobile).
- **Proposed improvement:** Re-export the **same** licensed Unsplash photographs at larger widths (the Unsplash licence permits this) as separate hero derivatives. Keep WebP. Target ≤ 180 kB desktop and ≤ 90 kB mobile. Record the derivatives in `IMAGE_SOURCES.md`. No new image selection is needed.
- **Business impact:** First impression on the homepage, given the "warm product photography" brand requirement.
- **Effort:** S. **Regression risk:** Low (the transfer budget has large headroom: max 249 kB vs 1 MB). **Confidence:** Medium–High.
- **Acceptance criteria:** Hero intrinsic width ≥ 1,600 px desktop and ≥ 1,000 px mobile. The 390 px home transfer stays < 400 kB. LCP is unchanged within noise.

### AUD-08 — Production indexing depends on an unguarded console variable

- **Category:** SEO / DevOps. **Severity:** Medium. **Type:** Risk (not observed failing).
- **Affected:** `web/src/config/indexing.ts:2-4` and `amplify.yml:11-17`.
- **Evidence:** `isPublicIndexingEnabled()` reads `BD_PUBLIC_INDEXING` at build time. `verify-export.mjs` checks that the output matches the variable, not that production is indexable. Production is currently indexable (no robots meta, sitemap present).
- **Current behaviour:** If the Amplify branch override is removed or mistyped, the next production build silently ships `noindex, nofollow` on every page and drops the sitemap. All checks pass.
- **Expected behaviour:** A production-branch build fails unless indexing is enabled, and preview branches cannot publish indexable builds.
- **Proposed improvement:** Add one guard line to `amplify.yml` build phase. For example: `if [ "$AWS_BRANCH" = "main" ] && [ "$BD_PUBLIC_INDEXING" != "true" ]; then echo "Production must be indexable"; exit 1; fi`. Confirm the production branch name first.
- **Business impact:** Prevents an accidental de-indexing of the whole site, which can take weeks to recover.
- **Effort:** XS. **Regression risk:** Low. **Confidence:** Medium (the production branch name is not verified from the console).
- **Acceptance criteria:** A main-branch build without the variable fails with a clear message. The current production build passes.

### AUD-09 — Uncommitted, mixed-scope work on `main`

- **Category:** Process / release hygiene. **Severity:** Medium. **Type:** Confirmed.
- **Affected:** 24 modified and 13 untracked paths on `main`.
- **Evidence:** `git status`. The change set mixes BD-P013 copy, the logo swap, research docs and the `AGENTS.md`/`REQUIREMENTS.md` edits. The BD-P011-F report already notes unrelated uncommitted work was carried along.
- **Current behaviour:** Approved work exists only on one workstation. Review and rollback granularity are poor, and pushing `main` triggers a production build.
- **Expected behaviour:** Reviewed commits on a branch, promoted to `main` with owner approval.
- **Proposed improvement:** After the AUD-01/02 fix and owner approval, commit on a feature branch in logical units. Suggested units: (1) logo and asset register, (2) BD-P013 copy, metadata and tests, (3) BD-P012-R research docs, (4) audit docs. Merge to `main` to deploy.
- **Business impact:** Reduces the risk of losing approved work and makes rollbacks precise.
- **Effort:** S. **Regression risk:** None (no code change). **Confidence:** High.
- **Acceptance criteria:** A clean `git status` on `main` after merge, and each commit builds.

### AUD-10 — Release and status documents contradict production

- **Category:** Documentation. **Severity:** Medium. **Type:** Confirmed.
- **Affected:** `docs/RELEASE_CHECKLIST.md:3` ("Public release readiness: NO-GO", unchecked deployment items), `AGENTS.md:52` and `docs/REQUIREMENTS.md:56,60` ("AWS account access is pending"), and `docs/QA_REPORT.md` (`/` → `/fr/`, draft noindex).
- **Evidence:** The live site is deployed on Amplify, indexed, and redirects `/` to `/en/`.
- **Current behaviour:** A new maintainer or agent reading the instructions would believe the site is unreleased and AWS is inaccessible.
- **Expected behaviour:** Instructions state the current deployment state. Historical reports are labelled as historical.
- **Proposed improvement:** Add a short "Current status" section (as in `PROJECT_HANDOVER.md`) to `docs/REQUIREMENTS.md`, update `AGENTS.md:52`, and add a one-line "historical" banner to superseded reports. This needs owner approval because `AGENTS.md` and `REQUIREMENTS.md` are owner-controlled.
- **Effort:** S. **Regression risk:** None. **Confidence:** High.
- **Acceptance criteria:** No owner-facing instruction claims the site is unreleased or that AWS access is pending.

### AUD-11 — Metadata assertions are partly tautological

- **Category:** Testing. **Severity:** Medium. **Type:** Confirmed weakness.
- **Affected:** `web/tests/production.spec.ts:68-76`, `:192` and `web/scripts/verify-export.mjs:49-50`.
- **Evidence:** These checks compare the output with `brandLogo.*` from the same config that produced it. A malformed config value (as in AUD-02) is asserted against itself. AUD-02 escaped detection only because the suite could not load at all.
- **Current behaviour:** These checks verify plumbing, not correctness of the value.
- **Expected behaviour:** At least one independent oracle for sharing and logo assets.
- **Proposed improvement:** Assert `og:image` matches `^https://bonjourdouala\.com/images/[\w-]+\.(png|jpe?g)$`. Fetch it locally and assert `content-type` is `image/png` or `image/jpeg`. Assert the header logo `src` is a string path starting with `/`. Do not weaken existing assertions.
- **Effort:** XS. **Regression risk:** None. **Confidence:** High.
- **Acceptance criteria:** Re-introducing `${logoImage}` makes the verifier fail with a clear message.

### AUD-12 — No continuous integration for lint, typecheck or browser tests

- **Category:** DevOps / testing. **Severity:** Low. **Type:** Improvement.
- **Affected:** `amplify.yml:13-17`. No `.github/workflows/`.
- **Evidence:** Amplify runs `build`, `verify:export` and an `index.html` check only. Lint, typecheck, contrast and the 52 Playwright tests run only when someone runs them locally.
- **Proposed improvement:** (a) Add `npm --prefix web run lint` and `npm --prefix web run typecheck` to the Amplify build phase (cheap and blocks bad deploys). (b) Optionally add a GitHub Actions workflow on pull requests that runs the full suite with `npx playwright install --with-deps chromium`. Both need owner approval as pipeline changes.
- **Effort:** XS (a), S (b). **Regression risk:** Low. Build time increases by about 30–60 s. **Confidence:** High.
- **Acceptance criteria:** A lint or type error fails the Amplify build. Pull requests show a Playwright status.

### AUD-13 — Retired photographs are still published

- **Category:** Content / hygiene. **Severity:** Low. **Type:** Confirmed.
- **Affected:** `web/public/images/stock/{hero,hero-mobile,kumba,big-round,bakery-assortment,wholesale}.webp` (about 520 kB).
- **Evidence:** No source references them after BD-P013, but `public/` is copied verbatim into the export, so they stay publicly reachable (and possibly indexed in image search).
- **Proposed improvement:** After BD-P013 ships, move them to a non-published archive folder (for example `docs/assets/retired-stock/`) and keep the `IMAGE_SOURCES.md` rows for provenance. Optionally add a verifier check that every file under `out/images/` is referenced by some page.
- **Effort:** XS. **Regression risk:** Low (the verifier and tests catch missing references). **Confidence:** High.
- **Acceptance criteria:** Retired URLs return 404 after deploy, and all page images still load.

### AUD-14 — Minor dead code and styling inconsistencies

- **Category:** Code quality. **Severity:** Low. **Type:** Confirmed, optional.
- **Affected:**
  - `web/src/components/contact-actions.tsx:5,10,14`: the `showDestinations` prop is never set.
  - `web/src/views/home.tsx:8-10` and `web/src/components/site-header.tsx:11`, `site-footer.tsx:12`: a second width system (`max-w-[90rem] px-5 nav:px-[5%]`) beside `Container` (`max-w-site px-gutter`).
  - `web/src/views/home.tsx:35`: hard-coded gradient colours (`#fff9ed`, `#102338`) outside the theme tokens.
- **Proposed improvement:** Remove `showDestinations` when next touching the file. Leave the dual width system as is (see P3). It is a deliberate design (wide hero and header, narrower reading column) and changing it risks visual regressions for no user benefit.
- **Effort:** XS. **Regression risk:** Very low. **Confidence:** High.

### AUD-15 — Structured data limited to `WebSite`

- **Category:** SEO. **Severity:** Low. **Type:** Improvement.
- **Affected:** `web/src/config/business.ts:33-40`, `web/src/views/localized-page.tsx:74-76`.
- **Evidence:** Only `WebSite` JSON-LD on `/` and `/en/`. `docs/seo/BD-P013_ALIGNMENT_REPORT.md` defers a `Bakery`/`LocalBusiness` entity pending verification of business details and eligibility.
- **Proposed improvement:** Keep the deferral for `LocalBusiness`. A minimal `Organization` (name, url, logo PNG) is low risk and supports Google's logo selection. It still needs owner approval as a new public claim surface.
- **Effort:** XS. **Regression risk:** Low. **Confidence:** Medium.

### AUD-16 — Social sharing image is small

- **Category:** SEO / social. **Severity:** Low. **Type:** Improvement.
- **Evidence:** The `og:image` is 200 × 200 with a `summary` card. Platforms show a small thumbnail. A 1200 × 630 branded card would give a large preview.
- **Proposed improvement:** Only with owner-approved artwork (logo plus approved photo). No action otherwise.
- **Effort:** S. **Regression risk:** Low. **Confidence:** High.

### AUD-17 — Accessibility checks are not automated in the repository

- **Category:** Accessibility / testing. **Severity:** Low. **Type:** Improvement.
- **Evidence:** QA reports cite 20–22 axe scans with zero violations, but axe is not a dependency and not in the test suite. The suite does cover keyboard menu, skip link, focus return, alt text, one H1, target size ≥ 44 px and contrast tokens.
- **Proposed improvement:** Add `@axe-core/playwright` (dev dependency, needs approval) and one scan per route at 390 and 1440 px with reduced motion. Manual screen-reader testing remains a separate owner-scheduled task.
- **Effort:** S. **Regression risk:** None. **Confidence:** High.

### AUD-18 — Post-build HTML rewriting depends on Next.js internals

- **Category:** Architecture. **Severity:** Informational. **Type:** Observation, retain.
- **Affected:** `web/scripts/prepare-static-export.mjs:9-36`.
- **Evidence:** The script removes `/_next/static` scripts, script preloads and `self.__next_f` Flight payloads with regexes. It fails the build on unexpected formats, client directives, `next/link` and streaming markers. This cut per-route JS from about 468 kB to 1.6 kB and raised Lighthouse from 60–85 to 88–100.
- **Assessment:** The approach is unusual but well-guarded, documented (`docs/RELEASE_CHECKLIST.md`, `web/README.md`) and it fails loudly. Risk concentrates on Next.js/React upgrades, and the documented upgrade procedure covers it. **Retain.**

### Positive observations (Informational)

- **Security:** There are no secrets, `.env*` files, third-party scripts, cookies or forms. `npm audit` reports 0. The only `dangerouslySetInnerHTML` (`localized-page.tsx:75`) serialises a static object with `<` escaped (`business.ts:40`). External links are same-tab `wa.me` and `mailto:`, with no `target="_blank"` tabnabbing surface. Dependencies are pinned and installed with `npm ci`. Node is pinned (`web/.nvmrc`) and enforced (`engines`).
- **SEO:** Self-canonicals, reciprocal `fr`/`en`/`x-default` alternates in HTML and sitemap, unique localized titles and descriptions, one H1 per page, an English default, and 301s for `http→https`, `www→apex` and missing trailing slash. Copy keeps the distinction between soft white bread, qualified gâteau, Kumba and Agege. There are no delivery, baguette or pastry claims (grep of `web/src/content`). Titles separate Products (catalogue) and Wholesale (supplier) intent, so no cannibalisation is evident.
- **Performance:** Near-zero JavaScript, local WOFF2 font with `swap`, fingerprinted CSS/media served `immutable`, HTML revalidated, Brotli on, eager loading and `fetchPriority="high"` only on lead images, and no layout shift observed.
- **Accessibility:** Skip link, focus-visible outlines, native `<details>` menu with Escape and focus return, language links with `lang`/`hreflang` and visible-text-first accessible names, and contrast verified by script.
- **Maintainability:** A single typed `Copy` contract forces both locales to stay complete at compile time. WhatsApp and email are generated from one config (NFR-006). The export verifier uses hard-coded expected routes and products as an independent oracle.
