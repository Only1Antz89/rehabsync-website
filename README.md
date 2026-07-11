# RehabSync Website

The public marketing website for RehabSync, deployed at [therehabsync.com](https://therehabsync.com).

The authenticated product remains separate at [rehabsync.app](https://rehabsync.app). Login and trial links on this website intentionally cross to that application domain.

## Local development

1. Copy `.env.example` to `.env.local` and set the deployed RehabSync API URL.
2. Install dependencies with `pnpm install`.
3. Run `pnpm dev`.

## Vercel

Import this repository as a new Vercel project and configure:

- `therehabsync.com`
- `www.therehabsync.com` redirected to the apex domain
- `REHABSYNC_SITE_URL=https://therehabsync.com`
- `NEXT_PUBLIC_REHABSYNC_APP_URL=https://rehabsync.app`
- `REHABSYNC_API_URL` pointing to the deployed RehabSync API
