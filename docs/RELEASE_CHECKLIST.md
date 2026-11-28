# Bonjour Douala release checklist

**Technical readiness for preview deployment: GO**, subject to no newly discovered blocking defects. **Public release readiness: NO-GO** pending owner approval and live verification. This checklist authorizes no hosting action.

## Release decision and approvals

- [x] The owner accepts the Lighthouse mobile lab exceptions of 88/100 for English About and 89/100 for French Wholesale for this release. Both checks remain FAIL against the original ≥90 target. The LCP, CLS and transfer targets also remain unchanged. See the [measurements](PERFORMANCE_REPORT.md).
- [x] The owner approved the current English and French website content, six-product catalogue and representative photography.
- [x] The owner confirmed WhatsApp +237 674 438 236 and email contact@bonjourdouala.com. Voice calls are excluded. Opening hours are omitted unless approved.
- [ ] Confirm which AWS account, Amplify app and branch will host the preview, who may access it, and who holds AWS access. DNS management access is confirmed. AWS account access is pending. Obtain explicit authorization before provisioning or deploying.
- [ ] Obtain separate public release approval, including authorization to remove draft noindex and point the public domain at the reviewed release. Record the approved artifact and the rollback owner.

## Build and package

Use the pinned Node.js version in `web/.nvmrc` (22.23.5). Run from the repository root:

```sh
cd web && nvm use && npm ci && npm run lint && npm run typecheck && npm run build && npm run verify:export && npm run verify:contrast
npm run test:e2e
```

The Playwright runner requires Chromium. For a manual local smoke test, run `npm run preview` from `web/` and open `http://127.0.0.1:4173/`, `/fr/` or `/en/`. The Python preview serves the custom 404 document and does not emulate Amplify’s redirects, response headers or caching. Stop any manually started preview before CI runs the suite with its own server.

| Setting | Required value |
| --- | --- |
| Hosting workflow | Amplify Hosting static site, by manual artifact upload or Git-connected build after authorization |
| Build working directory | `web/` |
| Dependency install and build | `npm ci`, then `npm run build` |
| Artifact directory | `out/` relative to `web/`, or `web/out/` relative to the repository |
| Runtime | Static file hosting. Node.js is used at build time. |
| Artifact root | Directly contains `index.html`, `fr/`, `en/`, `_next/`, `404.html`, `robots.txt`, `sitemap.xml` (index-enabled builds only), `favicon.ico`, `site-interactions.js` and the local asset directories |

