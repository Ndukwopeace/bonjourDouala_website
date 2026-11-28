# BD-P011-F v2 — Brand identity and default locale

## Live baseline and diagnosis

The sampled apex root returned HTTP 200 with French document language, an immediate refresh to `/fr/` and `noindex, nofollow`. It had the title Bonjour Douala, but lacked WebSite JSON-LD, Open Graph site name and a favicon link. The live `/favicon.ico` returned HTTP 200 as an ICO with one square 32 × 32 frame. Both live localized homepages already had `og:site_name` set to Bonjour Douala and linked the icon. All ten live localized paths returned 200 without noindex or an `X-Robots-Tag` containing noindex. The live sitemap contained ten URLs and French `x-default` targets. These were read-only observations.

No Porkbun brand marker was found in the inspected production HTML or application sources. The repository’s existing Porkbun mention was a deployment note about DNS. The reported Google label and icon were not independently reproduced in the public search check. A previously indexed registrar placeholder is consistent with this symptom, but there is no site-specific crawl history here to confirm it. The missing root brand signals and small live favicon are confirmed gaps. Google chooses the displayed name and icon automatically, and those results can lag behind the deployed change. [Google site names](https://developers.google.com/search/docs/appearance/site-names) · [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search)

Live root, locale documents, favicon, CSS and font carried `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`. The sampled CSS and font returned `public, max-age=31536000, immutable`. HTML and favicon returned browser revalidation with `max-age=0`. Existing Amplify configuration is retained.

## Implementation and files

- `web/src/config/routes.ts` records English as the owner-approved default and makes each page pair’s English URL its `x-default`. The existing HTML and sitemap writers reuse the helper. Explicit French and English URLs and the same-page language switcher are retained.
- `web/scripts/prepare-static-export.mjs` generates `web/out/index.html` in place of the former `web/public/index.html`. It adds the favicon and site name, serves an immediate static refresh and fallback link to `/en/`, and uses the normal indexing build policy. No locale negotiation or browser-dependent default is introduced.
- `web/src/config/business.ts` declares the domain-level WebSite identity. The root document and its English redirect target use the same JSON-LD, naming Bonjour Douala, alternate name bonjourdouala.com and URL https://bonjourdouala.com/. `web/src/views/localized-page.tsx` uses the existing site name on localized pages and includes JSON-LD on English Home. The English Home canonical stays `/en/`.
- `web/public/favicon.ico` retains the stable URL and original 32 × 32 frame and adds a square 64 × 64 frame using the approved wordmark. `web/scripts/404.html` uses English for the shared fallback and offers a French homepage link.
- `web/scripts/verify-export.mjs` and `web/tests/production.spec.ts` verify the locale behavior, site schema, favicon, headings, robots policy and localized route metadata.
- Updated `AGENTS.md`, `docs/REQUIREMENTS.md`, `web/README.md`, `docs/RELEASE_CHECKLIST.md` and the SEO action plan, audit, page matrix, release checklist, technical report and validation matrix. Historical observations are retained as such.
- The separate uncommitted product-scope and photography work was present before this change and remains in the workspace. Review that work separately when assembling the deployment commit.

## Local validation

- PASS — lint and type checking, including the component preview.
- PASS — production build and export verification on Node.js 22.23.5 in both indexing modes. Root and all ten localized pages are eligible in the enabled artifact. The protected artifact adds noindex on those eleven documents and omits the sitemap. The custom error document retains noindex in both modes.
- PASS — XML parser found ten entries and verified that each x-default equals that entry’s English alternate. The export verifier checked reciprocal alternates, self-canonicals, exact JSON-LD, and the square 64 × 64 ICO frame.
- PASS — 52 Playwright tests on the protected export in desktop and mobile Chrome, including direct visits, refresh and equivalent-page switching for all ten URLs. Six focused browser tests passed on the index-enabled export for root behavior, browser-language independence, keyboard fallback, brand metadata, favicon availability and the crawl files.
- NOT TESTED — deployed candidate headers, Search Console crawl history and Google’s display of the candidate. Hosting configuration files are unchanged.

The workspace export is left protected after testing. The live site and Amplify production branch setting were not changed. A successful live sitemap and indexable live responses establish current production behavior. They do not reveal the console variable value directly.

## Post-deployment verification

- [ ] Confirm the approved commit deployed and production still uses `BD_PUBLIC_INDEXING=true`, with previews protected. Confirm Amplify continues to serve the apex root HTML directly, especially if console-level rewrites are edited. An HTTP redirect at the root would bypass its HTML brand signals. The English landing page also carries the WebSite data.
- [ ] Fetch `/`, `/en/`, `/fr/` and all interior paths. Verify root brand metadata and English fallback, 200 for both locales, self-canonicals and English `x-default` within each pair. Check exact French URLs are preserved.
- [ ] Check robots, all ten sitemap URLs and sitemap alternates. Confirm root and localized pages have no restrictive HTML or HTTP robots directive in production, and that protected releases still carry their restrictions.
- [ ] Fetch the stable `/favicon.ico`, confirm 200, verify its 64 × 64 frame, and confirm both root and English Home reference it. Check effective security headers, HTML freshness and immutable caching of fingerprinted CSS and fonts.
- [ ] Use Schema Markup Validator for the deployed root data and Search Console URL Inspection for the root and English target. Request recrawl after verifying the deployment. Monitor the Google site name and favicon over subsequent crawls. The Google display outcome is outside repository verification.

**Recommendation: GO for deployment after owner approval.** The local release checks passed. Use the checklist above to verify the deployed artifact and track Google’s recrawl separately.
