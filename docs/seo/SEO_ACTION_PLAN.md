# BD-P010 — SEO action plan

The target is top-five organic visibility on relevant local bakery searches. Use the plan to improve eligibility, relevance and enquiry paths, then measure movement against a real baseline. Track Maps/local-pack results separately. [Audit findings and evidence](SEO_AUDIT_REPORT.md) · [Localized page matrix](SEO_PAGE_MATRIX.md)

## BD-P011 implementation status

The protected/public build policy (SEO-01), per-page `x-default` annotations (SEO-12) and custom static error document (SEO-06) are prepared. The Amplify rule order, cache header file and verification steps are recorded in the [SEO release checklist](SEO_RELEASE_CHECKLIST.md). Live host enforcement (SEO-02), live 404 routing (SEO-06), header/cache behavior (SEO-11), and indexing activation (SEO-01) still require authorization and verification. French Home performance (SEO-14) remains under investigation. Copy, profile and additional structured-data work remain deferred. The domain-level WebSite signals are tracked in the [brand and locale report](BRAND_IDENTITY_AND_LOCALE_REPORT.md). The [technical report](TECHNICAL_SEO_REPORT.md) records the evidence.

## Phase 1 — Public indexing and hosting

1. **Obtain explicit indexing and deployment approval (SEO-01).** Have the owner confirm the preferred apex host, production access and public release scope. Keep current draft directives in place until authorized. In implementation, isolate production eligibility from previews. Protect genuinely private previews with access controls.
2. **Consolidate host and error behavior (SEO-02, SEO-06).** Redirect WWW to HTTPS apex permanently with path and query intact. Keep canonical directory routes and the owner-approved English root behavior. Serve helpful 404 content with the correct status; preserve 404 for missing assets. Test no redirect loops, no locale changes on interior URLs, and operational browser refresh.
3. **Verify and submit (SEO-01, SEO-10, SEO-11).** Use Search Console with owner-approved verification. Compare all ten live responses with the expected status, canonical, locale and reciprocal alternates, approved robots policy and sitemap. Verify deploy invalidation, response headers and cache freshness. Submit the sitemap only once the localized canonical pages are approved for indexing. Inspect live Home, Wholesale and one interior route per locale, then verify index coverage and Google-selected canonicals for all ten as data becomes available.

**Phase acceptance** The HTTPS apex is the single public serving host, all ten localized URLs are eligible for public indexing after authorization, previews retain their protection, and missing URLs serve usable HTTP 404 responses. Search Console reports are monitored because eligibility alone does not establish indexing.

## Phase 2 — Local landing pages and verified identity

1. **Home (SEO-03).** Propose `Boulangerie à Douala, Nyalla Pariso | Bonjour Douala` and `Bakery in Douala, Nyalla Pariso | Bonjour Douala` for owner review. Keep the slogan and add a natural sentence introducing the bakery and its location. Preserve all navigation and catalogue links.
2. **Wholesale (SEO-04).** Test proposal `Approvisionnement en pain à Douala | Bonjour Douala` and `Wholesale bread supply in Douala | Bonjour Douala`, subject to owner review of market wording. State the approved enquiry scope, link to the relevant catalogue and use clear B2B WhatsApp/email link labels. Add terms or quantities only after approval.
3. **Local presence (SEO-05, SEO-09).** Ask whether customers visit or collect orders and where staff serve them. Confirm publishable address/pin, profile ownership, service area and genuine hours if applicable. Claim or update an eligible Google Business Profile using the accurate business name, primary category, address or service area, canonical site and real photographs. Do not add keywords to the listed business name or publish a WhatsApp-only number as a voice line. Add one linked Bakery structured-data entity with verified information and validate it in Schema Markup Validator and Google Rich Results Test where applicable. [Google Business Profile rules](https://support.google.com/business/answer/3038177)
4. **Supporting pages (SEO-07, SEO-08, SEO-12, SEO-13).** Propose distinct About and Contact snippets. Add verified descriptions to the six products as available, starting with the name-only entries. Use a contextual Contact link and a verified map link if approved. Make changes in both languages. Preserve each pair’s English `x-default` and both self-canonicals.

**Phase acceptance** The owner approves the bilingual copy and business details. Titles and descriptions are distinct within each locale. Home and Wholesale target distinct customer needs, and all business facts are consistent across site and eligible listings.

## Preliminary keyword-to-page mapping

Apply the [confirmed product scope and local terminology research](LOCAL_BREAD_KEYWORD_RESEARCH.md) before selecting targets. The broader queries below remain discovery candidates and can include buyers seeking products outside the bakery’s range.

| Candidate | Intent | Primary destination | Evidence and next check |
| --- | --- | --- | --- |
| Boulangerie à Douala | Discover a bakery | `/fr/` | Existing city-level relevance in metadata; check French search impressions after indexing. |
| Boulangerie à Nyalla | Find a nearby bakery | `/fr/` | Approved Nyalla Pariso address supports the association; validate query phrasing via Search Console. |
| Boulangerie Nyalla Pariso | Neighborhood lookup or directions | `/fr/`, with `/fr/contact/` as supporting directions page | Contact contains address; confirm pin and visits before promising directions or availability. |
| Fournisseur de pain à Douala | Evaluate a business supplier | `/fr/revendeurs/` | Approved distribution enquiry scope; confirm service area and review query-to-page fit. |
| Vente de pain en gros à Douala | Wholesale purchase enquiry | `/fr/revendeurs/` | Existing bulk supply copy supports enquiry intent. Avoid implying an ordering or guaranteed delivery service. |
| Bakery in Douala | Discover a bakery in English | `/en/` | Exact concept already in meta description, weak generic title. Review English queries separately. |
| Wholesale bread supplier in Douala | Source bread for a business | `/en/wholesale/` | Existing wholesale enquiry process; validate terminology and city relevance. |

Keep Products focused on the catalogue, About on brand trust and Contact on directions and enquiries. Group close query variants on the same landing page. No separate neighborhood pages are justified by this audit.

## Phase 3 — Measure and iterate

- Set a dated baseline after indexing begins. In Search Console group French and English queries by landing page, country and device. Record indexed pages, impressions, clicks, CTR and average position monthly. Position is an aggregate and does not equal a fixed local ranking.
- Use an agreed Douala search location and device for repeatable spot checks. Record organic positions and local-pack results separately, along with date, query, surfaced URL and location. Record absent results explicitly. No query volumes or rankings are currently confirmed.
- If an eligible profile is verified, track profile engagement and website visits separately from Search Console. Only add click measurement with privacy and owner approval. A WhatsApp or email click is an enquiry proxy and does not establish a completed conversation.
- Repeat production mobile Lighthouse (SEO-14) on at least three isolated runs per priority page and compare medians. Retain CrUX or approved real-user data when available. Investigate reproducible blocking time before changing the lightweight frontend. Use Search Console indexing, rich-result validation and Core Web Vitals reports as monitoring inputs rather than ranking promises. [Search Console performance report](https://support.google.com/webmasters/answer/7576553)

**Recommended next phase** Verify the BD-P011 static artifact and host configuration during an authorized protected deployment before activating public indexing. Continue with bilingual local landing pages and verified business identity after owner review.
