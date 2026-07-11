import type { MetadataRoute } from 'next';
import { SITE_URL, DISALLOWED_PATHS, AI_CRAWLERS } from '../lib/site';

// Served only by the public marketing website. Private app routes are retained
// in the disallow list as protection against stale links and future proxies.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // Welcome major AI/search crawlers onto the public site for maximum
      // visibility in AI answers — but never into the admin console or API.
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/admin', '/api/'],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
