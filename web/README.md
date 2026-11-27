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

The preview serves `out/` at `http://127.0.0.1:4173/fr/`. Configure the production `/` → `/fr/` redirect in Amplify Hosting during deployment. The draft export uses noindex and carries visible content placeholders. Confirm the temporary WhatsApp number and the separate voice-call number before public deployment.

The production build uses Next.js’s webpack option because the managed local environment blocked Turbopack’s PostCSS worker from binding a port.

Run browser tests against the built export on a supported Ubuntu runner with `npx playwright install --with-deps chromium` followed by `npm run test:e2e`. Refer to the [launch requirements](../docs/REQUIREMENTS.md) for the remaining release gates.
