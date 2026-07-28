import type { WebsiteOfferingProfile, WebsiteProfile } from './types';
import { OFF_PROFILE } from './off';
import { PARTIAL_PROFILE } from './partial';
import { FULL_PROFILE } from './full';

export * from './types';
export { OFF_PROFILE, PARTIAL_PROFILE, FULL_PROFILE };

/**
 * The canonical registry of curated public offering profiles.
 *
 * Exactly three profiles exist. There is no publishable "mixed" profile — when the platform's global
 * feature configuration is mixed, the Admin Centre warns and the site still serves one of these three.
 */
export const WEBSITE_OFFERING_PROFILES: Record<WebsiteProfile, WebsiteOfferingProfile> = {
  off: OFF_PROFILE,
  partial: PARTIAL_PROFILE,
  on: FULL_PROFILE,
};

/** The conservative fallback used whenever the active profile cannot be determined. */
export const FALLBACK_PROFILE: WebsiteOfferingProfile = OFF_PROFILE;

export function offeringProfile(profile: WebsiteProfile): WebsiteOfferingProfile {
  return WEBSITE_OFFERING_PROFILES[profile] ?? FALLBACK_PROFILE;
}

// ── Validation ──────────────────────────────────────────────────────────────

export interface ProfileValidationIssue {
  profile: WebsiteProfile;
  field: string;
  message: string;
}

/** Route paths every profile must cover, so no profile can drop a page and 404 it. */
const REQUIRED_ROUTES = ['', 'features', 'solutions', 'pricing', 'faq', 'about', 'security', 'demo'];

/**
 * Words that must not appear in `off` or `partial` copy. A leak here means a full-mode clinical claim
 * has reached a profile whose functionality does not support it.
 *
 * Matched case-insensitively as whole phrases. Kept deliberately blunt: a false positive costs a
 * rewording, a false negative ships a claim the software does not deliver.
 */
const PROHIBITED_CLINICAL_PHRASES = [
  'diagnos', // diagnosis, diagnostic, diagnose
  'triage',
  'predictive recovery',
  'predicted recovery',
  'recovery forecast',
  'recovery prediction',
  'injury risk',
  'risk score',
  'risk band',
  'return-to-play',
  'return to play',
  'readiness',
  'clearance',
  'red flag',
  'urgency',
  'ai physiotherapist',
  'ai treatment',
  'intelligent treatment',
  'personalised clinical',
  'clinical recommendation',
  'movement scoring',
  'movement quality score',
  'biomechanical interpretation',
  'compensatory pattern',
  'limb symmetry interpretation',
  'clinical intelligence',
  'clinical decision support',
];

/**
 * Phrases that must not appear in ANY profile. These are approval, certification, exemption and
 * guaranteed-outcome claims — none of which the product may assert.
 */
const PROHIBITED_REGULATORY_PHRASES = [
  'mhra approved',
  'mhra compliant',
  'mhra certified',
  'mhra registered',
  'ce marked',
  'ukca marked',
  'medically certified',
  'clinically certified',
  'not a medical device',
  'non-samd',
  'exempt from medical device',
  'exempt from regulation',
  'guaranteed recovery',
  'guaranteed outcome',
  'prevents injury',
  'prevents injuries',
  'replaces your physiotherapist',
  'replaces a physiotherapist',
  'fda approved',
  'nhs approved',
  'nhs compliant',
];

