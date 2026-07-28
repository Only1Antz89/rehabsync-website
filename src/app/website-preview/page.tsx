import type { Metadata } from 'next';
import { headers } from 'next/headers';
import {
  allowedPreviewFrameAncestors,
  previewConfig,
  verifyPreviewToken,
} from '@/lib/preview-token';
import { ProfileHome } from '../(marketing)/components/ProfileHome';
import { ProfileFeatures } from '../(marketing)/components/ProfileFeatures';
import { ProfileSolutions } from '../(marketing)/components/ProfileSolutions';
import { ProfilePricing } from '../(marketing)/components/ProfilePricing';
import { ProfileFaq } from '../(marketing)/components/ProfileFaq';
import { RegulatoryNotice } from '../(marketing)/components/RegulatoryNotice';

/**
 * The signed Admin Centre preview route.
 *
 * This is the ONLY frameable route on the site and the only way to see an unpublished profile. It
 * requires a short-lived signed token from the RehabSync API carrying audience, profile, revision,
 * route, expiry, nonce and the allowed embedding origin. A missing, malformed, tampered, expired or
 * wrong-audience token renders a refusal — never the published content and never a fallback profile
 * that might read as real.
 *
 * The route is noindex/nofollow, non-cacheable, and emits no analytics: `(marketing)/layout.tsx`
 * mounts Vercel Analytics and Speed Insights, and this route deliberately sits OUTSIDE that layout
 * group so neither loads here.
 *
 * Framing is permitted only from the configured Admin Centre origins, via a route-specific
 * `Content-Security-Policy: frame-ancestors` set in `next.config.ts`. Ordinary public routes keep
 * `X-Frame-Options: DENY`.
 */
export const metadata: Metadata = {
  title: 'RehabSync website preview',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

// Never statically rendered or cached — the token is per-request and short-lived.
export const dynamic = 'force-dynamic';
export const revalidate = 0;

function PreviewRefusal({ reason }: { reason: string }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 40,
        fontFamily: 'var(--font-inter), system-ui, sans-serif',
        background: '#0f172a',
        color: '#fff',
      }}
    >
      <div style={{ maxWidth: 520, textAlign: 'center' }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>Preview unavailable</h1>
        <p style={{ lineHeight: 1.6, color: 'rgba(255,255,255,.72)' }}>{reason}</p>
        <p style={{ marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,.5)' }}>
          Request a fresh preview link from the Admin Centre. Preview links are short-lived by design.
        </p>
      </div>
    </main>
  );
}

export default async function WebsitePreviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const rawToken = params['token'];
  const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;

  const claims = verifyPreviewToken(token);
  if (!claims) {
    return (
      <PreviewRefusal reason="This preview link is missing, invalid, or has expired. Unpublished content is never shown without a valid signed link." />
    );
  }

  // Enforce the token's embedding origin. When the request arrives inside a frame the browser sends
  // `sec-fetch-dest: iframe`; we then require the referring origin to match the token's `origin`
  // claim, so a leaked token cannot be embedded on an unrelated site even if CSP were misconfigured.
  const headerList = await headers();
  const fetchDest = headerList.get('sec-fetch-dest');
  if (fetchDest === 'iframe') {
    const referer = headerList.get('referer') ?? '';
    let refererOrigin = '';
    try {
      refererOrigin = referer ? new URL(referer).origin : '';
    } catch {
      refererOrigin = '';
    }
    const permitted = new Set([claims.origin, ...allowedPreviewFrameAncestors()]);
    if (!refererOrigin || !permitted.has(refererOrigin)) {
      return (
        <PreviewRefusal reason="This preview may only be embedded by the RehabSync Admin Centre." />
      );
    }
  }

  const config = previewConfig(claims);
  const route = claims.route.replace(/^\/+/, '');

  // Only the routes the manifests define may be previewed.
  const body =
    route === '' ? (
      <ProfileHome config={config} />
    ) : route === 'features' ? (
      <ProfileFeatures config={config} />
    ) : route === 'solutions' ? (
      <ProfileSolutions config={config} />
    ) : route === 'pricing' ? (
      <ProfilePricing config={config} />
    ) : route === 'faq' ? (
      <ProfileFaq config={config} />
    ) : null;

  if (!body) {
    return (
      <PreviewRefusal
        reason={`'${claims.route}' is not a previewable route. Previewable routes are the homepage, features, solutions, pricing and FAQ.`}
      />
    );
  }

  return (
    <div className="mkt-site" data-theme="light" data-preview="true">
        {/* An unmistakable band so a screenshot of a preview can never be mistaken for the live site. */}
        <div
          style={{
            background: '#b45309',
            color: '#fff',
            padding: '10px 16px',
            fontSize: 13,
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          Admin preview — {config.content.displayName} · revision {config.contentRevision} · not
          published
        </div>
        <main id="main-content">{body}</main>
      <RegulatoryNotice config={config} />
    </div>
  );
}
