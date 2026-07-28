/**
 * Canonical site metadata shared by the SEO surfaces (robots, sitemap,
 * metadataBase, structured data, llms.txt).
 *
 * Resolution order:
 *   1. REHABSYNC_SITE_URL — the canonical marketing domain.
 *   2. VERCEL_PROJECT_PRODUCTION_URL — the stable Vercel production host.
 *   3. the current Vercel deployment fallback.
 */
function resolveSiteUrl(): string {
  const explicit = process.env['REHABSYNC_SITE_URL'];
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelProduction = process.env['VERCEL_PROJECT_PRODUCTION_URL'];
  if (vercelProduction) return `https://${vercelProduction}`;

  return 'https://therehabsync.com';
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = 'RehabSync';

/** Neutral fallback tagline. Real per-profile copy lives in the offering manifests. */
export const SITE_TAGLINE = 'Physiotherapy & Rehabilitation Software';

/**
 * Neutral fallback description used only where no profile is resolved (e.g. the root layout shell).
 * Deliberately claims nothing clinical: the active profile's `seo.description` supplies the real copy
 * for every public page, so this must be safe in the most restrictive offering.
 */
export const SITE_DESCRIPTION =
  'RehabSync is software for physiotherapy and rehabilitation teams, covering scheduling, patient records, billing, secure messaging and clinic operations.';

/**
 * Public marketing routes that belong in the sitemap and may be indexed.
 * Deliberately excludes the admin console, the authenticated app, and auth
 * pages. `priority` and `changeFrequency` tune crawl emphasis.
 */
/**
 * Crawl-emphasis hints per route path (path without a leading slash; '' is the homepage).
 *
 * Which routes actually appear in the sitemap is decided by the ACTIVE offering profile — see
 * `src/app/sitemap.ts`. This table only tunes priority and change frequency for routes that are
 * published, so a profile can never advertise a page it does not offer.
 */
const ROUTE_PRIORITY: Record<string, { priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }> = {
  '': { priority: 1.0, changeFrequency: 'weekly' },
  features: { priority: 0.9, changeFrequency: 'weekly' },
  solutions: { priority: 0.9, changeFrequency: 'weekly' },
  pricing: { priority: 0.9, changeFrequency: 'weekly' },
  faq: { priority: 0.8, changeFrequency: 'monthly' },
  demo: { priority: 0.8, changeFrequency: 'monthly' },
  blog: { priority: 0.8, changeFrequency: 'daily' },
  about: { priority: 0.7, changeFrequency: 'monthly' },
  testimonials: { priority: 0.7, changeFrequency: 'monthly' },
  security: { priority: 0.6, changeFrequency: 'monthly' },
  accessibility: { priority: 0.5, changeFrequency: 'yearly' },
  privacy: { priority: 0.3, changeFrequency: 'yearly' },
  terms: { priority: 0.3, changeFrequency: 'yearly' },
  cookies: { priority: 0.3, changeFrequency: 'yearly' },
  eula: { priority: 0.3, changeFrequency: 'yearly' },
};

export function routePriority(path: string): {
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
} {
  return ROUTE_PRIORITY[path] ?? { priority: 0.5, changeFrequency: 'monthly' };
}

/** App and API prefixes that must never be indexed if they are reached through a stale link. */
export const DISALLOWED_PATHS = [
  '/admin',
  // The signed admin preview route shows unpublished content and must never be indexed.
  '/website-preview',
  '/api/',
  '/login',
  '/register',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/dashboard',
  '/client/',
  '/consultant/',
  '/patients',
  '/scheduling',
  '/appointments',
  '/triage',
  '/chat',
  '/team-chat',
  '/kinetix',
  '/clinics',
  '/consultants',
  '/users',
  '/profile',
  '/settings',
  '/notifications',
  '/resources',
  '/services',
  '/outcomes',
  '/safety',
  '/integrations',
  '/knowledgebase',
  '/support',
  '/feedback',
  '/onboarding',
  '/call',
  '/health',
];

/**
 * AI / LLM search crawlers we explicitly welcome on the public marketing site
 * (for visibility in AI answers) while still keeping them out of the console.
 */
export const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'cohere-ai',
];
