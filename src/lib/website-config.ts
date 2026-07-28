import { cache } from 'react';
import { FALLBACK_PROFILE, offeringProfile } from './profiles';
import type { WebsiteOfferingProfile, WebsiteProfile } from './profiles/types';
import { isWebsiteProfile } from './profiles/types';

/**
 * Resolution of the ACTIVE public offering profile.
 *
 * The profile comes from the RehabSync API's sanitised public configuration endpoint, fetched
 * server-side. It is never taken from a query string, cookie or localStorage value — a visitor must
 * not be able to select which offering the site describes.
 *
 * Every failure path resolves to the `off` profile. A missing, invalid, expired or unreachable
 * configuration must never render full-mode clinical copy.
 */

export interface PublicWebsiteConfig {
  profile: WebsiteProfile;
  contentRevision: string;
  regulatoryStatus: {
    statement: string;
    verifiedClaimAuthorised: boolean;
  };
  generatedAt: string;
  cacheTtlSeconds: number;
}

/** Neutral wording used whenever the API has not supplied an authorised statement. */
export const NEUTRAL_REGULATORY_STATEMENT =
  'RehabSync is software for physiotherapy and rehabilitation teams. Clinical decisions are made by the treating clinician. This page does not represent a regulatory approval, certification or registration.';

const CONFIG_FETCH_TIMEOUT_MS = 4000;
const DEFAULT_REVALIDATE_SECONDS = 60;

function apiUrl(): string | null {
  const url = process.env['REHABSYNC_API_URL']?.trim().replace(/\/+$/, '');
  return url || null;
}

/** The conservative configuration used on every failure path. */
export function offConfig(reason: string): ResolvedWebsiteConfig {
  return {
    profile: 'off',
    contentRevision: FALLBACK_PROFILE.contentRevision,
    regulatoryStatus: { statement: NEUTRAL_REGULATORY_STATEMENT, verifiedClaimAuthorised: false },
    content: FALLBACK_PROFILE,
    source: 'fallback',
    detail: reason,
  };
}

export interface ResolvedWebsiteConfig {
  profile: WebsiteProfile;
  contentRevision: string;
  regulatoryStatus: { statement: string; verifiedClaimAuthorised: boolean };
  /** The curated manifest to render. */
  content: WebsiteOfferingProfile;
  /** Where the decision came from, for support diagnostics. */
  source: 'api' | 'fallback' | 'preview';
  /** Why the fallback was used, when it was. */
  detail?: string;
}

/** Shape-check an API response before trusting any of it. */
function parseConfig(value: unknown): PublicWebsiteConfig | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  if (!isWebsiteProfile(raw['profile'])) return null;
  if (typeof raw['contentRevision'] !== 'string' || !raw['contentRevision']) return null;

  const status = raw['regulatoryStatus'];
  const statusObj = status && typeof status === 'object' ? (status as Record<string, unknown>) : {};
  const statement =
    typeof statusObj['statement'] === 'string' && statusObj['statement'].trim()
      ? (statusObj['statement'] as string)
      : NEUTRAL_REGULATORY_STATEMENT;

  return {
    profile: raw['profile'],
    contentRevision: raw['contentRevision'],
    regulatoryStatus: {
      statement,
      // A stronger public claim is only honoured when the API explicitly authorises it.
      verifiedClaimAuthorised: statusObj['verifiedClaimAuthorised'] === true,
    },
    generatedAt: typeof raw['generatedAt'] === 'string' ? raw['generatedAt'] : new Date().toISOString(),
    cacheTtlSeconds:
      typeof raw['cacheTtlSeconds'] === 'number' && raw['cacheTtlSeconds'] > 0
        ? raw['cacheTtlSeconds']
        : DEFAULT_REVALIDATE_SECONDS,
  };
}

/**
 * Fetch and resolve the active configuration.
 *
 * Wrapped in `cache()` so every server component on a page shares ONE resolution per request — the
 * layout, the page, the footer and the regulatory notice cannot disagree about which offering is live.
 * The underlying fetch is cached with ISR and invalidated by the `/api/revalidate` webhook, so a
 * publication takes effect without waiting out the TTL.
 */
export const getWebsiteConfig = cache(async (): Promise<ResolvedWebsiteConfig> => {
  const base = apiUrl();
  if (!base) {
    return offConfig('REHABSYNC_API_URL is not configured.');
  }

  try {
    const res = await fetch(`${base}/api/v1/public/website-config`, {
      // ISR: the tag lets the revalidation webhook invalidate precisely this fetch.
      next: { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: ['website-config'] },
      signal: AbortSignal.timeout(CONFIG_FETCH_TIMEOUT_MS),
    });
    if (!res.ok) {
      return offConfig(`Configuration endpoint returned ${res.status}.`);
    }
    const parsed = parseConfig(await res.json());
    if (!parsed) {
      return offConfig('Configuration payload was missing required fields or failed validation.');
    }

    return {
      profile: parsed.profile,
      contentRevision: parsed.contentRevision,
      regulatoryStatus: parsed.regulatoryStatus,
      content: offeringProfile(parsed.profile),
      source: 'api',
    };
  } catch (error) {
    return offConfig(
      `Configuration fetch failed: ${error instanceof Error ? error.message : 'unknown error'}`,
    );
  }
});

// ── Signed preview and revalidation ─────────────────────────────────────────
// Token and signature verification live in `./preview-token`, which is `server-only` because it
// imports `node:crypto`. They are deliberately NOT re-exported here: this module is reachable from
// client components (via the route guard and the shared types), and re-exporting would drag Node
// crypto into the browser bundle. Server callers import from `./preview-token` directly.
