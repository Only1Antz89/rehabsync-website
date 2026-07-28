import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { offeringProfile } from './profiles';
import { isWebsiteProfile } from './profiles/types';
import type { WebsiteProfile } from './profiles/types';
import { NEUTRAL_REGULATORY_STATEMENT, type ResolvedWebsiteConfig } from './website-config';

/**
 * Server-only cryptographic verification for the signed preview route and the revalidation webhook.
 *
 * Marked `server-only` and split out from `website-config.ts` deliberately: it imports `node:crypto`,
 * and a client component that transitively imports the config types must never pull Node crypto (or
 * these secrets' verification logic) into the browser bundle.
 */

export interface PreviewClaims {
  aud: 'rehabsync-website-preview';
  profile: WebsiteProfile;
  rev: string;
  route: string;
  origin: string;
  exp: number;
  nonce: string;
}

/**
 * Verify a preview token minted by the RehabSync API.
 *
 * Rejects a missing, malformed, tampered or expired token, a wrong audience and an unknown profile.
 * The signature is compared in constant time. Returns null on any failure — the caller must then
 * refuse to render, never fall through to published content.
 */
export function verifyPreviewToken(token: string | undefined | null): PreviewClaims | null {
  if (!token) return null;
  const secret = process.env['REHABSYNC_WEBSITE_PREVIEW_SECRET']?.trim();
  if (!secret) return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expected = createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as PreviewClaims;
    if (claims.aud !== 'rehabsync-website-preview') return null;
    if (!isWebsiteProfile(claims.profile)) return null;
    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= Date.now()) return null;
    if (typeof claims.route !== 'string' || !claims.route.startsWith('/')) return null;
    if (typeof claims.nonce !== 'string' || !claims.nonce) return null;
    return claims;
  } catch {
    return null;
  }
}

/** Build the resolved configuration for a verified preview, bypassing the published profile. */
export function previewConfig(claims: PreviewClaims): ResolvedWebsiteConfig {
  return {
    profile: claims.profile,
    contentRevision: claims.rev,
    regulatoryStatus: {
      // A preview never asserts a verified regulatory claim: it exists to review copy, and the
      // authorised statement is a property of the live configuration.
      statement: NEUTRAL_REGULATORY_STATEMENT,
      verifiedClaimAuthorised: false,
    },
    content: offeringProfile(claims.profile),
    source: 'preview',
  };
}

/** Origins permitted to frame the preview route. Comma-separated; empty means none. */
export function allowedPreviewFrameAncestors(): string[] {
  return (process.env['REHABSYNC_ADMIN_ORIGINS'] ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

// ── Revalidation webhook verification ───────────────────────────────────────

const REVALIDATE_MAX_SKEW_MS = 5 * 60 * 1000;

/**
 * Verify a revalidation request from the RehabSync API.
 *
 * Requires an HMAC over `trigger.timestamp` and a timestamp within five minutes, so the endpoint
 * cannot be triggered by an unauthenticated caller and a captured request cannot be replayed later.
 */
export function verifyRevalidateSignature(params: {
  trigger: string;
  timestamp: string | null;
  signature: string | null;
}): boolean {
  const secret = process.env['REHABSYNC_WEBSITE_REVALIDATE_SECRET']?.trim();
  if (!secret || !params.signature || !params.timestamp) return false;

  const ts = Number(params.timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() - ts) > REVALIDATE_MAX_SKEW_MS) return false;

  const expected = createHmac('sha256', secret)
    .update(`${params.trigger}.${params.timestamp}`)
    .digest('hex');
  const a = Buffer.from(params.signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
