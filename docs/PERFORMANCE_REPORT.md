# BD-P007-A performance remediation

## Pre-change evidence

The starting production export was copied before source edits. The BD-P007 traces recorded 468,467 transferred JavaScript bytes per route, including two shared chunks of approximately 242 kB and 204 kB. Lighthouse estimated approximately 206 kB unused on the sampled views. The site uses standard links, native details/summary, native image loading and two small React effects for the header and entrance reveals. The hydration cost is disproportionate to those interactions.

| Previous Lighthouse sample | LCP element | Resource load delay (ms) | Load duration (ms) | Element render delay (ms) |
| --- | --- | ---: | ---: | ---: |
| French Home | Mobile hero photo | 45 | 66 | 444 |
| English Products | BIG bread photo | 75 | 92 | 923 |
| French Wholesale | Bread-basket photo | 104 | 58 | 470 |

The phase values above are Lighthouse trace timings, separate from simulated LCP. They are not individual image decode times. The discovery and download times were smaller than the render delays. The Products image sits inside an opacity reveal, and the previous observer could apply that reveal to cards already in view. The shared blocking stylesheet was about 27 kB. Lighthouse did not flag the local swap-enabled font for display timing, so a font or stylesheet rewrite was not supported by this baseline.

The fresh pre-change run found the hero image as LCP on both Home pages, the bakery photo on both About pages, and the bread-basket photo on both Wholesale pages. English Products used the BIG bread image as LCP, while French Products and both Contact pages used their introductory paragraph. The slowest fresh baseline was French Home at 6.60 s, followed by English Wholesale at 4.93 s and English About at 4.45 s. LCP candidates and timing can vary with font, network and render scheduling.

The first remediation iteration still forced pre-paint layout. On French Home, Lighthouse associated 249 ms of forced reflow with the new behavior script and reported a 580 ms long task attributed to that script. The final iteration removes the initial scroll-position read and geometry checks. The scroll handler runs on scroll, and each reveal target uses its first asynchronous Intersection Observer result to determine whether it starts in view.

## Changes

- Next.js still generates each route, metadata, CSS and assets. A post-build step removes only the localized HTML documents’ Next.js hydration scripts, script preloads and inline Flight payload. The build fails on detected React Client Components or Next.js Link in production source, missing behavior scripts, unfinished streamed markup or an unexpected payload format. The existing export verifier also checks the output from this step. This is a project-specific export step, and must be reviewed if client-side routing or React interactivity is added. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- One deferred vanilla script supplies the fixed-header shadow, mobile-menu Escape and focus behavior, and below-the-fold reveal observer. Above-the-fold reveal targets stay visible at first paint. The hero motion, hover feedback and the existing reduced-motion rules remain. Native navigation, menu markup, spacing, image quality and the draft indexing gate are preserved. The generated CSS and delivered image files are byte-identical to the baseline snapshot.
- The existing eager lead images and mobile hero source remain. The measured priority, download and font behavior did not justify substituting lower-quality assets or changing the font. French Home HTML shrank from 45,272 B to 16,908 B. The production behavior script replaced approximately 468 kB per route of framework JavaScript with approximately 1.6 kB before transport headers.

## Lab results

Lighthouse 13.6.0 and Chrome 150.0.7871.125 ran locally on macOS 12.7.6 (Intel) with Node.js 22.23.5. Both exports used the same Python static-server implementation without compression. Lighthouse used the default mobile simulation (150 ms RTT, 1,638.4 kbps and 4× CPU slowdown). The pre-change column is one fresh run per route on the unchanged snapshot. Some baseline runs overlapped local build activity. The final column is the median of three cold Lighthouse runs per route, executed sequentially, separate from browser regression testing. The baseline is directional rather than a three-run median.

Transfer measurements are separate cold-browser observations at 390 × 844 CSS px with no synthetic throttle. The before values are from BD-P007. The after values come from the corrected export. Both include the document and response bytes finishing by load.

