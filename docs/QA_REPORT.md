# BD-P007 QA and production readiness

**Date:** 27 November 2026  
**Verdict:** **NO-GO** for public deployment.

## BD-P007-A follow-up

BD-P007-A measured three final mobile Lighthouse runs on each localized route. Median performance scores were 88–100, median LCP 0.91–2.26 s, and max initial transfer 255,019 B. All 48 regression tests passed. Technical readiness is **NO-GO** against the lab gates. Public release is **NO-GO** pending separate approval and live validation. [Performance remediation](PERFORMANCE_REPORT.md)

## BD-P007-B closure

The owner explicitly accepts the two remaining mobile Lighthouse score exceptions for this release. English About scored **88/100** and French Wholesale scored **89/100**. Both checks remain **FAIL** against the unchanged **≥90** target. The measurements and all other targets remain unchanged. The earlier lab verdict below reflects the numerical gates before the owner’s disposition.

**Technical readiness for preview deployment is GO**, subject to no newly discovered blocking defects. **Public release readiness is NO-GO** pending owner approval and live verification. Draft noindex remains active. [Release checklist](RELEASE_CHECKLIST.md)

## BD-P007-C owner acceptance

The owner approved the current English and French website content, product catalogue and representative photography. The public destinations are WhatsApp **+237 674 438 236** and email **contact@bonjourdouala.com**. Voice calls are excluded from this release. DNS management access is confirmed and AWS account access is pending. The two previously accepted Lighthouse exceptions remain recorded as FAIL against the original target.

BD-P007-C lint, typecheck, production build and static export verification passed. The export retained draft noindex on all ten routes and contained no telephone links. The Playwright run passed 47 of 48 checks initially. English Products desktop reported an image-decode error in the parallel run and passed on its isolated rerun.

## Executive summary

The bilingual static export is suitable for owner review. It remains a draft pending AWS access, release authorization and live validation. No hosting changes were made.

[Requirements traceability](TEST_MATRIX.md) · [Defect register](DEFECT_REGISTER.md)

## Test environment and baseline

- Local macOS 12.7.6, Intel x86_64, Node.js 22.23.5, Next.js 16.4.6, Chrome 150.0.7871.125, Playwright 1.65.1, axe-core 4.14.1 and Lighthouse 13.6.0. Production assets were served over loopback by the existing Python static server. This does not represent Amplify’s edge, compression, HTTPS or response headers.
- Git contained three commits with the initial static site at `4e92abb`. BD-P006 refinements were in the worktree. QA preserved those changes.
- Baseline lint, typecheck, webpack production build, static export verification and contrast checks passed.
- Baseline axe reported the language-switcher label mismatch on all ten routes. The favicon returned 404, and robots.txt and Open Graph metadata were absent. Baseline cold-load transfers were 1,060,859 B for French Home and 1,060,557 B for English Home at 390 CSS px.

## Corrections

- Included FR and EN in the corresponding accessible language link names.
- Added localized Open Graph metadata, distinct localized Home and Contact titles, a logo-derived favicon and robots.txt with the canonical sitemap URL. Page-level noindex remains in place until the owner approves release.
- Reused the licensed hero asset to generate a smaller mobile derivative. The existing desktop photo remains selected above the mobile breakpoint.
- Prioritized the first Products image and the lead About and Wholesale photos after the initial Lighthouse and dev diagnostics flagged lazy loading on leading images. Other catalogue images remain lazy-loaded.
- Added production-export regressions without changing the existing route and enquiry tests.

## Results

### Build, routes and accessibility

| Check | Status | Finding |
| --- | --- | --- |
| Lint, typecheck, build, export verification, contrast script | PASS | Baseline and corrected build |
| Playwright regression suite | PASS | 48 checks passed across desktop Chromium and Pixel 7 emulation |
| Axe WCAG 2.2 AA tagged rules | PASS | Ten routes at 390 and 1440 px with reduced motion, zero automated violations |
| Manual screen-reader compatibility | NOT TESTED | No VoiceOver or equivalent manual audit in this run |
| Privacy and runtime | PASS | Zero third-party requests, cookies, failed image decodes in the regression, console errors or Next.js development indicators on valid routes |
| Live hosting, indexability and contact handoffs | BLOCKED | Approval, host access and separate-device testing pending |

The normal-motion exploratory scan caught a contrast violation during one French Wholesale desktop resize. The 20 stable reduced-motion scans were clear. Stable scans, contrast-token checks and keyboard tests provide partial WCAG evidence. They do not establish full WCAG 2.2 AA conformance. The three French viewport contact sheets were visually reviewed for heading spacing, crop and navbar obstruction.

### Performance

Cold Chrome navigation used a fresh context at 390 × 844 CSS px with device scale 1 and no simulated throttling. Transfer bytes include the document and resources whose responses finished by the load event. LCP and CLS were observed through roughly 800 ms after load. These are local lab observations.

