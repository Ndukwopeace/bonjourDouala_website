# BD-P017 — Technical debt register

Full evidence, expected behaviour and acceptance criteria for each item are in the [codebase audit report](CODEBASE_AUDIT_REPORT.md). Priorities are explained in the [improvement roadmap](IMPROVEMENT_ROADMAP.md).

**Type:** D = confirmed defect, R = risk (plausible, not observed failing), I = optional improvement, O = observation.
**Effort:** XS < 1 h · S 1–4 h · M 0.5–2 days · L > 2 days.
**Approval:** Owner approval is needed before implementation. Everything except documentation-only edits to `docs/audit/` requires it under AGENTS.md.

| ID | Item | Category | Severity | Type | Location | Effort | Regression risk | Confidence | Priority | Approval needed for | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AUD-01 | SVG module import breaks build, verifier and test loading | Build | High | D | `web/src/config/business.ts:1` | XS | Low | High | P0 | Source change | Open |
| AUD-02 | `og:image`/`twitter:image` emitted as `[object Object]`; SVG unsuitable for sharing | SEO/social | High | D | `web/src/config/business.ts:29` | XS | Low | High | P0 | Source change | Open |
| AUD-03 | Live site shows retired out-of-scope photos and generic pre-BD-P013 metadata | Content/SEO | High | D (live) | Deployment of `9e17b0a` | S | Low | High | P0 | Commit and deploy | Open, blocked by AUD-01/02 |
| AUD-04 | Live 404 returns empty body; Amplify rewrite not applied | Hosting/UX | Medium | D (live) | Amplify console rewrites | XS | Low–Medium | High | P1 | Production setting | Open |
| AUD-05 | No HSTS, frame protection, Permissions-Policy or CSP | Security | Medium | D (live) | `customHttp.yml:1-17` | XS–S | Low (staged HSTS) | High | P1 | Production config | Open |
| AUD-06 | Logo master differs between code (SVG) and instructions (V4 PNG); PNG under 2× density | Brand/docs | Medium | D (inconsistency) | `AGENTS.md:24`, `docs/REQUIREMENTS.md:7`, `docs/IMAGE_SOURCES.md` | XS | Low | High | P0 (decision) / P1 (docs) | Owner brand decision | Open |
| AUD-07 | Hero sources upscaled (800 px desktop, 610 px mobile) | UI/images | Medium | D (dimensions) | `web/src/content/photography.ts:10-23` | S | Low | Medium–High | P1 | New image derivatives | Open |
| AUD-08 | Production indexing relies on unguarded env var | SEO/DevOps | Medium | R | `web/src/config/indexing.ts:2-4`, `amplify.yml` | XS | Low | Medium | P1 | Pipeline change | Open |
| AUD-09 | Approved work uncommitted and mixed on `main` | Process | Medium | D | Working tree (24 modified, 13 untracked) | S | None | High | P0 | Commit/push | Open |
| AUD-10 | Release and status docs contradict live production | Docs | Medium | D | `docs/RELEASE_CHECKLIST.md:3`, `AGENTS.md:52`, `docs/REQUIREMENTS.md:56,60` | S | None | High | P1 | Owner-controlled docs | Open |
| AUD-11 | Metadata/logo assertions compare output with its own config | Testing | Medium | D (weakness) | `web/tests/production.spec.ts:68-76,192`; `web/scripts/verify-export.mjs:49-50` | XS | None | High | P1 | Test change | Open |
| AUD-12 | No CI for lint, typecheck or Playwright | DevOps | Low | I | `amplify.yml:13-17`; no `.github/workflows` | XS / S | Low | High | P1 (Amplify lint+typecheck) / P2 (Actions) | Pipeline change | Open |
| AUD-13 | Retired stock photos still publicly served (about 520 kB) | Content hygiene | Low | D | `web/public/images/stock/` | XS | Low | High | P2 | File move | Open, after AUD-03 |
| AUD-14 | Unused `showDestinations` prop; second width system; hard-coded gradient colours | Code quality | Low | O | `contact-actions.tsx:5`; `home.tsx:8-10,35`; `site-header.tsx:11`; `site-footer.tsx:12` | XS | Very low | High | P2 (prop) / P3 (layout) | Source change | Open |
| AUD-15 | Only `WebSite` structured data; `Organization` logo absent | SEO | Low | I | `web/src/config/business.ts:33-40` | XS | Low | Medium | P2 | New public data | Deferred |
| AUD-16 | 200 × 200 sharing image gives small previews | SEO/social | Low | I | `web/public/images/bonjour-douala-logo.png` | S | Low | High | P2 | Artwork | Deferred |
| AUD-17 | axe accessibility scans not part of the suite | Accessibility/testing | Low | I | `web/tests/` | S | None | High | P2 | Dev dependency | Open |
| AUD-18 | Post-build HTML stripping tied to Next.js internals | Architecture | Info | O | `web/scripts/prepare-static-export.mjs:9-36` | n/a | n/a | High | P3 (retain) | n/a | Accepted |

## Previously recorded items still open

These come from earlier reports and remain valid. They are listed so the register is complete.

| Source ID | Item | Status at this audit |
| --- | --- | --- |
| QA-05 | WhatsApp and email handoffs on a separate physical device | Still unverified. Live links are correctly formed (`https://wa.me/237674438236`, `mailto:contact@bonjourdouala.com`). |
| QA-07 | Custom bilingual 404 | The document exists and is tested locally. It is not served live (AUD-04). |
| QA-08 / BD-P007-B | Lighthouse 88 (EN About) and 89 (FR Wholesale) vs ≥ 90 | Owner-accepted exception. It was not re-scored (Lighthouse unavailable). Unthrottled lab LCP ≤ 1.1 s and transfer ≤ 290 kB on all routes. |
| SEO-14 | French Home lab TBT | Not re-measured. No actionable application cause identified previously. |
| Test matrix | Manual screen-reader test | NOT TESTED. |
| BD-P012-R | Keyword demand, customer wording, catalogue-to-local-name mapping, Google Business Profile eligibility | Research is open by design. No targets are verified. |
| Delivery plan | Household delivery activation, coverage and terms | Pending owner decision. There is correctly no public claim. |
