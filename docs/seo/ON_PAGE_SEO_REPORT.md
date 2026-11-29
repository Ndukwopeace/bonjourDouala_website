# BD-P013 v1.0 — On-page SEO optimization

## Executive summary

The local candidate distinguishes household bread discovery from wholesale supply enquiries across all ten English and French pages. It leads with confirmed soft white bread manufacturing in Nyalla Pariso, Douala, and uses the local terms Kumba, Agege bread and gâteau in bread context. The six approved catalogue labels, slogan, business story, contact destinations, route architecture and visual system are preserved. The intended household delivery operation remains a private proposal.

## Baseline and evidence

The baseline was the protected export captured before edits for this task. It already contained the earlier uncommitted white-loaf images and neutral Big round card. The before-and-after matrix records the actual title and description strings, heading landmarks, links and image use. The historical audit records the original generic titles and duplicate Home/About descriptions. [Metadata matrix](METADATA_MATRIX.md) · [Historical audit](SEO_AUDIT_REPORT.md)

Read-only production checks confirmed the earlier BD-P011-F deployment behavior. The root refresh points to `/en/`, root and English Home expose Bonjour Douala WebSite data and the stable favicon includes 32 px and 64 px frames. The sitemap is available. This verifies the site’s brand markup and default language, with Google’s displayed label and icon outside this check. [Brand identity and locale report](BRAND_IDENTITY_AND_LOCALE_REPORT.md)

A qualitative web-result review and existing local terminology research informed the ten route mappings. Kumba usage is documented in Cameroonian sources, while gâteau and pain blanc have product-intent ambiguity without qualification. Agege and pain moelleux remain provisional. Local monthly demand and conversion potential are unverified. [Keyword map](KEYWORD_PAGE_MAPPING.md)

## Changes

- Each route has a unique title and description, repeated consistently in Open Graph and an explicit Twitter summary card. The approved logo is the sharing image. Page titles are decoupled from the existing navigation labels.
- Home retains the slogan H1, with the bread offer, manufacturing location and reseller audience in its introduction. Products and Wholesale headings make each page’s purpose clearer. About retains its original story and values. Contact emphasizes bread availability and the existing approved channels.
- Home uses descriptive links to the catalogue, wholesale enquiry and history. Products links to Wholesale, About links to the catalogue, and Wholesale links to both the catalogue and Contact. Wholesale action labels distinguish the WhatsApp and email channels. General enquiry copy tells visitors what to ask without implying online ordering or delivery.
- The pending image corrections are preserved. The hero uses desktop and mobile white-loaf sources, Wholesale uses the licensed sliced loaf photo, and the Big round card uses neutral art. The ten candidate documents contain no references to the retired imagery. The files and source records are retained for provenance. [Image source register](../IMAGE_SOURCES.md)
- The private delivery plan covers proposed bilingual content and an enquiry journey after activation. There is no delivery route or operational delivery claim in the website export. [Delivery plan](HOME_DELIVERY_CONTENT_PLAN.md)

The [change register](CONTENT_CHANGE_REGISTER.md) records the baseline and rationale by page pair.

## Modified files

- Page copy and metadata — `web/src/content/en.ts`, `web/src/content/fr.ts`, `web/src/content/types.ts`, `web/src/views/localized-page.tsx`.
- Contextual links and calls to action — `web/src/views/home.tsx`, `web/src/views/products.tsx`, `web/src/views/about.tsx`, `web/src/views/wholesale.tsx`, `web/src/components/contact-band.tsx`, `web/src/components/contact-actions.tsx`.
- Browser assertions — `web/tests/production.spec.ts`, `web/tests/site.spec.ts`.
- New documents — this report, `KEYWORD_PAGE_MAPPING.md`, `METADATA_MATRIX.md`, `CONTENT_CHANGE_REGISTER.md` and `HOME_DELIVERY_CONTENT_PLAN.md`.
- Earlier working-tree edits preserved — `web/src/content/photography.ts`, `docs/IMAGE_SOURCES.md`, `docs/REQUIREMENTS.md`, `docs/seo/SEO_ACTION_PLAN.md` and `docs/seo/LOCAL_BREAD_KEYWORD_RESEARCH.md`.

## Verification

- PASS — lint, type checking, production builds and export verification in protected and index-enabled modes on Node.js 22.23.5. The local export was restored to protected mode.
- PASS — all 52 Playwright regression tests in desktop and mobile Chrome, including root behavior, direct locale paths, equivalent language switching, responsive widths, route metadata, contextual links and contact destinations.
- PASS — all ten localized documents have one H1 and unique title/description pairs. Open Graph and Twitter match the respective page metadata. The exported links point to valid routes and the old out-of-scope photo URLs are absent.
- PASS — 20 automated axe scans with zero violations at 390 and 1440 px. These scans cover automated accessibility checks. They do not replace manual screen-reader testing.
- PASS — all ten candidate pages stayed below 1 MB initial transfer in the paired 390 px test. The largest route increase was 138,450 B. Max initial transfer moved from 347,643 to 348,203 B. Median LCP across the ten routes moved from 316 to 356 ms, and max candidate CLS was 0.0056. The shared CSS and behavior script matched the baseline byte for byte. This was one cold, unthrottled localhost Chrome sample per route and mode using the same server. The timing comparison is directional and establishes neither a new Lighthouse baseline nor production field performance.

| Route | Initial transfer (bytes) | LCP (ms) | Candidate CLS |
| --- | ---: | ---: | ---: |
| `/en/` | 209,670 → 348,120 | 1112 → 352 | 0.0015 |
| `/en/products/` | 226,134 → 177,018 | 844 → 324 | 0.0002 |
| `/en/about/` | 202,572 → 202,104 | 288 → 372 | 0.0005 |
| `/en/wholesale/` | 112,512 → 113,136 | 312 → 324 | 0.0000 |
| `/en/contact/` | 85,058 → 84,640 | 448 → 288 | 0.0002 |
| `/fr/` | 347,643 → 348,203 | 320 → 448 | 0.0056 |
| `/fr/produits/` | 176,734 → 177,193 | 276 → 304 | 0.0003 |
| `/fr/a-propos/` | 202,822 → 202,415 | 312 → 456 | 0.0010 |
| `/fr/revendeurs/` | 112,766 → 113,386 | 376 → 360 | 0.0014 |
| `/fr/contact/` | 84,414 → 84,853 | 268 → 368 | 0.0002 |

The English Home first pair showed a 138,450 B increase at the load event. Three additional cold pairs loaded the same ten resource URLs on both versions by the 800 ms post-font observation point. Their totals were consistently 356,656 B baseline and 357,156 B candidate, a 500 B difference in document transfer. The load-event boundary moved relative to the existing lazy image and menu requests. Median bytes through that boundary in the follow-up were 347,620 → 348,120 B. The initial outlier does not reproduce as a larger resource set.

## Approval and release

Review the bilingual copy, search snippets and illustrative images before approving deployment. Confirm catalogue-to-local-name mapping before adding SKU-level definitions or descriptions. Approve household service activation, coverage and terms separately before publishing any delivery offer. Validate local keyword demand before designating final query targets. Google’s snippets and rankings remain outside deployment control.

**Recommendation: GO for deployment after owner review and approval.** The on-page candidate passed the local checks. Keep the separate home delivery proposal unpublished until service activation is confirmed.