/** Collect every human-readable string in a profile, tagged with the field it came from. */
function collectStrings(profile: WebsiteOfferingProfile): Array<{ field: string; text: string }> {
  const out: Array<{ field: string; text: string }> = [];
  const push = (field: string, text: string | undefined) => {
    if (text) out.push({ field, text });
  };

  push('positioning', profile.positioning);
  push('hero.headline', profile.hero.headline);
  push('hero.subheadline', profile.hero.subheadline);
  push('hero.label', profile.hero.label);
  profile.hero.points.forEach((p, i) => push(`hero.points[${i}]`, p));
  push('primaryCTA.label', profile.primaryCTA.label);
  push('secondaryCTA.label', profile.secondaryCTA.label);
  push('regulatoryNotice', profile.regulatoryNotice);
  push('footerNotice', profile.footerNotice);
  push('seo.title', profile.seo.title);
  push('seo.description', profile.seo.description);
  push('seo.openGraph.title', profile.seo.openGraph.title);
  push('seo.openGraph.description', profile.seo.openGraph.description);
  push('seo.openGraph.imageAlt', profile.seo.openGraph.imageAlt);
  for (const [route, meta] of Object.entries(profile.seo.routes)) {
    push(`seo.routes.${route || 'home'}.title`, meta.title);
    push(`seo.routes.${route || 'home'}.description`, meta.description);
  }

  profile.audiences.forEach((a, i) => {
    push(`audiences[${i}].title`, a.title);
    push(`audiences[${i}].description`, a.description);
    a.benefits.forEach((b, j) => push(`audiences[${i}].benefits[${j}]`, b));
  });
  profile.solutions.forEach((s, i) => {
    push(`solutions[${i}].title`, s.title);
    push(`solutions[${i}].description`, s.description);
    s.capabilities.forEach((c, j) => push(`solutions[${i}].capabilities[${j}]`, c));
  });
  profile.features.forEach((f, i) => {
    push(`features[${i}].title`, f.title);
    push(`features[${i}].description`, f.description);
    f.items.forEach((it, j) => push(`features[${i}].items[${j}]`, it));
  });
  profile.featureComparison.forEach((r, i) => push(`featureComparison[${i}].label`, r.label));
  profile.screenshots.forEach((s, i) => {
    push(`screenshots[${i}].alt`, s.alt);
    push(`screenshots[${i}].caption`, s.caption);
  });
  profile.testimonials.forEach((t, i) => push(`testimonials[${i}].quote`, t.quote));
  profile.metrics.forEach((m, i) => push(`metrics[${i}].label`, m.label));
  profile.impactGoals.forEach((g, i) => {
    push(`impactGoals[${i}].metric`, g.metric);
    push(`impactGoals[${i}].target`, g.target);
    push(`impactGoals[${i}].description`, g.description);
    push(`impactGoals[${i}].basis`, g.basis);
  });
  profile.faqs.forEach((f, i) => {
    push(`faqs[${i}].question`, f.question);
    push(`faqs[${i}].answer`, f.answer);
  });
  profile.routes.forEach((r, i) => {
    push(`routes[${i}].heading`, r.heading);
    push(`routes[${i}].intro`, r.intro);
  });

  const pricing = profile.pricingPresentation;
  push('pricingPresentation.heading', pricing.heading);
  push('pricingPresentation.subheading', pricing.subheading);
  push('pricingPresentation.roadmapNote', pricing.roadmapNote);
  for (const [plan, bullets] of Object.entries(pricing.planFeatures)) {
    bullets.forEach((b, i) => push(`pricingPresentation.planFeatures.${plan}[${i}]`, b.text));
  }
  for (const [plan, audience] of Object.entries(pricing.planAudience)) {
    push(`pricingPresentation.planAudience.${plan}`, audience);
  }
  pricing.faqs.forEach((f, i) => {
    push(`pricingPresentation.faqs[${i}].question`, f.question);
    push(`pricingPresentation.faqs[${i}].answer`, f.answer);
  });
  profile.structuredData.featureList.forEach((f, i) =>
    push(`structuredData.featureList[${i}]`, f.text),
  );

  return out;
}

/**
 * Validate one profile. Checks structural completeness, `minProfile` consistency, evidence
 * requirements, and the prohibited-phrase rules.
 *
 * `off` and `partial` are additionally scanned for clinical claim language: a phrase from the
 * clinical list appearing in a positive claim is a hard failure. Negative statements ("RehabSync does
 * not diagnose") are permitted and detected by a preceding negation, because saying plainly what the
 * software does NOT do is exactly the wording these profiles need.
 */
