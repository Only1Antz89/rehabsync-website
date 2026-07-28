import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  WEBSITE_OFFERING_PROFILES,
  FALLBACK_PROFILE,
  offeringProfile,
  validateProfile,
  validateAllProfiles,
} from './index';
import { allowedIn, visibleIn } from './types';
import type { WebsiteProfile } from './types';
import { PUBLIC_PLANS, annualMonthly, annualSaving, entryPrice } from '../pricing';

/**
 * Content-audit tests for the curated public offering profiles.
 *
 * These are the guard rails that stop a clinical claim leaking into a profile whose functionality does
 * not support it, and stop any profile asserting approval, certification or a guaranteed outcome.
 * Run with `pnpm test`.
 */

test('every profile passes schema and content validation', () => {
  const issues = validateAllProfiles();
  assert.deepEqual(
    issues,
    [],
    `Profile validation failed:\n${issues.map((i) => `  [${i.profile}] ${i.field}: ${i.message}`).join('\n')}`,
  );
});

test('the registry holds exactly the three curated profiles', () => {
  assert.deepEqual(Object.keys(WEBSITE_OFFERING_PROFILES).sort(), ['off', 'on', 'partial']);
  for (const [key, profile] of Object.entries(WEBSITE_OFFERING_PROFILES)) {
    assert.equal(profile.profile, key, `manifest key '${key}' disagrees with its profile field`);
  }
});

test('an unknown profile falls back to off, never to a permissive one', () => {
  assert.equal(offeringProfile('nonsense' as WebsiteProfile).profile, 'off');
  assert.equal(FALLBACK_PROFILE.profile, 'off');
});

test('minProfile gating admits content in the right profiles only', () => {
  assert.equal(allowedIn('off', 'off'), true);
  assert.equal(allowedIn('off', 'partial'), true);
  assert.equal(allowedIn('off', 'on'), true);
  assert.equal(allowedIn('partial', 'off'), false);
  assert.equal(allowedIn('partial', 'partial'), true);
  assert.equal(allowedIn('partial', 'on'), true);
  assert.equal(allowedIn('on', 'off'), false);
  assert.equal(allowedIn('on', 'partial'), false);
  assert.equal(allowedIn('on', 'on'), true);
});

test('visibleIn filters a gated collection to the active profile', () => {
  const items = [
    { minProfile: 'off' as WebsiteProfile, id: 'a' },
    { minProfile: 'partial' as WebsiteProfile, id: 'b' },
    { minProfile: 'on' as WebsiteProfile, id: 'c' },
  ];
  assert.deepEqual(visibleIn(items, 'off').map((i) => i.id), ['a']);
  assert.deepEqual(visibleIn(items, 'partial').map((i) => i.id), ['a', 'b']);
  assert.deepEqual(visibleIn(items, 'on').map((i) => i.id), ['a', 'b', 'c']);
});

test('the off profile advertises no clinical interpretation capability', () => {
  const off = WEBSITE_OFFERING_PROFILES.off;
  // The validator already scans copy; this asserts the structural promise too — no item in the off
  // manifest may require a stricter profile.
  const everything = [
    ...off.features,
    ...off.solutions,
    ...off.audiences,
    ...off.featureComparison,
    ...off.faqs,
    ...off.metrics,
    ...off.screenshots,
    ...off.structuredData.featureList,
    ...Object.values(off.pricingPresentation.planFeatures).flat(),
  ];
  for (const item of everything) {
    assert.equal(item.minProfile, 'off', 'the off manifest must contain only off-profile content');
  }
});

test('the partial profile contains no full-only content and carries the cautionary notice', () => {
  const partial = WEBSITE_OFFERING_PROFILES.partial;
  const everything = [
    ...partial.features,
    ...partial.solutions,
    ...partial.audiences,
    ...partial.featureComparison,
    ...partial.faqs,
    ...partial.metrics,
    ...partial.structuredData.featureList,
    ...Object.values(partial.pricingPresentation.planFeatures).flat(),
  ];
  for (const item of everything) {
    assert.notEqual(item.minProfile, 'on', 'the partial manifest must not contain full-only content');
  }
  // The required wording: restricted form, possible obligations, and no approval claim.
  const notice = partial.regulatoryNotice.toLowerCase();
  assert.match(notice, /restricted/);
  assert.match(notice, /medical-device obligations/);
  assert.match(notice, /does not represent mhra approval/);
});

