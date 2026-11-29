# BD-P017 — Improvement roadmap

Every item needs owner approval before implementation. Effort: XS < 1 h · S 1–4 h · M 0.5–2 days. Details and acceptance criteria are in the [audit report](CODEBASE_AUDIT_REPORT.md).

## P0 — Fix immediately

These unblock the already-approved BD-P013 release and correct what the public currently sees. **Total effort: about half a day.**

| Order | Item | Why the benefit justifies the effort |
| --- | --- | --- |
| 1 | **Owner decision on the logo master** (AUD-06). Confirm the SVG as master, or the V4 PNG. | It is a one-question decision that determines the code fix. The SVG renders sharply on high-DPI phones, and the current PNG does not. |
| 2 | **Fix the logo references** (AUD-01, AUD-02). Remove the module import in `business.ts`. Serve the header and footer logo by URL string (SVG from `public/` if confirmed). Keep `sharing.url` on the existing 200 × 200 PNG. | It is a one-file XS change that restores build, verifier and all 52 tests (verified in a scratch copy). Without it, nothing can deploy. |
| 3 | **Commit on a branch in logical units, review, merge to `main`** (AUD-09). | Approved work currently exists only on one machine. A merge to `main` is also the deployment trigger. |
| 4 | **Deploy and verify BD-P013** (AUD-03). | It removes the baguette, crusty and braided imagery that contradicts the confirmed product scope, and ships the reviewed titles, descriptions and internal links. It reuses the existing pipeline. |

**P0 exit criteria:** The live site serves the BD-P013 copy and imagery. `og:image` is a 200 PNG URL. All ten routes return 200, and `/` redirects to `/en/`. The sitemap lists ten URLs. Header and footer logos load.

## P1 — Next release

These are small hosting, pipeline and test changes with clear risk reduction. **Total effort: about 1 day.**

| Item | Effort | Why |
| --- | --- | --- |
| Apply the Amplify 404 rewrite (AUD-04) | XS | It is already specified in `docs/seo/SEO_RELEASE_CHECKLIST.md`. Visitors on bad links currently see a blank page. |
| Add baseline security headers with staged HSTS (AUD-05) | XS–S | They were proposed in the release checklist and deferred until HTTPS was stable, which it now is. The minimal CSP chosen cannot break the page. |
| Add a production indexing guard to `amplify.yml` (AUD-08) | XS | It is one line, and it prevents a silent site-wide `noindex`, which is the single most damaging SEO failure for this site. |
| Add `lint` and `typecheck` to the Amplify build (AUD-12a) | XS | It costs about 30–60 s per build and stops type and lint errors reaching production. |
| Add independent assertions for sharing image and logo paths (AUD-11) | XS | They would have caught AUD-02 directly. Existing tests are not weakened. |
| Re-export hero derivatives at ≥ 1,600 / ≥ 1,000 px from the same licensed photos (AUD-07) | S | The homepage hero is the first impression. The transfer budget has more than 600 kB headroom. |
| Align `AGENTS.md`, `REQUIREMENTS.md` and the release checklist with the live state and the logo decision (AUD-06, AUD-10) | S | It prevents future agents from acting on stale "unreleased / AWS pending" or wrong-logo instructions. |
| Verify WhatsApp and email handoffs on a physical device, in both locales (QA-05) | XS | This is a launch definition-of-done item that is still open. |
| Submit the sitemap and inspect `/en/` and `/fr/` in Search Console (BD-P011-F checklist) | XS | It confirms indexing and canonical selection after the BD-P013 deploy. |

## P2 — Future improvements

These are useful but not urgent. Schedule them alongside content work.

| Item | Effort | Trigger or justification |
| --- | --- | --- |
| GitHub Actions running Playwright (Chromium) on pull requests (AUD-12b) | S | Worth it once more than one person or agent contributes. |
| Add `@axe-core/playwright` scans per route (AUD-17) | S | It turns the one-off axe evidence into a regression guard. Needs a new dev dependency. |
| Move retired stock photos out of `public/` (AUD-13) | XS | Do it after BD-P013 is live. It stops publishing out-of-scope imagery at guessable URLs. |
| Minimal `Organization` JSON-LD with the PNG logo (AUD-15) | XS | Low risk. A `Bakery`/`LocalBusiness` entity stays deferred until the business details and Google Business Profile eligibility are verified. |
| A 1200 × 630 sharing card (AUD-16) | S | Only with owner-approved artwork. |
| Original product photography and catalogue-to-local-name mapping (BD-P012-R growth plan) | M+ | This is the single largest content-quality gain, but it depends on the owner and a photographer. |
| A small live smoke-check script (status, headers, 404 body, sitemap count) | S | It makes post-deploy verification repeatable. Read-only. |
| Remove the unused `showDestinations` prop (AUD-14) | XS | Do it when the file is next edited. |
| Strip the C2PA metadata from the SVG logo (AUD-06) | XS | About 23 kB saving. Only if the owner agrees to modify the delivered file's metadata. |
| Planned dependency maintenance window (React 19.3, Tailwind 4.3.5, ESLint) | S | There is no security driver. Follow the documented upgrade check for the post-build script. |

## P3 — Not recommended

| Proposal | Reason |
| --- | --- |
| Replace the post-build hydration stripping (AUD-18) | It would be a stack change. The script is guarded and documented, and delivered a measured 468 kB → 1.6 kB JS reduction. |
| Unify the two layout width systems (AUD-14) | The design is intentional. The refactor carries visual regression risk with no user-visible benefit. |
| Add an i18n library, CMS, database, backend or contact form | It is outside scope (AGENTS.md) and no need has been demonstrated. |
| Re-chase the accepted 88/89 Lighthouse exceptions | The owner accepted them. Unthrottled LCP is ≤ 1.1 s and CLS is 0. The previous investigation found no attributable application cause. |
| Major upgrades (TypeScript 7, `@types/node` 26) now | There is no security or functional driver. |
| Enable HSTS `preload` or `includeSubDomains` immediately | They are hard to reverse and affect other subdomains. Revisit only with owner approval after a stable year-long max-age. |
| Strict script/style CSP enforced without a report-only trial | It risks breaking inline image styles and JSON-LD for marginal benefit on a site with no user input. |
| Redesign, or spacing reductions | There are no defects that require one. The owner prefers generous spacing. |
