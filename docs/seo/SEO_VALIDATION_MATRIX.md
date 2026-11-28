# BD-P011 — SEO validation matrix

`PASS` denotes an executed check with the expected result. `BLOCKED` denotes a check requiring authorization or access. `NOT TESTED` denotes a measurement unavailable or outside the execution scope. `FAIL` denotes a measured result below its target.

## Local artifact checks

| ID | Check | Protected | Index-enabled | Evidence |
| --- | --- | --- | --- | --- |
| VAL-01 | Lint and typecheck | PASS | PASS | Shared source checked with project commands on the pinned Node version. |
| VAL-02 | Production static build and export verifier | PASS | PASS | Next.js webpack build and full export verifier exercised with the matching flag for each artifact. |
| VAL-03 | Crawl policy on all ten localized pages | PASS | PASS | Default sends `noindex, nofollow`, public omits restrictive metadata. Robots permits crawling in both modes and advertises only the enabled sitemap. |
| VAL-04 | Sitemap and canonical tags | PASS | PASS | Protected has no sitemap. Index-enabled XML parses and lists the ten unique apex canonical URLs. All ten HTML pages self-canonicalize in both modes. |
| VAL-05 | Reciprocal HTML hreflang and matching sitemap | PASS | PASS | Five fr/en pairs, each with x-default to its own English path. When enabled the XML map matches all entries. |
| VAL-06 | Root and missing URL behavior | PASS | PASS | Root document preserved. Custom 404 checked in both exports and browser-tested for missing paths, assets and navigation. |
| VAL-07 | All routes, internal links, language switching and contact destinations | PASS | PASS | Export verifier covers the routes and destinations in both modes. Full interactive browser coverage applies to protected mode. |
| VAL-08 | Responsive rendering and keyboard navigation | PASS | NOT TESTED | Full Playwright regression exercises both browser projects and the existing responsive widths. Candidate body HTML matches the previous deployment. |
| VAL-09 | Automated accessibility | PASS | NOT TESTED | Contrast validation passed. Twenty localized scans and two focused 404 scans showed zero remaining axe violations. |
| VAL-10 | Lighthouse SEO ≥95 | NOT TESTED | PASS | All ten index-enabled loopback URLs scored 100 in one mobile Lighthouse SEO run each. Live release acceptance remains separate. |
| VAL-11 | Prepared header config | PASS | PASS | YAML parsed, immutable rules limited to fingerprinted CSS/media and no X-Robots-Tag declared. HTTP effects are Amplify-dependent. |

## Live and operational checks

| ID | Check | Result | Evidence or next action |
| --- | --- | --- | --- |
| VAL-12 | WWW HTTPS permanent redirect and path/query preservation | BLOCKED | Apply and verify console rule with approval. Check HTTP upgrade chain and apex loop avoidance. |
| VAL-13 | Custom 404 and root behavior on the new release | BLOCKED | Apply rule, verify response status and compare body with deployed `404.html`; check missing assets. |
| VAL-14 | Indexing activation and live robots, sitemap and canonical/hreflang | BLOCKED | Owner approval and authorized production deployment required. Verify production/preview separation and absence of restrictive response header. |
| VAL-15 | Effective headers, repeat visit cache and invalidation | BLOCKED | Check deployment and rollback edge convergence, MIME types and resource requests. Do not infer behavior from local server. |
| VAL-16 | French Home mobile Lighthouse performance ≥90 | FAIL | Live draft median 82 over three sequential runs. LCP median 1.83 s and CLS 0.000 meet lab thresholds. |
| VAL-17 | Lighthouse SEO ≥95 on live indexable pages | BLOCKED | Live draft French Home scored 69 with draft noindex. Re-test after authorization and release. |
| VAL-18 | Search Console coverage, live handoff to WhatsApp/email, real-user INP | NOT TESTED | No property data, contact delivery testing or field dataset in this phase. |

From `web/` run `npm run lint`, `npm run typecheck`, `npm run build`, `npm run verify:export`, `npm run verify:contrast` and `npm run test:e2e` for the default protected artifact. For an authorized private local check of the candidate, set `BD_PUBLIC_INDEXING=true` for build and verification, and for the Playwright invocation so tests expect the same mode. Use [the release checklist](SEO_RELEASE_CHECKLIST.md) for host-level checks.
