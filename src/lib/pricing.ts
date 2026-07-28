/**
 * The canonical public pricing source for this website.
 *
 * Monetary amounts live HERE and nowhere else. The offering profiles change plan wording, feature
 * bullets, comparison rows and CTAs; they never change a price. This keeps a profile switch from
 * silently altering what a customer is charged, and keeps Stripe products and billing entitlements
 * untouched by marketing configuration.
 *
 * These are the published list prices per consultant per month in GBP, matching the platform's plan
 * tiers. If the platform later exposes a sanitised public pricing endpoint, replace the constant
 * below with a fetch and keep this module as the single consumer.
 */

export interface PublicPlan {
  /** Stable key used by the profiles' `planOrder`, `planFeatures` and comparison rows. */
  key: string;
  name: string;
  /** Monthly price per consultant in GBP; null means "custom / by quotation". */
  monthly: number | null;
  /** Where the CTA points. Relative paths stay on this site; the app URL is applied for signup. */
  signupPath: string;
  highlight?: boolean;
}

export const ANNUAL_DISCOUNT = 0.2;

export const PUBLIC_PLANS: readonly PublicPlan[] = [
  { key: 'starter', name: 'Starter', monthly: 29, signupPath: '/register?plan=starter' },
  { key: 'clinic', name: 'Clinic', monthly: 79, signupPath: '/register?plan=clinic', highlight: true },
  { key: 'growth', name: 'Growth', monthly: 149, signupPath: '/register?plan=growth' },
  { key: 'enterprise', name: 'Enterprise', monthly: null, signupPath: '/demo?plan=enterprise' },
] as const;

export function publicPlan(key: string): PublicPlan | undefined {
  return PUBLIC_PLANS.find((plan) => plan.key === key);
}

/** The annual-billing equivalent monthly price, or null for custom-priced plans. */
export function annualMonthly(plan: PublicPlan): number | null {
  return plan.monthly != null ? Math.round(plan.monthly * (1 - ANNUAL_DISCOUNT)) : null;
}

/** Yearly saving per consultant when billed annually. */
export function annualSaving(plan: PublicPlan): number {
  const annual = annualMonthly(plan);
  return plan.monthly != null && annual != null ? (plan.monthly - annual) * 12 : 0;
}

/** The lowest advertised entry price, for hero and homepage copy. */
export function entryPrice(): number {
  const prices = PUBLIC_PLANS.map((p) => p.monthly).filter((p): p is number => p != null);
  return Math.min(...prices);
}
