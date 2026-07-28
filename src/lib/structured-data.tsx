import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from './site';
import { allowedIn } from './profiles/types';
import type { WebsiteOfferingProfile } from './profiles/types';

const JSON_LD_ESCAPES: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

function serializeJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (char) => JSON_LD_ESCAPES[char] ?? char);
}

/**
 * Renders a JSON-LD <script>. Structured data is one of the strongest signals
 * for both Google rich results and AI search engines (ChatGPT, Perplexity,
 * Google AI Overviews), which parse schema.org to understand a site.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export const organizationSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  description: SITE_DESCRIPTION,
  // Add `sameAs` (social profiles) and a `contactPoint` here once the official
  // accounts and production domain exist — omitted now to avoid asserting
  // identifiers we don't yet own.
};

export const websiteSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
};

/**
 * Product structured data built from the ACTIVE offering profile.
 *
 * `featureList` and `applicationCategory` come from the profile, so the machine-readable description
 * search engines and AI answer engines read never advertises a capability the published offering does
 * not include. `aggregateRating` is emitted only when the profile carries one WITH an approved
 * evidence source — the previous hard-coded 4.9 / 128 figure had none and was removed.
 */
export function softwareApplicationSchemaFor(
  profile: WebsiteOfferingProfile,
): Record<string, unknown> {
  const features = profile.structuredData.featureList
    .filter((entry) => allowedIn(entry.minProfile, profile.profile))
    .map((entry) => entry.text);

  const rating = profile.structuredData.aggregateRating;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: profile.structuredData.applicationCategory,
    operatingSystem: 'Web, iOS, Android',
    url: SITE_URL,
    description: profile.seo.description,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'GBP',
      description: 'Free demo and trial available; subscription plans for clinics.',
    },
    featureList: features,
    ...(rating?.evidenceSource
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: rating.ratingValue,
            ratingCount: rating.ratingCount,
          },
        }
      : {}),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}/${item.path}` : SITE_URL,
    })),
  };
}

export function faqSchema(
  items: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