| Route | Initial transfer (B) | Observed LCP (ms) | Observed CLS |
| --- | ---: | ---: | ---: |
| `/fr/` | 958,586 | 788 | 0.0026 |
| `/fr/produits/` | 808,030 | 676 | 0.0000 |
| `/fr/a-propos/` | 689,937 | 276 | 0.0000 |
| `/fr/revendeurs/` | 703,199 | 712 | 0.0006 |
| `/fr/contact/` | 572,589 | 608 | 0.0002 |
| `/en/` | 958,222 | 576 | 0.0000 |
| `/en/products/` | 807,810 | 1072 | 0.0000 |
| `/en/about/` | 689,397 | 444 | 0.0005 |
| `/en/wholesale/` | 702,667 | 308 | 0.0000 |
| `/en/contact/` | 572,301 | 272 | 0.0002 |

**PASS** for the 1 MB budget on all ten routes. The uncompressed local JS transfer was 468,467 B per route, and the local Nunito Sans WOFF2 transfer was 31,376 B per route. The mobile hero derivative is approximately 24 KiB versus 127 KiB for the desktop asset. Product and supporting images retain native lazy loading.

Lighthouse 13.6.0 mobile used the default simulated profile, 150 ms RTT, 1,638.4 kbps throughput and 4× CPU slowdown. One final run was recorded per sampled route against the uncompressed local server. The browser suite ran afterward. These scores do not establish production or real-user performance. [Chrome Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

| Route | Performance | Accessibility | Best practices | SEO | LCP (s) | CLS | TBT (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/en/products/` | 47 | 100 | 100 | 69 | 6.13 | 0.000 | 2894 |
| `/fr/revendeurs/` | 60 | 100 | 100 | 69 | 5.43 | 0.000 | 821 |
| `/fr/` | 87 | 100 | 100 | 69 | 3.24 | 0.001 | 277 |

**FAIL** for Lighthouse performance ≥90 and LCP ≤2.5 s. **PASS** for CLS ≤0.1 and the sampled accessibility and best-practices scores ≥95. **FAIL** for SEO ≥95 because the draft intentionally blocks indexing, the sole failed SEO audit. Lighthouse identified JS evaluation and large uncompressed framework chunks. Re-test with compression and isolated conditions before launch.

## Security and hosting

Both the production-only and full-tree npm audits returned zero known advisories at the time of the run. The local source and export contain no intentional API endpoints, forms, third-party scripts or tracking code. Contact links use the centralized HTTPS WhatsApp destination and the mailto address. A pattern scan provides limited evidence for common secret formats and is not a guarantee that the repository history contains no sensitive data.

The build emits directory index files for all ten localized routes, local assets, robots.txt, sitemap.xml and a `404.html` document. These artifacts support static hosting. Select and verify the approved Amplify static deployment workflow before launch, including the artifact directory, `/` → `/fr/` redirect and genuine 404 status for unknown URLs. Amplify’s Git-connected Next.js integration and manual static artifact publishing use different configuration paths. [Amplify Next.js deployment](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-nextjs-app.html) · [Amplify redirect and rewrite examples](https://docs.aws.amazon.com/amplify/latest/userguide/redirect-rewrite-examples.html)

Verify on live HTTPS the intended `X-Content-Type-Options`, `Referrer-Policy`, clickjacking protection, and a CSP compatible with Next.js inline bootstrap scripts. Validate any HSTS policy after confirming domain and HTTPS behavior. Headers can be configured in Amplify. [Amplify custom headers](https://docs.aws.amazon.com/amplify/latest/userguide/setting-custom-headers.html)

## Modified files

- `web/src/components/language-switcher.tsx`, `web/src/components/responsive-image.tsx`, `web/src/components/product-card.tsx`, `web/src/views/home.tsx`, `web/src/views/localized-page.tsx`, `web/src/views/products.tsx`, `web/src/views/about.tsx`, `web/src/views/wholesale.tsx` and `web/src/content/photography.ts`.
- `web/src/app/robots.ts`, `web/public/favicon.ico`, `web/public/images/stock/hero-mobile.webp` and `web/tests/production.spec.ts`.
- This QA report, the test matrix and defect register, plus the image-source record for the new derivative.

## Release gates

1. Record the two owner-accepted lab score exceptions for this release. LCP, CLS and transfer met their unchanged targets in BD-P007-A.
2. Bilingual website content, catalogue and photography are approved. Verify wholesale enquiry routing and both contact handoffs on a supported device.
3. Obtain release authorization and AWS access. DNS management access is confirmed. Disable draft noindex only for the owner-approved release.
4. Verify production redirects, 404 status, HTTPS, headers, crawl behavior and the bilingual product and enquiry journeys. Confirm WhatsApp and email handoffs on a separate supported device.
