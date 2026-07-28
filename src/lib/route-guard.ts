import { notFound } from 'next/navigation';
import { getWebsiteConfig } from './website-config';

/**
 * Refuse to render a route the active offering profile does not publish.
 *
 * Some pages exist as their own files (blog, testimonials, and any future static page) rather than
 * being rendered from a manifest. Without this, switching to a more restrictive profile would leave
 * them reachable by direct URL, describing capabilities the published offering does not include.
 *
 * Call it at the top of any static page's component. It 404s rather than redirecting, so a stale link
 * to a page that a profile does not offer behaves as if the page does not exist.
 */
export async function requirePublishedRoute(routePath: string): Promise<void> {
  const config = await getWebsiteConfig();
  const published = config.content.routes.some((route) => route.path === routePath);
  if (!published) notFound();
}
