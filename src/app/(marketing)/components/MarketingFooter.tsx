import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { GradientButton, GlassPanel } from './Glass';
import BrandLogo from './BrandLogo';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';

const PRODUCT_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Security', href: '/security' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/blog' },
  { label: 'Contact', href: '/demo' },
  { label: 'FAQ', href: '/faq' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Licence (EULA)', href: '/eula' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Accessibility', href: '/accessibility' },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,.46)', marginBottom: 18 }}>
        {title}
      </h4>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} style={{ fontSize: 14, color: 'rgba(255,255,255,.72)', textDecoration: 'none' }}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function MarketingFooter({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  const content = (config ?? (await getWebsiteConfig())).content;
  // Only link to routes the published profile actually offers, so the footer cannot advertise a page
  // that 404s (or describes an offering that is not live).
  const published = new Set(content.routes.map((route) => (route.path ? `/${route.path}` : '/')));
  const filter = (links: { label: string; href: string }[]) =>
    links.filter((link) => published.has(link.href));

  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #07111f 0%, #0F172A 46%, #0F766E 150%)',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="mkt-container" style={{ padding: '4.5rem 1.5rem 2rem', position: 'relative' }}>
        <GlassPanel
          tone="strong"
          style={{
            padding: 'clamp(1.5rem, 4vw, 3rem)',
            background: 'linear-gradient(135deg, rgba(13,148,136,.46), rgba(15,23,42,.42))',
            color: '#fff',
            marginBottom: 52,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28, alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, marginBottom: 14 }}>
                Ready to save time and elevate care?
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(255,255,255,.74)', maxWidth: 560 }}>
                {content.positioning}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}>
                <GradientButton href="/demo" size="lg">
                  Book a Demo <ArrowRight size={18} />
                </GradientButton>
                <GradientButton href="/pricing" variant="light" size="lg">
                  View Pricing
                </GradientButton>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {['No credit card required', 'Cancel anytime', 'Setup in minutes'].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,.82)', fontSize: 14, fontWeight: 700 }}>
                  <CheckCircle2 size={18} color="var(--mkt-primary-light)" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 34, marginBottom: 44 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <BrandLogo inverse />
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.62)', lineHeight: 1.7, maxWidth: 260 }}>
              {content.displayName === 'Off — Practice management'
                ? 'Practice-management software for physiotherapy teams.'
                : content.positioning}
            </p>
          </div>

          <FooterColumn title="Product" links={filter(PRODUCT_LINKS)} />
          <FooterColumn title="Company" links={filter(COMPANY_LINKS)} />
          <FooterColumn title="Legal" links={filter(LEGAL_LINKS)} />
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,.1)',
            paddingTop: 22,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 16,
            color: 'rgba(255,255,255,.44)',
            fontSize: 13,
          }}
        >
          <p>&copy; {new Date().getFullYear()} RehabSync Ltd. All rights reserved.</p>
          {/* The profile's controlled footer notice — states plainly what the published offering
              does and does not do. */}
          <p style={{ flexBasis: '100%', order: 3, lineHeight: 1.6, maxWidth: 760 }}>
            {content.footerNotice}
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            Created &amp; operated by
            <a
              href="https://www.intaillium.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IntAillium — parent company"
              style={{
                fontWeight: 800,
                letterSpacing: '.2px',
                textDecoration: 'none',
                backgroundImage: 'linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#3b82f6',
              }}
            >
              IntAillium.
            </a>
          </p>
          <p>Built for clinical teams across the UK.</p>
        </div>
      </div>
    </footer>
  );
}
