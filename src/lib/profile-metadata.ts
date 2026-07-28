import type { Metadata } from 'next';
import { SITE_URL } from './site';
import { getWebsiteConfig } from './website-config';

/**
 * Per-route metadata built from the ACTIVE profile.
 *
 * Every public route uses this instead of a hard-coded `metadata` export, so a profile switch changes
 * titles, descriptions, Open Graph copy and canonicals together with the visible page. That is what
 * stops stale full-mode copy surviving in metadata after a switch to off or partial.
 */
export async function profileMetadata(routePath: string): Promise<Metadata> {
  const config = await getWebsiteConfig();
  const { seo } = config.content;
  const route = seo.routes[routePath];

  const title = route?.title ?? seo.title;
  const description = route?.description ?? seo.description;
  const canonical = routePath ? `${SITE_URL}/${routePath}` : SITE_URL;

  // A route the active profile does not publish is not indexable in that profile.
  const published = config.content.routes.some((r) => r.path === routePath);
  const indexable = config.content.routes.find((r) => r.path === routePath)?.indexable ?? false;

  return {
    title,
    description,
    alternates: { canonical },
    robots: published && indexable ? undefined : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: 'RehabSync',
      url: canonical,
      title: route?.title ? `${route.title} | RehabSync` : seo.openGraph.title,
      description: route?.description ?? seo.openGraph.description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: seo.openGraph.imageAlt,
        },
      ],
    },
    other: {
      // Non-sensitive support diagnostics — which offering and revision rendered this page.
      'rehabsync-website-profile': config.profile,
      'rehabsync-content-revision': config.contentRevision,
    },
  };
}
