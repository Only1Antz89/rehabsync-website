import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import MarketingNav from './components/MarketingNav';
import MarketingFooter from './components/MarketingFooter';
import { RegulatoryNotice } from './components/RegulatoryNotice';
import { JsonLd, organizationSchema, websiteSchema } from '../../lib/structured-data';
import { getWebsiteConfig } from '../../lib/website-config';
import { profileMetadata } from '../../lib/profile-metadata';

/**
 * The public marketing layout.
 *
 * It resolves the active offering profile once, server-side, and provides it to every page in the
 * group. Analytics and Speed Insights are mounted HERE and only here — the signed admin preview route
 * sits outside this layout group, so a preview never emits analytics events.
 */
export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('');
}

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const config = await getWebsiteConfig();

  return (
    <div
        className="mkt-site"
        style={{ display: 'flex', flexDirection: 'column' }}
        data-theme="light"
        data-website-profile={config.profile}
      >
        {/* Site-wide structured data. The organisation and website schemas are profile-independent;
            the product schema is emitted per page from the active profile. */}
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <a href="#main-content" className="mkt-skip-link">
          Skip to main content
        </a>
        <MarketingNav
          publishedPaths={config.content.routes.map((route) =>
            route.path ? `/${route.path}` : '/',
          )}
        />
        <main id="main-content" style={{ flex: 1 }}>
          {children}
        </main>
        {/* The controlled regulatory notice appears on every public page, in every profile. */}
        <RegulatoryNotice />
        <MarketingFooter />
        <Analytics />
        <SpeedInsights />
      </div>
  );
}
