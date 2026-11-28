# BD-P010 — Bonjour Douala SEO audit

**Audit date** 28 November 2026, Africa/Douala

**Scope** Live HTTPS apex and sampled WWW URLs, all ten localized pages, public crawl files, local implementation and prior QA. This is a read-only audit.

## Executive summary

**Production availability PASS. Public SEO readiness FAIL.** All ten canonical pages are accessible, but every localized response sends HTML `noindex, nofollow`. This is the existing draft policy and requires explicit public indexing authorization. French and English URL pairs, page language, canonical URLs and HTML/sitemap alternates already agree. The most valuable work after release authorization is to establish one preferred host, strengthen the Home and Wholesale landing pages for local intent, and confirm the bakery’s customer-facing location and Google Business Profile eligibility.

The goal is to earn top-five organic visibility for relevant local queries. Organic position, Maps visibility and local-pack presence are distinct outcomes. None was measured in this audit. No query volumes, competition levels or ranking estimates are inferred. Google’s local results depend on relevance, distance and prominence. [Google Business Profile ranking factors](https://support.google.com/business/answer/7091?hl=en)

## Verification baseline

| Check | Result | Observation |
| --- | --- | --- |
| Canonical page availability and discovery | PASS | All ten routes returned HTTP 200. Static HTML navigation links expose all ten across the two languages. Root returns 200 and uses a zero-delay HTML refresh to `/fr/` with a French fallback link. |
| robots.txt and sitemap.xml availability | PASS | Both returned 200. Robots allows `/` for all agents and declares the HTTPS apex sitemap. The sitemap contains ten unique canonical locations and two language references per location. |
| Public indexing eligibility | FAIL | Ten of ten canonical pages plus root contain `noindex, nofollow`. No `X-Robots-Tag` was observed on the sampled apex HTML, sitemap or robots responses. Sitemap inclusion and crawl permission do not override the HTML directive. [Google robots directives](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) |
| Page language, canonical, reciprocal alternates | PASS | All ten responses have matching `html lang`, one self-canonical and the correct reciprocal `fr` and `en` partner links. Open Graph locales are `fr_CM` and `en_CM`. Production page markup and crawl files contain neither localhost nor an Amplify preview hostname. |
| Titles, descriptions and heading hierarchy present | PASS | All ten have title, description and one H1 in main, with orderly H2/H3 nesting. Same-language Home and About reuse descriptions. See the [page matrix](SEO_PAGE_MATRIX.md). |
| Internal URL and asset targets | PASS | All ten linked document targets and sampled HTML-referenced same-origin assets returned 200. The menu icon has an intentionally empty alternative. Informative photos and logos have localized descriptive or brand alt text. |
| HTTPS and scheme normalization | PASS | TLS verification succeeded for both hosts using curl without insecure flags. HTTP returned 301 to HTTPS on the respective host. Trailing-slash normalization sampled on `/fr/produits` returned 301 to `/fr/produits/`. |
| Preferred host enforcement | FAIL | Apex and WWW serve 200 for root. WWW also returned 200 for `/fr/` and `/en/products/`. Canonicals on the audited apex pages and the sitemap declare the apex host. |
| Missing URL handling | FAIL | Random root and localized URLs and a missing WebP returned final HTTP 404, but all delivered the same 385-byte redirect HTML as `/`, including the refresh to French Home. The direct `/404.html` returns 200 and serves a distinct Next.js error document. Status handling passes, visitor-facing error handling fails. |
| Structured data inventory | PASS | Zero JSON-LD blocks on all ten pages. Applicability and implementation priorities are below. |
| Mobile render and fragment targets at 390 px | PASS | Root reached French Home. All ten routes fit the viewport, self-hosted font loaded, and Chrome observed zero failed asset responses or unresolved fragments in this smoke test. |
| Live mobile Lighthouse SEO ≥95 | FAIL | 69 on each of the four sampled routes. The blocking audit was `is-crawlable`, which detected draft noindex. |
| Live mobile Lighthouse performance ≥90 | FAIL | French Home median 87 from three runs. Other sampled routes scored 92–99 on one run each. Six routes were not tested live in Lighthouse. |
| Live index coverage, queries and Google-selected canonical | BLOCKED | Search Console access and data were unavailable. Public HTTP checks establish eligibility signals only. |
| Business Profile ownership, verification and eligibility | BLOCKED | No owner profile access or verified storefront/service model was supplied. |
| Live field Core Web Vitals including INP | NOT TESTED | No verified CrUX or real-user dataset was available for this audit. TBT is a lab diagnostic. |
| WhatsApp and email handoffs | NOT TESTED | Rendered labels and destinations match approved config. No chat or email was sent, and delivery or handler behavior was not verified. |

## Findings register

Effort is a relative estimate excluding approval, verification by Google and any waiting period.

| ID | Page | Finding | Evidence | Severity | Recommended fix | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| SEO-01 | All canonical pages | Draft indexing blocks public search eligibility | 10/10 live localized HTML responses contain `noindex, nofollow`; sitemap advertises all ten | Critical | After explicit authorization, use an intentional production indexing policy, keep draft protection on previews, inspect deployed HTML and headers, then submit the sitemap | Small |
| SEO-02 | Both hosts | WWW duplicates the preferred apex | Both roots and sampled WWW localized routes return 200; sitemap uses apex | High | Permanently redirect WWW to HTTPS apex, preserving path and query. Test host × scheme combinations | Small |
| SEO-03 | Home FR/EN | Generic titles and weak local context in the main introduction | Titles start with Accueil/Home and H1 is the slogan. The visible introduction omits the neighborhood and the bakery’s relationship to it | High | Preserve the slogan; propose focused titles and add one approved bakery/location sentence in the hero introduction | Small |
| SEO-04 | Wholesale FR/EN | Bulk-supply intent is present but local relevance is weak | Generic localized titles; intro and H1 omit the market and don't explicitly pair bread with Douala. Main content lacks a catalogue link | High | Add approved Douala bread supply wording and a contextual catalogue link; retain the enquiry process and channels | Medium |
| SEO-05 | Contact, footer and off-site | Location is consistent but business listing and visit details are unverified | Page and source show Nyalla Pariso, Douala, approved WhatsApp and email. No verified map pin, public hours, storefront model or GBP access evidence | High | Confirm customer-facing model, profile ownership/eligibility and exact publishable details. Configure a matching profile if eligible | Medium |
| SEO-06 | Missing URLs | Correct HTTP 404 delivers a redirect to Home | Probe missing page and asset responses contain the root refresh; direct `/404.html` differs | Medium | Serve the actual error document with a 404 status; show useful navigation for missing pages and keep missing assets as 404 | Small |
| SEO-07 | Products FR/EN | Catalogue offers little product-specific decision support | Six approved names and four representative photos per locale; no item descriptions; Kumba and Banana are name-only | Medium | Obtain brief approved descriptions and authentic images as available, retaining all six names and clear illustration disclosure | Medium |
| SEO-08 | About and Contact FR/EN | Snippets could differentiate page intent | Home and About share a description within each locale; Contact description omits Nyalla Pariso | Medium | Give About a story/vision snippet and Contact a location-and-enquiry snippet in each language | Small |
| SEO-09 | Home and Contact | No structured identity | Zero JSON-LD across both languages, despite a verified brand and public channels | Medium | Add one linked bakery identity after address validation and, if useful, a WebSite node on the apex root if Google can crawl it for site names | Medium |
| SEO-10 | Site and host | No verified indexing or field-performance baseline | Search Console, CrUX/RUM and GBP performance evidence unavailable during audit | Medium | Obtain access, inspect index coverage after launch and track query/page data and mobile field metrics when available | Medium |
| SEO-11 | Shared assets and HTML | Cache policy and response hardening need review | Sampled HTML and assets had `public, max-age=0, s-maxage=31536000`. Sampled apex responses had no HSTS or CSP; Brotli observed for CSS and JS | Medium | Confirm Amplify deploy invalidation and effective headers; give fingerprinted assets long browser caching and retain freshness for documents and unversioned files; verify a tested header policy | Medium |
| SEO-12 | All language pairs | No explicit language fallback annotation | HTML and sitemap include reciprocal fr/en and omit `x-default`; the root sends users to French | Low | Set `x-default` to each pair’s English canonical consistently in HTML and sitemap following the later owner decision; avoid sending all interior pairs to Home | Small |
| SEO-13 | Shared contextual links and photos | Some labels and filenames are generic | Home story anchors “À propos”/“About”; wholesale CTAs “WhatsApp” and “Email/Courriel”; stock filenames `hero.webp`, `story.webp` | Low | Use purpose-driven contextual link text; favor descriptive filenames for new assets and preserve descriptive alt text. Avoid renaming working assets solely for SEO | Small |
| SEO-14 | French Home | Mobile lab performance is below target and variable | Three live Lighthouse scores 72, 87 and 90, median 87; median TBT 485 ms and LCP 1.83 s | Medium | Repeat under isolated conditions and inspect the trace for reproducible main-thread work before changing code | Medium |

**Counts** Critical 1, High 4, Medium 7, Low 2. Total 14.

## Local SEO and business information

The centralized business config, footer and Contact page agree on **Bonjour Douala**, **Nyalla Pariso, Douala**, WhatsApp **+237 674 438 236** and **contact@bonjourdouala.com**. The Wholesale page uses the same approved channels. Treat WhatsApp as a messaging channel. Voice calls are excluded. Keep stock imagery clearly illustrative and use real bakery photos for an eligible profile only after verification and rights approval.

Owner confirmation is needed for the exact usable address and map pin, whether and when customers can visit or collect orders, any staffed hours or service areas, existing Business Profile and Search Console ownership/access, authentic media and product facts, and permitted wholesale coverage or fulfilment details. Public indexing has a separate approval gate. Pending details are optional enrichment unless required for the intended Google Business Profile type or structured-data feature. [Business Profile eligibility and address guidelines](https://support.google.com/business/answer/3038177)

## Structured data applicability

| Type | Recommendation |
| --- | --- |
| Bakery | Best specific Schema.org type for the verified business. Use a stable entity ID, name, canonical URL and verified properties. Add a public address only at the level of detail approved. Validate address completeness before claiming eligibility for Google’s LocalBusiness feature. [Schema.org Bakery](https://schema.org/Bakery) |
| LocalBusiness | Bakery already inherits from LocalBusiness. Use the more specific type for the same entity and avoid duplicate independent business objects. [Google Local Business](https://developers.google.com/search/docs/appearance/structured-data/local-business) |
| Organization | A Bakery is also an organization. Reuse the same business entity where appropriate, with an approved absolute logo URL. Add `sameAs` only for verified profiles. |
| WebSite | Optional for site-name clarity. Google looks for site-name markup on the domain-level homepage. With the root currently protected and redirecting to French, validate the root strategy before relying on markup on a language subdirectory. [Google site names](https://developers.google.com/search/docs/appearance/site-names) |
| BreadcrumbList | Defer unless real user-facing breadcrumbs are introduced. Existing navigation already exposes the flat hierarchy. [Google breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) |
| Product | Defer. Shared catalogue entries have no dedicated product URLs or verified offer/review detail. The catalogue is informational. Google product rich-result eligibility calls for appropriate product-focused content and supported data. [Google product snippets](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) |

Do not derive coordinates from the neighborhood name or add an unverified telephone, hours, prices, availability, ratings, reviews or specifications.

## Performance and UX evidence

The prior [performance report](../PERFORMANCE_REPORT.md) used three cold local Lighthouse mobile runs per route. Median performance 88–100, LCP 0.91–2.26 s and max initial transfer 255,019 B. The per-route table shows median CLS 0–0.017. English About 88 and French Wholesale 89 remain below the original ≥90 threshold and were explicitly accepted for that release. All 30 archived final Lighthouse files report SEO 69. The earlier [QA report](../QA_REPORT.md) attributes the sampled SEO failure to draft indexing restrictions.

Production HTML contains a linked blocking stylesheet, a deferred standalone behavior script and no hydration scripts on the audited localized pages. CSS uses self-hosted Nunito Sans WOFF2 with `font-display: swap`. The responsive homepage has dedicated mobile/desktop WebP sources (24,794 and 130,516 bytes downloaded in separate requests); lead images are eager and other catalogue images generally lazy. The sampled compressed stylesheet transferred 6,216 body bytes. No framework replacement is indicated.

Live Lighthouse 13.6.0 used Headless Chrome 150 on the audit workstation and default simulated mobile throttling. Four routes were sampled. French Home was repeated in a separate session after its first run showed high TBT, so its median is directional. Other routes below have one run each. These are lab observations, distinct from field data and the earlier local export medians.

| Live route | Runs | Performance | SEO | LCP (s) | CLS | TBT (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/fr/` | 3, median | 87 | 69 | 1.83 | 0.000 | 485 |
| `/fr/produits/` | 1 | 95 | 69 | 1.25 | 0.000 | 257 |
| `/fr/revendeurs/` | 1 | 92 | 69 | 2.43 | 0.000 | 185 |
| `/en/wholesale/` | 1 | 99 | 69 | 1.75 | 0.001 | 94 |

LCP and CLS passed the lab thresholds on these summaries. French Home performance scores were 72, 87 and 90, with TBT ranging from 383 to 1,636 ms. Repeat French Home in an isolated session before attributing the variation to site code. The mobile usability check used Chrome via Playwright at 390 × 844 with touch emulation, visited root and all ten canonical paths, and checked viewport width, link fragments, font state and HTTP failures. This smoke test did not establish touch target coverage on every device.

## Reproduce the audit

Run read-only checks from a network with access to the production domain. Use GET for body and header evidence and keep output outside the repository. Inspect raw HTML because canonical, hreflang, meta robots and navigation are server-exported. The [page matrix](SEO_PAGE_MATRIX.md) lists all ten paths and observed copy.

```sh
audit_dir=$(mktemp -d)
origin=https://bonjourdouala.com
for path in / /robots.txt /sitemap.xml /fr/ /fr/produits/ /fr/a-propos/ /fr/revendeurs/ /fr/contact/ /en/ /en/products/ /en/about/ /en/wholesale/ /en/contact/; do
  file=$(printf '%s' "$path" | tr / _)
  curl -sS -D "$audit_dir/$file.headers" -o "$audit_dir/$file.html" -w "$path %{http_code}\n" "$origin$path"
done
rg -i 'x-robots-tag|cache-control|strict-transport-security|content-security-policy' "$audit_dir"
rg -o '<html[^>]*>|<title>[^<]*|<meta[^>]*name="(description|robots)"[^>]*>|<link[^>]*(canonical|hreflang)[^>]*>' "$audit_dir"/*.html
for url in http://bonjourdouala.com http://www.bonjourdouala.com https://www.bonjourdouala.com; do
  curl -sSL -D - -o /dev/null "$url/fr/"
done
for path in /fr/produits /bd-seo-missing-test /fr/bd-seo-missing-test/ /images/bd-seo-missing-file.webp /404.html; do
  curl -sSL -D - -o "$audit_dir/$(printf '%s' "$path" | tr / _).final" "$origin$path"
done
```

For a browser repeat, use Chrome mobile emulation at 390 × 844, open each canonical URL directly, check `document.documentElement.scrollWidth === innerWidth`, inspect failed requests and resolve same-document fragment IDs. In Lighthouse use mobile simulation, a cold browser context and isolated runs, retaining the JSON and environment metadata. Review CrUX conditions against the good thresholds at the 75th percentile (LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms) when data becomes available. [Web Vitals](https://web.dev/articles/vitals)

Repository references reviewed include [AGENTS.md](../../AGENTS.md), [requirements](../REQUIREMENTS.md), [QA report](../QA_REPORT.md), [performance report](../PERFORMANCE_REPORT.md), [release checklist](../RELEASE_CHECKLIST.md), [route metadata](../../web/src/views/localized-page.tsx), [robots](../../web/src/app/robots.ts), [sitemap](../../web/src/app/sitemap.ts), [business config](../../web/src/config/business.ts) and both locale dictionaries. The live HTTP response is the source of record for deployed behavior. See the [action plan](SEO_ACTION_PLAN.md) for release sequencing.
