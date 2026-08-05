# RehabSync Website

The public marketing website for [RehabSync](https://therehabsync.com), built with Next.js for deployment on Vercel. The authenticated product remains separate at [rehabsync.app](https://rehabsync.app).

## Local development

```bash
corepack pnpm install
corepack pnpm dev
```

Before opening a pull request, run:

```bash
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

## Physiotherapy news feed

`/api/rss` accepts a `topic` and a `view` query parameter. It requests live Google News RSS results, uses an independent RSS conversion fallback when direct fetching is unavailable, and finally uses a bundled feed snapshot so categories and date views remain usable during an upstream outage.

Examples:

- `/api/rss?topic=neuro&view=recent`
- `/api/rss?topic=physiotherapy&view=archive`

## Vercel

Import this repository into Vercel and configure:

- `therehabsync.com`
- `www.therehabsync.com` redirected to the apex domain
- `NEXT_PUBLIC_REHABSYNC_APP_URL=https://rehabsync.app`
