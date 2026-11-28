# BD-P011 — Technical SEO implementation report

> Historical BD-P011 record. The later owner-approved English default, current root indexing policy and English `x-default` are documented in the [brand and locale report](BRAND_IDENTITY_AND_LOCALE_REPORT.md).

## Readiness

**GO for an authorized protected deployment and hosting verification. NO-GO for public indexing until the owner authorizes activation and the live routing, hostname and response-header checks pass.** The current production site was not modified. The two build modes were exercised on local static artifacts. The workspace export is the protected build. The feature contains no intentional changes to the ten pages’ business copy, visual layout or contact destinations.

[Validation matrix](SEO_VALIDATION_MATRIX.md) · [Amplify release procedure](SEO_RELEASE_CHECKLIST.md) · [BD-P010 audit](SEO_AUDIT_REPORT.md)

## Findings and disposition

| ID | Root cause | Implementation and modified files | Verification evidence | Remaining manual action | Status |
| --- | --- | --- | --- | --- | --- |
| SEO-01 | The localized Next.js metadata always prohibited indexing while robots advertised all ten sitemap entries | Build-time `BD_PUBLIC_INDEXING` policy in `web/src/config/indexing.ts`, `web/src/views/localized-page.tsx`, `web/src/app/{robots,sitemap}.ts`, `web/scripts/{prepare-static-export,verify-export}.mjs`, and `web/tests/production.spec.ts` | The default build protects all ten pages and publishes no sitemap or declaration. The enabled build omits restrictive meta on all ten, and lists only the ten HTTPS canonical URLs. Root and error remain protected in both builds | Approve activation, set production branch override only, verify hosted headers and alias policy, then submit the sitemap | PASS locally, BLOCKED live |
| SEO-02 | Public HTTPS WWW and apex both served the same content in BD-P010 | Prepared the exact AWS domain-only 301 configuration in `docs/seo/SEO_RELEASE_CHECKLIST.md` | The rule uses Amplify’s documented hostname-only form, appending the path and forwarding the query. Effective hosting rules were not available for inspection | Apply the approved rule above path rules, consolidate any production Amplify alias, and check HTTP and HTTPS chains, locale URLs and query passthrough | BLOCKED live |
| SEO-06 | Missing paths returned 404 with a body byte-identical to the root redirect. This indicates the host supplied the root document as its error response. The actual AWS rule was not inspected | Added standalone `web/scripts/404.html`, installed it at export by `prepare-static-export.mjs`, added local preview handling in `serve-export.py` and `web/package.json`, and verified in `verify-export.mjs` and `production.spec.ts`. Prepared the Amplify catch-all 404 fallback | Local missing root URL, localized URL and image returned 404 with the error body, while the valid root still opened French Home. Browser confirmed navigation to the English homepage from the error document | Remove conflicting rewrites to the root, apply the documented 404 rule and verify the live status and body | PASS locally, BLOCKED live |
| SEO-12 | The HTML metadata and sitemap emitted only fr/en | Shared per-page fallback helper in `web/src/config/routes.ts`, reused by the metadata and sitemap. Extended export and browser checks | All five pairs retain French and English alternates, have French `x-default` on both pages, and use self-referencing canonicals. Enabled sitemap alternates match the HTML | Verify the same annotations in live HTML and the active sitemap | PASS locally, BLOCKED live |
| SEO-11 | BD-P010 observed browser revalidation for fingerprinted files too, no custom HSTS/CSP, and long default edge caching | Added `customHttp.yml` with immutable browser cache on fingerprinted CSS and media only, nosniff and a referrer policy. Documented HSTS/CSP review, revalidation and invalidation checks in both release checklists | YAML parsed successfully. Verified candidate CSS and font filenames are fingerprinted. Config adds no robot header. Existing inline image styles make blanket same-origin CSP insufficient for styles | Review effective Amplify settings and validate MIME types, cache headers and deployment/rollback invalidation after authorization. Trial CSP in report-only and stage HSTS separately | BLOCKED live |
| SEO-14 | Repeated homepage lab traces show reproducible high TBT, dominated by layout and unattributed work. The evidence does not identify a single actionable application cause | Three sequential mobile test runs and trace audit in this report. Frontend rendering and interaction code were left as-is | Median performance 82, TBT 680.5 ms, LCP 1.83 s and CLS 0.000. No forced reflow was reported | Capture comparable post-deployment traces and profile attributable work before changing layout or script behavior | FAIL against the ≥90 lab budget |

The localized HTML bodies in the candidate export matched all ten live captures from BD-P010 byte for byte. The generated stylesheet differed from the captured one only by removal of an unused `.z-5` utility. Root behavior was preserved and the standalone error document has no refresh or script. The public behavior script, design styles and approved assets were not edited.

## French Home mobile Lighthouse

Three sequential Lighthouse 13.6.0 runs against live `https://bonjourdouala.com/fr/`, Headless Chrome 150 on macOS Intel, simulated mobile with default Lighthouse throttling. Each run was a fresh browser navigation in the Lighthouse runner. This is laboratory evidence and the live site still has draft noindex.

| Run | Performance | SEO | LCP (s) | CLS | TBT (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 82 | 69 | 1.83 | 0.0019 | 706 |
| 2 | 85 | 69 | 1.88 | 0.0000 | 484 |
| 3 | 82 | 69 | 1.77 | 0.0000 | 680.5 |
| Median | 82 | 69 | 1.83 | 0.0000 | 680.5 |

Lighthouse recorded approximately 1.11–1.38 s in style/layout, 1.31–2.23 s in its Other category and 34–109 ms in script evaluation across the runs. The analytics-free behavior script was associated with one 58–68 ms long task in two runs. The longest events (574–840 ms per trace) were attributed to the document URL. Lighthouse listed a roughly 6.5 kB transferred render-blocking stylesheet without an estimated delay in that insight and found no forced reflow. Those observations do not establish that changing the tiny interaction script or deferring core styles would improve the result. LCP and CLS met the earlier project targets. Field INP was not measured.

## Verification summary

- PASS — lint, typecheck, production build and export verification. Both indexing modes were built and verified with Node.js 22.23.5. The contrast check also passed.
- PASS — all 52 protected Playwright tests using installed Chrome in the desktop and mobile projects. An initial run inadvertently reused a stale preview server and failed both custom 404 checks. The complete isolated rerun used the new static handler and passed. The index-enabled artifact also passed both project runs of the focused crawl metadata and 404 test.
- PASS — 22 axe scans with zero remaining violations. The ten localized routes passed at mobile and desktop widths. The custom 404 initially failed target-size checks on two links. The focused rescan passed in both viewports after enlarging the targets, and both index-enabled browser projects passed the focused 404 test again.
- PASS — Lighthouse SEO 100 on each of the ten index-enabled URLs served on loopback. Public production indexing, Search Console results and AWS-only checks remain blocked.
- FAIL — French Home draft live Lighthouse median performance 82 against the project’s ≥90 lab target. No performance code change was made.

## Maintenance

Run lint and typecheck, build and verify both modes with the same flag for the build and verifier. Serve each artifact on loopback for browser tests. Use the protected mode as the workspace default. The [validation matrix](SEO_VALIDATION_MATRIX.md) separates local checks from Amplify-dependent acceptance. Product metadata, keyword copy and structured data remain in the [SEO action plan](SEO_ACTION_PLAN.md).