test('the off profile does not claim to be a health application in structured data', () => {
  // `applicationCategory` is a machine-readable claim like any other. In the off profile the software
  // performs no clinical function, so it must not present itself as a health application.
  assert.equal(WEBSITE_OFFERING_PROFILES.off.structuredData.applicationCategory, 'BusinessApplication');
  assert.equal(WEBSITE_OFFERING_PROFILES.partial.structuredData.applicationCategory, 'BusinessApplication');
  assert.equal(WEBSITE_OFFERING_PROFILES.on.structuredData.applicationCategory, 'HealthApplication');
});

test('no profile publishes an aggregate rating without an approved evidence source', () => {
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    const rating = profile.structuredData.aggregateRating;
    if (rating) {
      assert.ok(
        rating.evidenceSource?.trim(),
        `${profile.profile} publishes an aggregate rating with no evidence source`,
      );
    }
  }
});

test('every metric and testimonial in every profile carries an evidence source', () => {
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    for (const metric of profile.metrics) {
      assert.ok(
        metric.evidenceSource?.trim(),
        `${profile.profile} metric '${metric.value}' has no evidence source`,
      );
    }
    for (const testimonial of profile.testimonials) {
      assert.ok(
        testimonial.evidenceSource?.trim(),
        `${profile.profile} testimonial has no evidence source`,
      );
    }
  }
});

test('no profile duplicates a monetary value in its content manifest', () => {
  // Prices come from src/lib/pricing.ts alone. A £ or explicit GBP amount inside a manifest would be a
  // second source of truth that a profile switch could silently diverge from.
  //
  // "GBP 29" in the off/partial metric rail is the ONE deliberate exception: it is the advertised
  // entry price and is asserted below to match the canonical source.
  const priceLike = /£\s?\d/;
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    const bullets = Object.values(profile.pricingPresentation.planFeatures).flat();
    for (const bullet of bullets) {
      assert.doesNotMatch(
        bullet.text,
        priceLike,
        `${profile.profile} plan bullet duplicates a price: "${bullet.text}"`,
      );
    }
    for (const row of profile.featureComparison) {
      assert.doesNotMatch(
        row.label,
        priceLike,
        `${profile.profile} comparison row duplicates a price: "${row.label}"`,
      );
    }
  }
});

test('advertised entry price matches the canonical pricing source', () => {
  const advertised = Object.values(WEBSITE_OFFERING_PROFILES)
    .flatMap((profile) => profile.metrics)
    .filter((metric) => /GBP\s?\d/.test(metric.value));
  assert.ok(advertised.length > 0, 'expected at least one advertised entry price');
  for (const metric of advertised) {
    const amount = Number(metric.value.replace(/[^\d]/g, ''));
    assert.equal(
      amount,
      entryPrice(),
      `advertised entry price ${metric.value} does not match the canonical entry price ${entryPrice()}`,
    );
  }
});

test('every profile references only canonical plan keys', () => {
  const canonical = new Set(PUBLIC_PLANS.map((plan) => plan.key));
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    for (const key of profile.pricingPresentation.planOrder) {
      assert.ok(canonical.has(key), `${profile.profile} references unknown plan '${key}'`);
    }
    for (const row of profile.featureComparison) {
      for (const key of Object.keys(row.availability)) {
        assert.ok(
          canonical.has(key),
          `${profile.profile} comparison row '${row.label}' references unknown plan '${key}'`,
        );
      }
    }
  }
});

