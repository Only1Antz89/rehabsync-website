import type { NextConfig } from 'next';

const appUrl = (process.env['NEXT_PUBLIC_REHABSYNC_APP_URL'] || 'https://rehabsync.app').replace(/\/+$/, '');

/**
 * Origins permitted to FRAME the signed website-preview route (the RehabSync Admin Centre).
 * Comma-separated. When unset, no origin may frame the preview and it stays as locked down as every
 * other route — the safe default.
 */
const adminOrigins = (process.env['REHABSYNC_ADMIN_ORIGINS'] ?? '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31_536_000,
  },
  async redirects() {
    return [
      { source: '/login', destination: `${appUrl}/login`, permanent: false },
      { source: '/register', destination: `${appUrl}/register`, permanent: false },
      { source: '/signup', destination: `${appUrl}/signup`, permanent: false },
      { source: '/dashboard', destination: `${appUrl}/dashboard`, permanent: false },
    ];
  },
  async headers() {
    return [
      // ── The signed preview route, and only it ─────────────────────────────
      // Declared FIRST because Next applies the first matching `headers()` entry for a given key,
      // so this must win over the catch-all below for this one path. `X-Frame-Options` has no
      // allow-list form beyond a single origin and is superseded by CSP `frame-ancestors` in every
      // browser that supports CSP, so it is deliberately omitted here and replaced by an explicit
      // origin allow-list. With no Admin Centre origin configured, framing is denied outright.
      {
        source: '/website-preview',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value:
              adminOrigins.length > 0
                ? `frame-ancestors ${adminOrigins.join(' ')}`
                : "frame-ancestors 'none'",
          },
          // Unpublished content must never be held by a proxy or shared cache.
          { key: 'Cache-Control', value: 'no-store, max-age=0, must-revalidate' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      // ── Ordinary public routes ────────────────────────────────────────────
      // Anti-framing stays fully intact: X-Frame-Options DENY plus CSP frame-ancestors 'none'.
      // Nothing about the preview capability relaxes these.
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
