# Bonjour Douala application

Run these commands from this directory with the Node version in `.nvmrc` and Python 3 available for the static preview.

```sh
nvm install
nvm use
npm ci
npm run dev
```

Open `http://localhost:3000/fr/` or `http://localhost:3000/en/`.

```sh
npm run lint
npm run typecheck
npm run build
npm run verify:export
npm run preview
```

The preview serves `out/` at `http://127.0.0.1:4173/` and serves the custom error document with HTTP 404 for missing paths. The generated static root opens `/en/`. The default export uses noindex and omits the sitemap. See the [SEO release checklist](../docs/seo/SEO_RELEASE_CHECKLIST.md) for the approval-gated indexing build and Amplify settings. The homepage and Products page display descriptions once approved copy is supplied in the locale content files. The official logo and labelled stock photographs are served locally. See [Image sources](../docs/IMAGE_SOURCES.md) for photography credits and licensing. The public WhatsApp number is approved and sourced from `src/config/business.ts`. Voice calls are outside release scope. DNS management access is confirmed and AWS account access is pending. Provision infrastructure and deploy only after owner approval.

The production build uses Next.js’s webpack option because the managed local environment blocked Turbopack’s PostCSS worker from binding a port. Publish the completed `npm run build` output in `out/`. Its post-build step removes the unused Next.js hydration payload from the ten localized documents. Those pages use native links and one deferred behavior script. A React Client Component or Next.js Link in the production source requires revisiting the export step.

Run browser tests against the built export on a supported Ubuntu runner with `npx playwright install --with-deps chromium` followed by `npm run test:e2e`. Refer to the [launch requirements](../docs/REQUIREMENTS.md) for the remaining release gates.

See the [release checklist](../docs/RELEASE_CHECKLIST.md) for the static artifact, Amplify routing and headers, and rollback procedure.

## Component preview

From `web/`, use `npm run preview:components` and open `http://127.0.0.1:3101/fr/` or `http://127.0.0.1:3101/en/`. The preview uses a separate Next.js development app and shares the site components. The production build uses `src/app/`; the preview lives outside that route tree in `preview/`.

The official colors are primary red, secondary dark blue and accent golden yellow, as defined in [AGENTS.md](../AGENTS.md). White is a functional neutral. Run `npm run verify:contrast` to measure the semantic text and focus color pairs. Nunito Sans is bundled locally as a Latin WOFF2 from Google Fonts. The [SIL Open Font License](public/fonts/nunito-sans-OFL.txt) accompanies the file.
