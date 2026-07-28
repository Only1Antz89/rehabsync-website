import type { MetadataRoute } from 'next';
import { SITE_URL, routePriority } from '../lib/site';
import { getWebsiteConfig } from '../lib/website-config';

/**
 * Served at /sitemap.xml. Built from the ACTIVE offering profile, so a route the published profile
 * does not offer is not advertised for indexing. The admin console, the authenticated app and auth
 * pages are excluded, and the signed preview route is never listed.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const config = await getWebsiteConfig();
  const lastModified = new Date();

  return config.content.routes
    .filter((route) => route.indexable)
    .map((route) => {
      const { priority, changeFrequency } = routePriority(route.path);
      return {
        url: route.path ? `${SITE_URL}/${route.path}` : SITE_URL,
        lastModified,
        changeFrequency,
        priority,
      };
    });
}
