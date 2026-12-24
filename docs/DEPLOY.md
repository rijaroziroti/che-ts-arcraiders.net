# Deploy ARC Raiders (Cloudflare Worker)

The Astro static build in `dist/` is served by `src/worker.ts` on the account's `workers.dev` URL and at **https://cheatsarcraiders.net** when the zone is connected.

## Build & deploy

```bash
npm ci
npm run build
npx wrangler deploy
```

## Worker settings

In **Cloudflare → Workers & Pages → your Worker → Settings**:

| Variable | Type | Value |
|----------|------|--------|
| `INDEXNOW_KEY` | Secret | Random hex (optional; enables IndexNow on build) |
| `INDEXNOW_HOST` | Plain | `cheatsarcraiders.net` (default in `wrangler.toml`) |

Keep the GitHub repository variable `PRODUCTION_DOMAIN_READY` unset until the custom domain is live if you want IndexNow and live-domain audits deferred during preview-only deploys. When the domain is live, set it to `true` and provide `INDEXNOW_KEY` if wanted.

## Temporary preview URL

- `wrangler.toml` may enable `workers_dev = true` without custom-domain routes during setup.
- The preview URL has the form `https://<worker-name>.<account-subdomain>.workers.dev`.
- Optionally set the GitHub repository variable `WORKERS_PREVIEW_URL` for automated preview smoke tests.
- HTML canonical URLs, sitemap entries, and status-page canonicals use `https://cheatsarcraiders.net`.
- Page redirects live in `public/_redirects`.