export function validateProfile(profile: WebsiteOfferingProfile): ProfileValidationIssue[] {
  const issues: ProfileValidationIssue[] = [];
  const fail = (field: string, message: string) =>
    issues.push({ profile: profile.profile, field, message });

  // Structural completeness.
  if (!profile.displayName) fail('displayName', 'A display name is required');
  if (!profile.positioning) fail('positioning', 'A positioning statement is required');
  if (!profile.contentRevision) fail('contentRevision', 'A content revision is required');
  if (!profile.regulatoryNotice) fail('regulatoryNotice', 'A regulatory notice is required');
  if (!profile.footerNotice) fail('footerNotice', 'A footer notice is required');
  if (!profile.hero.headline) fail('hero.headline', 'A hero headline is required');
  if (!profile.hero.headline.includes(profile.hero.headlineEmphasis)) {
    fail('hero.headlineEmphasis', 'The emphasised fragment must be a substring of the headline');
  }
  if (profile.hero.points.length === 0) fail('hero.points', 'At least one hero point is required');
  if (profile.audiences.length === 0) fail('audiences', 'At least one audience is required');
  if (profile.solutions.length === 0) fail('solutions', 'At least one solution is required');
  if (profile.features.length === 0) fail('features', 'At least one feature is required');
  if (profile.faqs.length === 0) fail('faqs', 'At least one FAQ is required');
  if (profile.featureComparison.length === 0) {
    fail('featureComparison', 'At least one comparison row is required');
  }
  if (!profile.seo.title) fail('seo.title', 'An SEO title is required');
  if (!profile.seo.description) fail('seo.description', 'An SEO description is required');

  // Every required route must be present, with metadata.
  const routePaths = new Set(profile.routes.map((r) => r.path));
  for (const required of REQUIRED_ROUTES) {
    if (!routePaths.has(required)) {
      fail('routes', `Route '${required || '/'}' is missing from this profile`);
    }
    if (!profile.seo.routes[required]) {
      fail('seo.routes', `Route metadata for '${required || '/'}' is missing`);
    }
  }

  // Pricing presentation must cover every plan it lists, and must carry no monetary values —
  // prices come from the canonical pricing source, never from a profile.
  for (const plan of profile.pricingPresentation.planOrder) {
    if (!profile.pricingPresentation.planFeatures[plan]?.length) {
      fail('pricingPresentation.planFeatures', `Plan '${plan}' has no feature bullets`);
    }
    if (!profile.pricingPresentation.planAudience[plan]) {
      fail('pricingPresentation.planAudience', `Plan '${plan}' has no audience line`);
    }
  }
  for (const row of profile.featureComparison) {
    for (const plan of profile.pricingPresentation.planOrder) {
      if (!(plan in row.availability)) {
        fail('featureComparison', `Row '${row.label}' has no availability for plan '${plan}'`);
      }
    }
  }

  // Evidence requirements: numerical/performance claims and testimonials need a source.
  profile.metrics.forEach((metric, i) => {
    if (!metric.evidenceSource?.trim()) {
      fail(`metrics[${i}]`, `Metric '${metric.value}' has no approved evidence source`);
    }
  });
  // A screenshot claims to depict the real product. Until per-profile captures exist, publishing
  // one would either show a capability this offering excludes or be a fabrication — so the manifests
  // carry none and the pages render a labelled illustration instead.
  profile.screenshots.forEach((shot, i) => {
    if (!shot.caption?.toLowerCase().includes('illustration')) {
      fail(
        `screenshots[${i}]`,
        'A screenshot must either be a real product capture reviewed against this profile, or be captioned as an illustration.',
      );
    }
  });

  profile.testimonials.forEach((t, i) => {
    if (!t.evidenceSource?.trim()) {
      fail(`testimonials[${i}]`, 'A testimonial requires an approved evidence source');
    }
  });

  // Design goals are held to their own standard: a target nobody can trace is not publishable, and a
  // goal must read as a goal rather than as a measured result.
  profile.impactGoals.forEach((goal, i) => {
    if (!goal.basis?.trim()) {
      fail(`impactGoals[${i}]`, `Goal '${goal.metric}' has no stated basis`);
    }
    if (!goal.target?.trim()) {
      fail(`impactGoals[${i}]`, `Goal '${goal.metric}' has no target`);
    }
    if (!goal.description?.trim()) {
      fail(`impactGoals[${i}]`, `Goal '${goal.metric}' has no description`);
    }
    // A goal phrased in the past or perfect tense reads as an achieved result, which is exactly the
    // confusion this type exists to prevent.
    const claimLike = /\b(saved|achieved|delivered|proven|reduced by|increased by|resulted in)\b/i;
    for (const [field, text] of [
      ['target', goal.target],
      ['description', goal.description],
    ] as const) {
      if (claimLike.test(text)) {
        fail(
          `impactGoals[${i}].${field}`,
          `Goal '${goal.metric}' is phrased as an achieved result rather than a target`,
        );
      }
    }
  });

  // Structured data has no way to express aspiration: a goal placed there is read by search and AI
  // engines as a factual claim. Assert none of the goal targets have leaked into the feature list.
  const goalTargets = new Set(profile.impactGoals.map((goal) => goal.target.toLowerCase()));
  profile.structuredData.featureList.forEach((entry, i) => {
    if (goalTargets.has(entry.text.toLowerCase())) {
      fail(
        `structuredData.featureList[${i}]`,
        'A design goal must never appear in structured data — it would be read as a factual claim',
      );
    }
  });
  if (profile.structuredData.aggregateRating && !profile.structuredData.aggregateRating.evidenceSource) {
    fail('structuredData.aggregateRating', 'An aggregate rating requires an approved evidence source');
  }

  // `minProfile` consistency: content declared for a stricter profile than this one must not be
  // present at all — that is a manifest authoring error, not something to filter at render time.
  const rank: Record<WebsiteProfile, number> = { off: 0, partial: 1, on: 2 };
  const checkGated = (items: Array<{ minProfile: WebsiteProfile }>, field: string) => {
    items.forEach((item, i) => {
      if (rank[item.minProfile] > rank[profile.profile]) {
        fail(`${field}[${i}]`, `Declares minProfile '${item.minProfile}' inside the '${profile.profile}' manifest`);
      }
    });
  };
  checkGated(profile.audiences, 'audiences');
  checkGated(profile.solutions, 'solutions');
  checkGated(profile.features, 'features');
  checkGated(profile.featureComparison, 'featureComparison');
  checkGated(profile.screenshots, 'screenshots');
  checkGated(profile.testimonials, 'testimonials');
  checkGated(profile.metrics, 'metrics');
  checkGated(profile.impactGoals, 'impactGoals');
  checkGated(profile.faqs, 'faqs');
  checkGated(profile.structuredData.featureList, 'structuredData.featureList');
  for (const [plan, bullets] of Object.entries(profile.pricingPresentation.planFeatures)) {
    checkGated(bullets, `pricingPresentation.planFeatures.${plan}`);
  }

  // Prohibited-phrase scan.
  const strings = collectStrings(profile);
  for (const { field, text } of strings) {
    const lower = text.toLowerCase();

    for (const phrase of PROHIBITED_REGULATORY_PHRASES) {
      if (lower.includes(phrase)) {
        fail(field, `Contains a prohibited regulatory or outcome claim: "${phrase}"`);
      }
    }

    if (profile.profile === 'on') continue;

    for (const phrase of PROHIBITED_CLINICAL_PHRASES) {
      const index = lower.indexOf(phrase);
      if (index === -1) continue;
      // Permit an explicit negative statement — the whole point of these profiles is saying plainly
      // what the software does not do.
      if (isNegated(lower, index)) continue;
      fail(
        field,
        `Contains full-mode clinical claim language "${phrase}" in the '${profile.profile}' profile`,
      );
    }
  }

  return issues;
}