Use the full `npm run build` command so the post-build export step runs. For a future authorized upload, package the **contents** of `web/out/` at the ZIP root. Keep the versioned ZIP, its SHA-256 checksum, source revision, runtime version and verification record. Store the ZIP outside the export directory. For a Git-connected static app that builds from the repository root, `amplify.yml` publishes `web/out` after running the build and export verifier. Confirm the app is configured for static hosting and check the effective settings during the authorized build. [Amplify build specification](https://docs.aws.amazon.com/amplify/latest/userguide/yml-specification-syntax.html)

Amplify’s Amazon Linux 2023 image supports Node.js 22, but the default patch version is unspecified and may be below the project minimum of 22.23.5. Node.js 24 also falls outside the project’s pinned range. The build spec uses NVM to install and select the exact version from `web/.nvmrc` and logs `node --version`. The official Linux x64 download was available during verification. Confirm that the actual Amplify job logs `v22.23.5` before relying on its artifact. [Amplify Node.js versions](https://docs.aws.amazon.com/amplify/latest/userguide/troubleshooting-general.html#update-node-version) · [Node.js Linux x64 release](https://nodejs.org/dist/v22.23.5/node-v22.23.5-linux-x64.tar.xz) [Amplify manual static deployment](https://docs.aws.amazon.com/amplify/latest/userguide/manual-deploys.html)

## Maintainability and upgrade review

- The post-build script targets the ten localized HTML documents. It removes known Next.js runtime scripts, script preloads and inline Flight payload while preserving the emitted CSS, images, SEO metadata and deferred behavior script. The post-build step also installs a standalone custom `404.html` for the host fallback.
- The script depends on internal generated markup patterns. On each Next.js or React upgrade, build from the lockfile in a clean workspace. Review the generated HTML, compare the runtime and preload patterns, and run the export verifier and the complete Playwright suite. A failure requires investigation before packaging. The guards detect known patterns and do not establish compatibility with future releases.
- Localized navigation relies on ordinary anchors. If React Client Components, Next.js Link, server actions or streaming are introduced, revisit the export contract. The build can reject detected client directives, link imports and known unfinished streaming markers. It cannot detect all transitive dependencies on hydration.
- The deferred script owns the scroll shadow, Escape and focus restoration, mobile menu closure and off-screen reveal behavior. It relies on the existing header and reveal selectors and the native details element. Check those contracts whenever shared markup changes. Recheck reduced motion, keyboard navigation, direct fragment visits, refresh and back/forward behavior. Keep critical content visible without scripting or Intersection Observer.

## Routing and headers for the authorized preview

See the [SEO release checklist](seo/SEO_RELEASE_CHECKLIST.md) for the exact console rules, header settings and production indexing configuration.

- The export step generates `web/out/index.html` for `/`. It exposes the domain’s brand metadata and forwards browsers to `/en/` via an immediate HTML refresh, with an English fallback link. Serve this file at the apex root so crawlers can read its signals. Remove an existing exact root-only redirect during the authorized release, and preserve explicitly requested French paths.
- Serve the ten trailing-slash directory URLs from their own index files. Verify clean URLs without the trailing slash resolve to their canonical counterparts. Preserve each locale’s direct links and language alternates.
- Configure or retain the fallback for missing paths to serve `/404.html` with HTTP **404**. Test invalid pages and missing assets, and avoid an SPA catch-all rewrite that would serve a 200 response.
- Serve assets and robots directly, and serve the sitemap when indexing is enabled and preserve draft noindex on the root document and every localized page. If the preview must be private, use access control. Noindex controls indexing. [Amplify redirect and rewrite examples](https://docs.aws.amazon.com/amplify/latest/userguide/redirect-rewrite-examples.html)

Set baseline headers through Amplify’s Custom headers settings or an approved `customHttp.yml` packaged at the manual artifact root. Record the effective configuration with the artifact. Verify the actual live responses before sign-off. [Amplify custom headers](https://docs.aws.amazon.com/amplify/latest/userguide/setting-custom-headers.html) · [Header YAML format](https://docs.aws.amazon.com/amplify/latest/userguide/custom-header-YAML-format.html)

| Header or policy | Proposed value or verification |
| --- | --- |
| `X-Content-Type-Options` | `nosniff`. Verify CSS, JS, WOFF2 and images are served with their correct types. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `DENY` for standalone pages |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| Content Security Policy | Preview in report-only first. Start with same-origin scripts, images and fonts, `object-src 'none'`, `base-uri 'none'` and `frame-ancestors 'none'`. Check inline image styles and behavior on the custom 404. Review violations, use narrow exceptions where necessary and verify both the normal routes and 404 before enforcement. |
| HTTPS and HSTS | Verify HTTP upgrades to HTTPS, the certificate covers the intended domain and mixed content is absent. Apply HSTS only after HTTPS is stable and the policy is approved. |
| Caching | Revalidate HTML and the unversioned `site-interactions.js` so updates and rollbacks remain consistent. Reserve long-lived immutable caching for fingerprinted assets. |

## Preview and public verification

- [ ] On the authorized preview, check both languages on desktop and mobile, direct routes and refresh, root redirect, HTTP 404, language switching, keyboard menu, images and the absence of development indicators or console errors.
- [ ] Verify sitemap, robots, canonical URLs, draft noindex and the actual response headers. Confirm the preview artifact checksum and record the Amplify deployment identifier.
- [ ] After separate public authorization, verify DNS, TLS, redirect behavior and crawl metadata on `bonjourdouala.com`. Verify the product and wholesale journeys and contact handoffs on a separate supported device.
- [ ] Record owner sign-off and public smoke-test evidence.

## Rollback

1. Before any deploy, record the known-good deployment identifier and archive its exact ZIP and checksum. Record the host’s redirect, header, cache and access-control settings separately. For the first deployment, agree in advance how to withdraw the preview or restore the previous site and domain routing if there is no known-good Amplify artifact.
2. If the release breaks routing, accessibility of key journeys, contact actions, indexing policy or transport security, stop promotion and notify the owner. Verify the target hostname and branch.
3. On the authorized manual static branch, upload the previously verified ZIP again. Restore the matching host settings separately where they changed. Restore the corresponding DNS state only when an authorized cutover caused the incident and that rollback is approved. Keep draft noindex on preview artifacts.
4. Recheck the deployment identifier, HTTPS, root and locale routes, 404 status, headers, assets and contact links from a clean session. Confirm cached HTML and the unversioned script have converged. Record the rollback outcome with the owner.