| Route | Baseline score | Final score median | Baseline LCP (s) | Final LCP median (s) | Baseline CLS | Final CLS median | Baseline TBT (ms) | Final TBT median (ms) | Transfer before (B) | Transfer after (B) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/fr/` | 60 | 97 | 6.60 | 2.07 | 0.001 | 0.001 | 653 | 134 | 958,586 | 255,019 |
| `/en/` | 69 | 98 | 2.41 | 1.78 | 0.000 | 0.001 | 2330 | 108 | 958,222 | 115,607 |
| `/fr/produits/` | 78 | 96 | 1.03 | 0.95 | 0.000 | 0.000 | 964 | 242 | 808,030 | 176,651 |
| `/en/products/` | 70 | 93 | 3.68 | 2.19 | 0.017 | 0.017 | 804 | 265 | 807,810 | 226,079 |
| `/fr/a-propos/` | 64 | 99 | 3.33 | 2.04 | 0.000 | 0.000 | 2365 | 58 | 689,937 | 201,947 |
| `/en/about/` | 75 | 88 | 4.45 | 1.90 | 0.001 | 0.000 | 378 | 461 | 689,397 | 201,697 |
| `/fr/revendeurs/` | 71 | 89 | 3.99 | 2.26 | 0.001 | 0.001 | 645 | 424 | 703,199 | 216,011 |
| `/en/wholesale/` | 62 | 98 | 4.93 | 2.19 | 0.001 | 0.001 | 826 | 83 | 702,667 | 214,969 |
| `/fr/contact/` | 85 | 100 | 1.16 | 0.91 | 0.000 | 0.000 | 612 | 50 | 572,589 | 85,113 |
| `/en/contact/` | 83 | 99 | 0.95 | 1.00 | 0.000 | 0.000 | 703 | 92 | 572,301 | 84,181 |

Final Lighthouse median accessibility was 100–100 and median best practices was 100–100. These controlled lab results do not represent real-user performance or Amplify’s edge delivery. Draft noindex remains active.

In a separate diagnostic Chrome trace on the original export at 390 px, the aggregate decode events were `/fr/` 153.87 ms across 16 events (largest event 26.83 ms); `/en/products/` 150.56 ms across 15 events (largest event 24.12 ms); `/fr/revendeurs/` 136.49 ms across 8 events (largest event 36.34 ms). The trace captured page-level decode work, with a mixture of image events, and cannot attribute the total to just the LCP image.

Lint, typecheck, webpack production build, static export verification, contrast checks and all 48 Playwright checks passed. Twenty stable axe scans covered both viewports for all ten routes, with zero automated violations. Manual assistive-technology testing is still unverified.

## Modified files

- `web/package.json`, `web/scripts/prepare-static-export.mjs`, `web/scripts/verify-export.mjs` and `web/README.md`.
- `web/src/components/fixed-header.tsx`, `web/src/views/home.tsx`, `web/src/views/localized-page.tsx` and `web/public/site-interactions.js`. Removed the React-only `web/src/components/home-reveals.tsx` in favor of the shared observer in the deferred script.
- `web/tests/production.spec.ts` now verifies the absence of framework script requests in the HTML and the fixed-header scroll shadow after anchor navigation. Test count remains 48.
- This report, the QA report, test matrix and defect register.

## Remaining performance blocker

The two remaining score misses are driven mainly by long main-thread tasks under the mobile simulation. The final slow samples attributed their largest tasks to the document or left them unattributed. Lighthouse did not attribute forced reflow to the behavior script in the final batch. The trace does not isolate a further safe code change that would preserve the approved design. Reproduce those two routes on an isolated runner and against the approved compressed static host before closing the performance gate.

## BD-P007-B owner disposition

The owner accepted the English About score of 88 and French Wholesale score of 89 as release-specific exceptions. Both checks remain FAIL at the ≥90 threshold. The historical lab verdict below is unchanged. Preview readiness is GO subject to no newly discovered blocking defects. Public release remains NO-GO. [Release checklist](RELEASE_CHECKLIST.md)

## Verdicts

**Technical readiness: NO-GO against the stated lab gates.** Remaining exceptions: `/en/about/` (score 88, LCP 1.90 s, CLS 0.000, 201,697 B), `/fr/revendeurs/` (score 89, LCP 2.26 s, CLS 0.001, 216,011 B).

**Public release readiness: NO-GO.** Public deployment authorization, AWS access and live DNS, HTTPS and contact verification remain pending. BD-P007-C confirmed DNS management access and approved the current content, catalogue and photography. Voice calls are excluded. This remediation did not deploy, authorize indexing, or validate the live edge.
