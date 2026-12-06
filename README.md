# Oceania Fertilizers website (Next.js)

English-language site built from the client skeleton. Design spec: `../docs/superpowers/specs/2026-12-06-oceania-nextjs-rebuild-design.md`. Plan: `../docs/superpowers/plans/2026-12-06-oceania-nextjs-rebuild.md`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 (`SITE_ENV=development` from `.env.development`, so samples show) |
| `npm run build` / `npm start` | Production build and server. Set `SITE_ENV` at build time |
| `npm run typecheck` | `next typegen` (route types), then `tsc --noEmit` |
| `npm run lint` | ESLint CLI (`next lint` no longer exists) |
| `npm test` | Vitest unit tests (`tests/unit`) |
| `npm run e2e` | Playwright against a fresh `SITE_ENV=review` build on port 3100 (`tests/e2e`; add `--project=chromium` for one browser) |
| `npm run e2e:prod` | Playwright against a fresh `SITE_ENV=production` build on port 3200 (`tests/e2e-prod`): no samples, nothing unverified |
| `npm run check:samples -- --expect absent` | After a production build: proves no skeleton sample reached the output |

## Environments

`SITE_ENV` is baked in at build time (`next.config.ts` inlines it as `BUILD_SITE_ENV`). Unset or unknown means **production**. `src/instrumentation.ts` refuses to start a server whose runtime `SITE_ENV` differs from the baked value.

| `SITE_ENV` | Samples | Indexing | Access |
|---|---|---|---|
| `development` | shown | `noindex` | open |
| `review` | shown | `noindex` | HTTP Basic Auth (`REVIEW_USER`, `REVIEW_PASSWORD`, read at runtime) |
| `production` | never in the bundle | indexable | open |

Copy `.env.example` to `.env.local` for secrets. `.env.development` is committed and holds no secrets.

## Content

How to add a product, a result, a video, a post, team members or partners,
and how the samples work: `docs/CONTENT.md`. Before going live:
`docs/LAUNCH-CHECKLIST.md`. Sources and licences: `docs/CREDITS.md`.

## Deploy

The site is static pages plus server actions for the forms, so it runs on
any Node host. Set `SITE_ENV=production` and `SITE_URL` (the public origin)
**at build time**; a production build without `SITE_URL` stops rather than
point canonicals, the sitemap and share images at localhost. The form
secrets (`GOOGLE_*`, `SMTP_*`, `ENQUIRY_TO`) are read at runtime.

**Vercel.** Import the repository (root directory `web`, unless the
repository holds only the site). `SITE_URL` is optional there: without it
the build uses the project's production domain, which Vercel provides as
`VERCEL_PROJECT_PRODUCTION_URL` (its custom domain once one is added). Add
the form secrets under Settings, Environment Variables, or every form will
report that it could not send. For a password-protected client preview that
shows the sample content, also set `SITE_ENV=review`, `REVIEW_USER` and
`REVIEW_PASSWORD`, then redeploy.

**Docker** (any host). `output: "standalone"` builds a self-contained
server:

```bash
docker build --build-arg SITE_ENV=production \
  --build-arg SITE_URL=https://www.oceaniafertilizers.com -t oceania-web .
docker run -p 3000:3000 --env-file .env.production oceania-web
```

The image runs as a non-root user on port 3000. For the private review
site, build with `--build-arg SITE_ENV=review` and pass `REVIEW_USER` and
`REVIEW_PASSWORD` at runtime.

## Conventions (verified against Next 16.4/16.5 docs and next-mdx-remote 6)

- **Proxy, not middleware.** `src/proxy.ts`, default or named `proxy(request)` export, Node.js runtime by default; `config.matcher` must be a constant.
- **Cache Components is on** (`cacheComponents: true` with `partialPrefetching: true`, as scaffolded). Pages prerender a static shell; uncached dynamic access (cookies, headers, `searchParams`) must sit inside `<Suspense>`. Dynamic segments need `generateStaticParams` to prerender.
- **English only.** No locale segment or i18n library; `app/layout.tsx` is the root layout with `<html lang="en">`.
- **Async request APIs.** `params`/`searchParams` are promises; use the global `PageProps<'/route'>` / `LayoutProps<'/route'>` helpers.
- **`next.config` `env`** values are inlined literally at build (never destructure `process.env`).
- **Aliases** use top-level `turbopack.resolveAlias` (Turbopack is the default bundler for dev and build).
- **Linting** uses the ESLint CLI with `eslint-config-next` flat config.
- **MDX** uses `compileMDX` from `next-mdx-remote/rsc` (`parseFrontmatter` available).
- Read `node_modules/next/dist/docs/` before touching unfamiliar Next APIs (see `AGENTS.md`).
# oceania-fertilzers
