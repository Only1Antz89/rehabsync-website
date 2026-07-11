import type { MetadataRoute } from 'next';
import { SITE_URL, MARKETING_ROUTES } from '../lib/site';

// Served at /sitemap.xml. Public marketing pages only — the admin console, the
// authenticated app and auth pages are intentionally excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return MARKETING_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path ? `${SITE_URL}/${path}` : SITE_URL,
    lastModified,
    changeFrequency,
    priority,
  }));
}
