import type { NextConfig } from "next";

const appUrl = (process.env.NEXT_PUBLIC_REHABSYNC_APP_URL || "https://rehabsync.app").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "therehabsync.com" }],
        destination: "https://www.therehabsync.com/:path*",
        permanent: true,
      },
      { source: "/login", destination: `${appUrl}/login`, permanent: false },
      { source: "/register", destination: `${appUrl}/register`, permanent: false },
      { source: "/signup", destination: `${appUrl}/signup`, permanent: false },
      { source: "/dashboard", destination: `${appUrl}/dashboard`, permanent: false },
    ];
  },
  async headers() {
    const noIndex = {
      key: "X-Robots-Tag",
      value: "noindex, follow, noarchive",
    };

    return [
      { source: "/client", headers: [noIndex] },
      { source: "/consultant", headers: [noIndex] },
      { source: "/admin", headers: [noIndex] },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Language", value: "en-GB" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