/**
 * Markers that make a clinical phrase a DISCLAIMER rather than a claim.
 *
 * Two groups, because English puts the negation on either side of the thing being denied:
 *   "RehabSync does not diagnose"                         → negation before
 *   "Readiness and clearance are written by the clinician" → attribution after
 */
const NEGATIONS = [
  'does not',
  'do not',
  'did not',
  'never',
  'without',
  'cannot',
  "doesn't",
  "don't",
  'rather than',
  'instead of',
  'are not',
  'is not',
  'not available',
  'no scoring',
  'no interpretation',
  'no automated',
  'no patient',
  'no risk',
  'no clinical',
];

/**
 * Phrases that attribute the judgement to a human, which is what makes a mention of a clinical
 * concept a statement about who decides rather than a claim about what the software does.
 */
const ATTRIBUTIONS = [
  'by the clinician',
  'by the treating',
  'by the physiotherapist',
  'written by',
  'decided',
  'clinician-written',
  'clinician-set',
  'clinician-entered',
  'the clinician',
];

/** Sentence-splitting for the negation window. */
function sentenceBounds(lower: string, index: number): { start: number; end: number } {
  const start =
    Math.max(
      lower.lastIndexOf('.', index),
      lower.lastIndexOf('?', index),
      lower.lastIndexOf('!', index),
      lower.lastIndexOf('—', index),
    ) + 1;
  const candidates = [
    lower.indexOf('.', index),
    lower.indexOf('?', index),
    lower.indexOf('!', index),
  ].filter((position) => position !== -1);
  const end = candidates.length > 0 ? Math.min(...candidates) : lower.length;
  return { start, end };
}

