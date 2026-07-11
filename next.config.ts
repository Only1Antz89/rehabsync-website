import type { NextConfig } from 'next';

const appUrl = (process.env['NEXT_PUBLIC_REHABSYNC_APP_URL'] || 'https://rehabsync.app').replace(/\/+$/, '');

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
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
