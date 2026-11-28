# BD-P011 — Technical SEO release checklist

## Owner approval and build settings

- [ ] Obtain explicit authorization for the deployment, AWS changes and public indexing. Snapshot existing Amplify rules, headers and environment variables. Record the current deployment and the rollback owner.
- [ ] Confirm the production branch and apex/WWW TLS certificates in Amplify **Hosting → Custom domains**. Retain working DNS and both host associations. No Porkbun modification is required for the proposed rules.
- [ ] For Git-connected static hosting, use the repository root build spec in [amplify.yml](../../amplify.yml). Amplify’s `AMPLIFY_MONOREPO_APP_ROOT` must match `appRoot: web`. The explicit `buildPath: /` runs the pinned Node setup and `npm --prefix web` commands from the checkout root and resolves the artifact at `web/out`. The build verifies the export and explicitly checks for `web/out/index.html` before publishing. For manual hosting, build locally and ZIP the contents at archive root.
- [ ] Under **Hosting → Environment variables → Manage variables**, set the app-wide `BD_PUBLIC_INDEXING` value to `false` or leave it unset. The build and export verifier inherit the same environment variable, and default to protected when it is unset. For a future authorized indexing release, use **Actions → Add variable override** and set `BD_PUBLIC_INDEXING=true` for the approved production branch only. Confirm PR previews and other branches inherit the protected default. The variable is read at build time, so rebuild after changing it. [AWS environment variables](https://docs.aws.amazon.com/amplify/latest/userguide/setting-env-vars.html)
- [ ] For the authorized manual artifact, from `web/` with the pinned Node version, run `BD_PUBLIC_INDEXING=true npm run build` followed by `BD_PUBLIC_INDEXING=true npm run verify:export`. For protected artifacts, unset the variable or set it to `false` for both commands. Keep the indexable artifact off preview hosts.

The protected export emits `noindex, nofollow` on the ten localized pages and omits the sitemap and its robots.txt declaration. It allows crawling so agents can read the directive. For a confidential preview, enable access control. In public mode the ten localized pages omit the directive and the sitemap lists only those ten. The root uses the same protection flag as the ten localized pages, and the error document retains `noindex, nofollow` in both modes.

## Amplify redirects and rewrites

- [ ] In **Amplify → Hosting → Rewrites and redirects → Manage redirects**, use the JSON editor. Merge the following rules with legitimate existing rules. Put the host rule first and the 404 rule last. Remove any broad rewrite or 404 fallback that targets `/index.html` or the homepage. Retain working static directory handling. Remove any existing apex root-only redirect so the generated root HTML can expose its brand signals and hand visitors to English.

```json
[
  {
    "source": "https://www.bonjourdouala.com",
    "status": "301",
    "target": "https://bonjourdouala.com",
    "condition": null
  },
  {
    "source": "/<*>",
    "status": "404",
    "target": "/404.html",
    "condition": null
  }
]
```

- [ ] If the production artifact is accessible on a public Amplify-generated hostname, add a second host-only 301 immediately after the WWW rule. Use the **actual** production branch hostname, in the same format as the WWW rule, as `source`. Set the same apex target and leave `condition` null. Do not match preview branches with a wildcard. Verify the production alias before enabling indexing.
- [ ] Confirm direct HTTPS WWW routes redirect to the matching apex URL in one host hop, with the query preserved. HTTP may first take the AWS-managed HTTPS upgrade. Verify the actual chain and avoid extra application rules. Do not use paths or query strings in the rule fields. [AWS redirect examples](https://docs.aws.amazon.com/amplify/latest/userguide/redirect-rewrite-examples.html) · [AWS query forwarding](https://docs.aws.amazon.com/amplify/latest/userguide/redirects.html)
- [ ] Open `/` and verify English Home, then open and refresh both locales directly. Probe a missing root URL, a missing localized URL and a missing image. Expect HTTP 404 and the error document, without a homepage refresh. Verify existing assets and routes still return 200. Amplify may first normalize a missing extensionless URL with a trailing slash.

## Headers, cache invalidation and security

- [ ] In **Hosting → Custom headers** (or **Custom headers and cache**), review existing app-level rules. Git-connected monorepo builds use [customHttp.yml](../../customHttp.yml) at the repository root. The file declares an `applications` list with `appRoot: web` and nests the `customHeaders` rules under that application. For an authorized manual build, enter the same rules in the console. Preserve required existing headers and remove conflicts after review. Ensure no restrictive `X-Robots-Tag` applies to the ten indexable documents. Protected previews still rely on their exported HTML directive.
- [ ] Verify the response headers after redeploy. Fingerprinted CSS and media should send `Cache-Control: public, max-age=31536000, immutable`. HTML and unversioned resources such as `/site-interactions.js`, images, crawl files and favicon should keep browser revalidation (observed `max-age=0` on the audited deployment). If the effective defaults differ, add path-specific `Cache-Control: public, max-age=0, must-revalidate` to those paths, including root and locale clean URLs. Avoid a broad immutable header.
- [ ] Confirm edge invalidation across deployment and rollback. Record artifact revision and compare live bodies or ETags for clean locale URLs, robots, sitemap and one unversioned resource against the deployed artifact. Repeat from a second network or edge, and without cache-busting query parameters. Confirm newly fingerprinted assets return 200 and correct media types. AWS describes cache clearing for CI/CD deployments. Manual deployment and actual edge convergence require live checks. [AWS caching](https://docs.aws.amazon.com/amplify/latest/userguide/caching.html)
- [ ] Verify `nosniff` against actual CSS/JS MIME types and exercise font, images, navigation, WhatsApp and mail links. Defer enforcing CSP until a report-only trial has covered all routes and imagery; Next Image uses inline style attributes for sizing, and the custom 404 uses an inline style block for accessible link targets. A policy that blocks all inline styles would affect layout and link targets. The exported localized documents use a same-origin stylesheet and deferred script. Start HSTS with a short host-only lifetime only after valid certificates and HTTP upgrades are confirmed. Defer `includeSubDomains` and preload until the full subdomain inventory is approved. [Amplify custom headers](https://docs.aws.amazon.com/amplify/latest/userguide/setting-custom-headers.html)

## Public verification and rollback

- [ ] Inspect all ten canonical live HTML responses, reciprocal fr/en/x-default pairs, robots and sitemap after the indexing build. Confirm the apex alone serves the indexable content. Check Search Console URL Inspection, then submit the sitemap and monitor indexing and selected canonicals.
- [ ] Run live Lighthouse SEO on indexable pages and require ≥95 where applicable. Repeat French Home Mobile Lighthouse in isolation and investigate the blocking-time baseline separately.
- [ ] If release validation fails, restore the known-good artifact and matching settings. To restore protection, remove the production env override or set it to `false`, rebuild and verify live HTML and crawl metadata after the edge refresh. An app-wide flag change alone cannot change the existing artifact.
