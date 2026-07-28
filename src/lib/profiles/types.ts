/**
 * The public website's curated offering profiles.
 *
 * The website presents ONE of three reviewed content manifests — `off`, `partial` or `full` (the
 * platform calls the third `on`). The active profile is chosen by the RehabSync API's sanitised public
 * configuration endpoint, never by a query string, cookie or localStorage value.
 *
 * Content is data, not scattered conditionals: one shared layout renders whichever manifest is
 * active. Every claim, screenshot, FAQ, CTA and pricing bullet declares the minimum profile it is
 * permitted in, so a full-mode claim cannot leak into off or partial copy.
 *
 * All copy is UK English. Nothing in any profile asserts MHRA approval, certification, registration
 * or exemption from medical-device regulation.
 */

export const WEBSITE_PROFILES = ['off', 'partial', 'on'] as const;
export type WebsiteProfile = (typeof WEBSITE_PROFILES)[number];

export function isWebsiteProfile(value: unknown): value is WebsiteProfile {
  return typeof value === 'string' && (WEBSITE_PROFILES as readonly string[]).includes(value);
}

/** Ordering used for `minProfile` comparisons: off ⊂ partial ⊂ full. */
const PROFILE_RANK: Record<WebsiteProfile, number> = { off: 0, partial: 1, on: 2 };

/** May content declaring `minProfile` appear in `profile`? */
export function allowedIn(minProfile: WebsiteProfile, profile: WebsiteProfile): boolean {
  return PROFILE_RANK[profile] >= PROFILE_RANK[minProfile];
}

/** Anything gated by profile carries this. */
export interface ProfileGated {
  /** The least-permissive profile in which this item may be shown. */
  minProfile: WebsiteProfile;
  /**
   * The canonical SaMD feature key(s) this item's claim depends on, matching
   * `WEBSITE_CLAIM_MAPPINGS` in the platform's `@rs/types`. Empty for non-clinical claims.
   */
  claimId?: string;
}

export interface HeroContent {
  /** Small label above the headline. */
  label: string;
  /** Plain-text headline. Rendered with an emphasised trailing fragment. */
  headline: string;
  /** The emphasised fragment inside the headline, which must be a substring of it. */
  headlineEmphasis: string;
  subheadline: string;
  /** Short reassurance points beneath the CTAs. */
  points: string[];
}

export interface CallToAction {
  label: string;
  href: string;
  /** `app` links resolve against the authenticated product URL; `site` links stay on this site. */
  target: 'site' | 'app';
}

export interface AudienceContent extends ProfileGated {
  title: string;
  description: string;
  benefits: string[];
}

export interface SolutionContent extends ProfileGated {
  title: string;
  description: string;
  capabilities: string[];
}

export interface FeatureContent extends ProfileGated {
  title: string;
  description: string;
  items: string[];
}

/** One row of the plan comparison. Monetary values never appear here. */
export interface FeatureComparisonRow extends ProfileGated {
  /** Row label, worded for the profile (e.g. "Manual plan builder" vs "AI treatment planning"). */
  label: string;
  /** Whether each plan includes the row. Keys must match `pricingPresentation.planOrder`. */
  availability: Record<string, boolean | string>;
}

/**
 * Pricing PRESENTATION only. Monetary amounts come from the canonical pricing source
 * (`src/lib/pricing.ts`, itself fed by the platform's plan definitions) and are never duplicated per
 * profile. A profile may change feature availability, wording, comparison rows, labels and CTAs — it
 * must not change prices or billing entitlements.
 */
export interface PricingPresentation {
  heading: string;
  subheading: string;
  /** Plan keys, in display order. Must match the canonical pricing source. */
  planOrder: string[];
  /** Per-plan feature bullets for this profile, keyed by plan key. */
  planFeatures: Record<string, ProfileGatedBullet[]>;
  /** Per-plan audience line for this profile. */
  planAudience: Record<string, string>;
  comparison: FeatureComparisonRow[];
  faqs: FaqItem[];
  /** Optional roadmap note. Must clearly mark anything unavailable. */
  roadmapNote?: string;
}

export interface ProfileGatedBullet extends ProfileGated {
  text: string;
}

export interface ScreenshotContent extends ProfileGated {
  src: string;
  alt: string;
  caption?: string;
}

export interface TestimonialContent extends ProfileGated {
  quote: string;
  attribution: string;
  /** Where the claim is evidenced. Required — an unevidenced testimonial is not published. */
  evidenceSource: string;
}