test('profiles do not alter canonical monetary values', () => {
  // The pricing helpers are profile-independent by construction; this pins the arithmetic so a
  // refactor cannot make a profile's presentation change what is charged.
  const starter = PUBLIC_PLANS.find((plan) => plan.key === 'starter')!;
  assert.equal(starter.monthly, 29);
  assert.equal(annualMonthly(starter), 23);
  assert.equal(annualSaving(starter), 72);
  const enterprise = PUBLIC_PLANS.find((plan) => plan.key === 'enterprise')!;
  assert.equal(enterprise.monthly, null);
  assert.equal(annualMonthly(enterprise), null);
  assert.equal(annualSaving(enterprise), 0);
});

test('every profile publishes the routes the shared layout needs', () => {
  const required = ['', 'features', 'solutions', 'pricing', 'faq', 'about', 'security', 'demo'];
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    const paths = new Set(profile.routes.map((route) => route.path));
    for (const route of required) {
      assert.ok(paths.has(route), `${profile.profile} is missing route '${route || '/'}'`);
      assert.ok(
        profile.seo.routes[route],
        `${profile.profile} is missing metadata for route '${route || '/'}'`,
      );
    }
  }
});

test('the off and partial profiles do not publish the resources/blog route', () => {
  // The current blog articles describe clinical AI capabilities those offerings do not include.
  for (const key of ['off', 'partial'] as const) {
    const paths = WEBSITE_OFFERING_PROFILES[key].routes.map((route) => route.path);
    assert.ok(!paths.includes('blog'), `${key} must not publish the blog route`);
  }
  assert.ok(WEBSITE_OFFERING_PROFILES.on.routes.some((route) => route.path === 'blog'));
});

test('a deliberately broken manifest is rejected by the validator', () => {
  // Proves the validator actually bites, rather than passing everything.
  const broken = {
    ...WEBSITE_OFFERING_PROFILES.off,
    hero: {
      ...WEBSITE_OFFERING_PROFILES.off.hero,
      subheadline: 'RehabSync provides AI triage and predictive recovery for every patient.',
    },
  };
  const issues = validateProfile(broken);
  assert.ok(issues.length > 0, 'the validator should reject full-mode claims in the off profile');
  assert.ok(
    issues.some((issue) => issue.field === 'hero.subheadline'),
    'the offending field should be identified',
  );
});

test('a prohibited regulatory claim is rejected in every profile, including full', () => {
  for (const key of ['off', 'partial', 'on'] as const) {
    const broken = {
      ...WEBSITE_OFFERING_PROFILES[key],
      footerNotice: 'RehabSync is MHRA approved and CE marked.',
    };
    const issues = validateProfile(broken);
    assert.ok(
      issues.some((issue) => issue.field === 'footerNotice'),
      `${key} should reject an approval claim`,
    );
  }
});

test('a negative statement about a clinical capability is permitted in off and partial', () => {
  // "RehabSync does not diagnose" must be publishable — saying plainly what the software does not do
  // is exactly the wording these profiles need.
  const withNegative = {
    ...WEBSITE_OFFERING_PROFILES.off,
    footerNotice:
      'RehabSync does not diagnose, predict recovery, assess injury risk or recommend treatment.',
  };
  const issues = validateProfile(withNegative).filter((i) => i.field === 'footerNotice');
  assert.deepEqual(issues, []);
});

// ── Design goals ────────────────────────────────────────────────────────────
// The whole point of `ImpactGoal` is that a target can never be mistaken for a measured result.
// These pin the properties that make that true.

test('every design goal states a traceable basis', () => {
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    for (const goal of profile.impactGoals) {
      assert.ok(
        goal.basis?.trim(),
        `${profile.profile} goal '${goal.metric}' has no basis — an untraceable target is not publishable`,
      );
      assert.ok(goal.target?.trim(), `${profile.profile} goal '${goal.metric}' has no target`);
      assert.ok(goal.description?.trim(), `${profile.profile} goal '${goal.metric}' has no description`);
    }
  }
});

test('no design goal is phrased as an achieved result', () => {
  const claimLike = /\b(saved|achieved|delivered|proven|reduced by|increased by|resulted in)\b/i;
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    for (const goal of profile.impactGoals) {
      assert.doesNotMatch(goal.target, claimLike, `${profile.profile} goal '${goal.metric}' target`);
      assert.doesNotMatch(
        goal.description,
        claimLike,
        `${profile.profile} goal '${goal.metric}' description`,
      );
    }
  }
});

