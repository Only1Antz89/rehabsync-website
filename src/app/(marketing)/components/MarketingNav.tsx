'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { appHref } from '@/lib/app-url';
import { GradientButton } from './Glass';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/blog' },
  { label: 'About', href: '/about' },
];

/**
 * `publishedPaths` comes from the active offering profile (resolved server-side in the layout), so the
 * nav never links to a page the published profile does not offer. Omitted = show every link, which
 * only happens if a caller forgets to pass it.
 */
export default function MarketingNav({ publishedPaths }: { publishedPaths?: string[] } = {}) {
  const links = publishedPaths
    ? NAV_LINKS.filter((link) => publishedPaths.includes(link.href))
    : NAV_LINKS;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        aria-label="Primary"
        style={{
          position: 'fixed',
          top: 14,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '0 1rem',
          transition: 'transform .25s ease, top .25s ease',
        }}
      >
        <div
          className="mkt-nav-shell"
          style={{
            maxWidth: 1220,
            margin: '0 auto',
            borderRadius: 20,
            boxShadow: scrolled ? '0 18px 52px rgba(15,23,42,.14)' : '0 12px 38px rgba(15,23,42,.09)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 74, padding: '0 18px 0 20px' }}>
            <BrandLogo />

            <div className="mkt-desktop-only" style={{ alignItems: 'center', gap: 8 }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: 'var(--mkt-gray-800)',
                    textDecoration: 'none',
                    padding: '10px 14px',
                    borderRadius: 12,
                    transition: 'color .2s ease, background .2s ease',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mkt-desktop-only" style={{ alignItems: 'center', gap: 10 }}>
              <Link
                href={appHref('/login')}
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: 'var(--mkt-gray-700)',
                  textDecoration: 'none',
                  padding: '10px 12px',
                }}
              >
                Log in
              </Link>
              <GradientButton href="/demo" size="sm">
                Book a Demo
              </GradientButton>
            </div>

            <button
              className="mkt-mobile-only"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                border: '1px solid rgba(13,148,136,.18)',
                background: '#fff',
                color: 'var(--mkt-dark)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="mkt-mobile-panel"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 49,
            background: 'linear-gradient(135deg, rgba(248,250,252,.98), rgba(240,253,250,.96))',
            padding: '6rem 1rem 1rem',
          }}
        >
          <div className="mkt-glass-strong" style={{ borderRadius: 20, padding: 18 }}>
            <div style={{ marginBottom: 18 }}>
              <BrandLogo />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: 'var(--mkt-dark)',
                    textDecoration: 'none',
                    padding: '15px 4px',
                    borderBottom: '1px solid rgba(13,148,136,.1)',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div style={{ display: 'grid', gap: 10, marginTop: 22 }}>
              <GradientButton href="/demo" size="lg" style={{ width: '100%' }}>
                Book a Demo
              </GradientButton>
              <GradientButton href={appHref('/login')} variant="outline" size="lg" style={{ width: '100%' }}>
                Log in
              </GradientButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
