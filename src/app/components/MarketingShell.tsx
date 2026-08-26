import Link from "next/link";
import type { ReactNode } from "react";
import { APP_URL } from "../../lib/seo";

export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="RehabSync home">
      <span className="brand-logo-crop">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/rehabsync-logo-transparent.png" alt="RehabSync" />
      </span>
    </Link>
  );
}

export function MarketingHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header marketing-header">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/features">Product</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Resources</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="nav-actions">
          <Link className="text-link desktop-only" href="/consultant">View product</Link>
          <Link className="button button-small" href="/demo">Book a demo</Link>
        </div>
      </header>
    </>
  );
}

export function MarketingFooter() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Practice management and patient engagement for physiotherapy teams.</p>
        </div>
        <div className="footer-links expanded">
          <div><strong>Product</strong><Link href="/features">Features</Link><Link href="/pricing">Pricing</Link><Link href="/security">Security</Link></div>
          <div><strong>Solutions</strong><Link href="/solutions#solo">Solo consultants</Link><Link href="/solutions#clinics">Clinics</Link><Link href="/solutions#networks">Networks</Link></div>
          <div><strong>Company</strong><Link href="/about">About</Link><Link href="/blog">Resources</Link><Link href="/faq">FAQ</Link><Link href="/demo">Contact</Link></div>
          <div><strong>Legal</strong><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link><Link href="/accessibility">Accessibility</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 RehabSync Ltd.</span><span>Official website: therehabsync.com</span><span><a href={`${APP_URL}/login`}>Customer sign in</a></span><span className="footer-credit">Made by <a href="https://www.intaillium.com/" rel="noreferrer" target="_blank">IntAillium</a>.</span></div>
    </footer>
  );
}

export function MarketingPage({ children }: { children: ReactNode }) {
  return <main><MarketingHeader />{children}<MarketingFooter /></main>;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero" id="main-content">
      <div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children ? <div className="page-actions">{children}</div> : null}</div>
    </section>
  );
}

export function SharedCTA({ title = "Ready for a calmer clinic day?" }: { title?: string }) {
  return (
    <section className="shared-cta">
      <div><span className="eyebrow light">See RehabSync in your workflow</span><h2>{title}</h2><p>Explore a practical walkthrough shaped around your team and current workflow.</p></div>
      <Link className="button button-light" href="/demo">Book a demo <Arrow /></Link>
    </section>
  );
}

export function FeatureGrid({
  items,
}: {
  items: Array<{ number: string; title: string; copy: string; bullets: string[] }>;
}) {
  return (
    <div className="feature-module-grid">
      {items.map((item) => (
        <article className="feature-module" key={item.title}>
          <span>{item.number}</span><h2>{item.title}</h2><p>{item.copy}</p>
          <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}