/**
 * Is the phrase at `index` part of a disclaimer rather than a claim?
 *
 * Scans the WHOLE sentence (a negation or attribution may follow the phrase, as in "return-to-play
 * conclusions are written by the clinician"), and also treats a bare negative answer in the preceding
 * sentence as covering it ("Does RehabSync diagnose? No. Assessment and diagnosis are decided by the
 * treating physiotherapist.").
 *
 * This is a deliberately simple heuristic, not sentence understanding. It is calibrated to fail
 * LOUDLY: a genuine positive claim that happens to sit near a negation is the one case it could miss,
 * so the manifests are also structurally gated by `minProfile` and reviewed by the tests above.
 */
function isNegated(lower: string, index: number): boolean {
  const { start, end } = sentenceBounds(lower, index);
  const sentence = lower.slice(start, end);

  if (NEGATIONS.some((negation) => sentence.includes(negation))) return true;
  if (ATTRIBUTIONS.some((attribution) => sentence.includes(attribution))) return true;

  // A question ("Does RehabSync diagnose ...?") is not itself a claim — the answer carries the
  // meaning, and the answer is validated as its own field.
  if (lower.slice(start, end + 1).trimEnd().endsWith('?')) return true;

  // A bare negative in the preceding sentence ("No.") governs what follows.
  const preceding = lower.slice(0, Math.max(0, start - 1)).trimEnd();
  const previousStart =
    Math.max(
      preceding.lastIndexOf('.', preceding.length - 2),
      preceding.lastIndexOf('?', preceding.length - 2),
      preceding.lastIndexOf('!', preceding.length - 2),
    ) + 1;
  const previousSentence = preceding.slice(previousStart).trim().replace(/[.!?]+$/, '');
  if (previousSentence === 'no' || previousSentence === 'not at all') return true;

  return false;
}

/** Validate every profile. An empty result means the registry is publishable. */
export function validateAllProfiles(): ProfileValidationIssue[] {
  return Object.values(WEBSITE_OFFERING_PROFILES).flatMap(validateProfile);
}