export interface FaqItem extends ProfileGated {
  category: string;
  question: string;
  answer: string;
}

/**
 * A numerical performance claim stated as FACT. Only publishable with an approved evidence source, so
 * a statistic cannot appear in any profile by being typed into a component.
 */
export interface EvidencedMetric extends ProfileGated {
  value: string;
  label: string;
  /** Approved evidence source. Required. */
  evidenceSource: string;
}

/**
 * An outcome the product is DESIGNED to achieve, stated as a goal rather than a measured result.
 *
 * This is a deliberately separate type from `EvidencedMetric` so the two can never be rendered the
 * same way or mistaken for one another. A goal is honest marketing when — and only when — the reader
 * cannot mistake it for evidence:
 *
 *   • It is rendered in its own section, under an explicit "what we are working towards" heading,
 *     with a visible per-item goal label. It never sits in the metric rail beside measured figures.
 *   • It carries `basis` — what the target is derived from — which is rendered, not just stored.
 *     A number with no stated basis is not a goal, it is a guess wearing a goal's clothes.
 *   • It is excluded from structured data entirely. JSON-LD has no way to express aspiration, so a
 *     goal placed there would be read by search and AI engines as a factual claim.
 *
 * Clinical-outcome goals (adherence, recovery, risk) additionally require the capability to exist in
 * the active profile, via `minProfile` — promising an outcome the software cannot influence is not a
 * goal either.
 */
export interface ImpactGoal extends ProfileGated {
  /** What is being targeted, e.g. "Clinician time returned". */
  metric: string;
  /**
   * The target itself. May be numeric ("4+ hours per week") or directional ("Materially less evening
   * admin"). Numeric targets are held to the same evidence-of-derivation standard as any figure.
   */
  target: string;
  /** One sentence on what the goal means in practice. */
  description: string;
  /**
   * Where the target comes from — a design brief, a benchmark, a pilot observation. Rendered on the
   * page. Required: a target nobody can trace is not publishable.
   */
  basis: string;
  /** Optional timeframe, e.g. "per clinician, per week". */
  horizon?: string;
}

export interface SeoContent {
  title: string;
  titleTemplate: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    imageAlt: string;
  };
  /** Per-route metadata overrides, keyed by route path without a leading slash ('' = home). */
  routes: Record<string, { title: string; description: string }>;
}

export interface StructuredDataContent {
  /** schema.org `applicationCategory`. */
  applicationCategory: string;
  /** `featureList` entries, gated so full-only capabilities never appear in off or partial JSON-LD. */
  featureList: ProfileGatedBullet[];
  /**
   * Aggregate rating, published only with an approved evidence source. Deliberately optional and
   * omitted in every profile until real, attributable review data exists.
   */
  aggregateRating?: { ratingValue: string; ratingCount: string; evidenceSource: string };
}

export interface RouteContent {
  /** Route path without a leading slash; '' is the homepage. */
  path: string;
  /** Page-level heading and intro for this profile. */
  heading: string;
  intro: string;
  /** Whether the route is present in this profile's sitemap. */
  indexable: boolean;
}

/**
 * A complete curated profile. Every field is required (except the two deliberately-optional evidence
 * carriers), so an incomplete manifest fails validation rather than rendering a half-built page.
 */
export interface WebsiteOfferingProfile {
  profile: WebsiteProfile;
  displayName: string;
  positioning: string;
  hero: HeroContent;
  primaryCTA: CallToAction;
  secondaryCTA: CallToAction;
  audiences: AudienceContent[];
  solutions: SolutionContent[];
  features: FeatureContent[];
  featureComparison: FeatureComparisonRow[];
  pricingPresentation: PricingPresentation;
  screenshots: ScreenshotContent[];
  testimonials: TestimonialContent[];
  /** Measured facts. Each needs an approved evidence source. */
  metrics: EvidencedMetric[];
  /** Design goals, rendered separately and never as evidence. May be empty. */
  impactGoals: ImpactGoal[];
  faqs: FaqItem[];
  /** The on-page regulatory notice. Controlled wording; never a compliance claim. */
  regulatoryNotice: string;
  footerNotice: string;
  seo: SeoContent;
  structuredData: StructuredDataContent;
  routes: RouteContent[];
  contentRevision: string;
}

/** Filter any gated collection down to what the active profile permits. */
export function visibleIn<T extends ProfileGated>(items: T[], profile: WebsiteProfile): T[] {
  return items.filter((item) => allowedIn(item.minProfile, profile));
}