test('design goals never appear in structured data', () => {
  // JSON-LD has no way to express aspiration; a goal placed there is read as a factual claim by
  // search and AI answer engines.
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    const featureText = new Set(
      profile.structuredData.featureList.map((entry) => entry.text.toLowerCase()),
    );
    for (const goal of profile.impactGoals) {
      assert.ok(
        !featureText.has(goal.target.toLowerCase()),
        `${profile.profile} leaks the goal '${goal.metric}' into structured data`,
      );
    }
  }
});

test('goals and measured metrics are separate collections', () => {
  // A goal must not also be published as a metric, where it would render as evidence.
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    const metricLabels = new Set(profile.metrics.map((m) => m.label.toLowerCase()));
    for (const goal of profile.impactGoals) {
      assert.ok(
        !metricLabels.has(goal.description.toLowerCase()),
        `${profile.profile} publishes goal '${goal.metric}' as a measured metric`,
      );
    }
  }
});

test('the off profile promises no clinical outcome goal', () => {
  // The software performs no clinical function in this profile, so a clinical-outcome target would be
  // a promise it cannot keep regardless of how it is framed.
  for (const goal of WEBSITE_OFFERING_PROFILES.off.impactGoals) {
    assert.equal(goal.minProfile, 'off', `off goal '${goal.metric}' requires a stricter profile`);
    assert.equal(
      goal.claimId,
      undefined,
      `off goal '${goal.metric}' is tied to a gated clinical claim`,
    );
  }
});

test('the partial profile promises no adherence, recovery or risk outcome', () => {
  // Partial mode does not interpret patient data, so it cannot target those numbers.
  const forbidden = /adherence|recovery|injury|risk|readiness/i;
  for (const goal of WEBSITE_OFFERING_PROFILES.partial.impactGoals) {
    assert.doesNotMatch(goal.metric, forbidden, `partial goal '${goal.metric}'`);
    assert.doesNotMatch(goal.target, forbidden, `partial goal '${goal.metric}' target`);
  }
});

test('the clinical-outcome goal in the full profile is gated and qualified', () => {
  const adherence = WEBSITE_OFFERING_PROFILES.on.impactGoals.find((goal) =>
    /follow-through|adherence/i.test(goal.metric),
  );
  assert.ok(adherence, 'expected an adherence goal in the full profile');
  // It requires the capability that could plausibly influence it…
  assert.equal(adherence.minProfile, 'on');
  assert.ok(adherence.claimId, 'the adherence goal must map to a gated clinical claim');
  // …and its basis must acknowledge the software is a contributing factor, not the cause.
  assert.match(adherence.basis, /contributing factor|not the cause|depends/i);
});

test('a goal phrased as an achieved result is rejected by the validator', () => {
  const broken = {
    ...WEBSITE_OFFERING_PROFILES.off,
    impactGoals: [
      {
        minProfile: 'off' as WebsiteProfile,
        metric: 'Clinician time',
        target: 'Clinics saved 4.5 hours a week',
        description: 'Our customers saved time.',
        basis: 'Customer reports.',
      },
    ],
  };
  const issues = validateProfile(broken);
  assert.ok(
    issues.some((issue) => issue.field.startsWith('impactGoals[0]')),
    'the validator should reject a goal phrased as an achieved result',
  );
});

test('a goal with no basis is rejected by the validator', () => {
  const broken = {
    ...WEBSITE_OFFERING_PROFILES.off,
    impactGoals: [
      {
        minProfile: 'off' as WebsiteProfile,
        metric: 'Clinician time',
        target: 'Around four hours a week',
        description: 'Less time on admin.',
        basis: '   ',
      },
    ],
  };
  const issues = validateProfile(broken);
  assert.ok(
    issues.some((issue) => issue.message.includes('no stated basis')),
    'the validator should reject an untraceable target',
  );
});
