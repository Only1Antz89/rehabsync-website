import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import MarketingNav from './components/MarketingNav';
import MarketingFooter from './components/MarketingFooter';
import { JsonLd, organizationSchema, websiteSchema } from '../../lib/structured-data';

export const metadata: Metadata = {
  title: {
    template: '%s | RehabSync',
    default: 'RehabSync — AI-Powered Physiotherapy Platform',
  },
  description:
    'The AI-powered operating system for modern physiotherapy teams. Reduce admin, improve patient adherence, and deliver better care.',
  openGraph: {
    type: 'website',
    siteName: 'RehabSync',
    title: 'RehabSync — AI-Powered Physiotherapy Platform',
    description:
      'Reduce admin, improve patient adherence, and deliver better care with the AI-powered operating system for modern physio teams.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RehabSync - AI-Powered Physiotherapy Platform Preview',
      },
    ],
  },
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mkt-site" style={{ display: 'flex', flexDirection: 'column' }} data-theme="light">
      {/* Site-wide structured data — strong signal for Google rich results and
          AI search engines that parse schema.org. */}
      <JsonLd data={[organizationSchema, websiteSchema]} />
      <a href="#main-content" className="mkt-skip-link">
        Skip to main content
      </a>
      <MarketingNav />
      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>
      <MarketingFooter />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
