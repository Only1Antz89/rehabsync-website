import { plans } from "../../lib/plans";
import { PriceEstimator } from "../components/MarketingInteractive";
import { createPageMetadata } from "../../lib/seo";
import { Arrow, MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Physiotherapy Practice Management Software Pricing",
  description: "Compare RehabSync Starter, Clinic and Growth pricing for physiotherapists and UK physiotherapy practices, with monthly and annual options.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <MarketingPage>
      <PageHero eyebrow="Pricing" title="Simple pricing for physiotherapy practices." description="Transparent pricing per consultant per month. Start with a 14-day free trial on any published plan, no credit card required.">
        <a className="button" href="#plans">Compare plans <Arrow /></a>
        <a className="button button-ghost" href="#estimator">Build an estimate →</a>
      </PageHero>
      <section className="page-section pricing-page" id="plans">
        <div className="pricing-intro"><span className="eyebrow">Four clear options</span><h2>Choose the plan that fits today.</h2><p>Every option follows RehabSync’s existing pricing model. Choose monthly billing or save with annual billing.</p></div>
        <div className="plan-grid">{plans.map((plan) => (
          <article className={plan.popular ? "featured" : ""} key={plan.name}>
            {plan.popular ? <span className="popular-pill">Most popular</span> : <span className="plan-spacer" aria-hidden="true">&nbsp;</span>}
            <h2>{plan.name}</h2><p className="plan-audience">{plan.audience}</p>
            <div className="plan-price"><strong>£{plan.monthly}</strong><small>per consultant / month</small><b>or £{plan.annual}/mo billed annually</b></div>
            <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
            <a className="button" href={plan.href}>Start free trial <Arrow /></a>
          </article>
        ))}</div>
        <aside className="enterprise-contact"><div><span>Enterprise</span><h2>Planning a larger rollout?</h2><p>For large organisations, complex integrations or tailored governance, contact the RehabSync team for a proposal.</p></div><a className="button" href="/demo">Contact us about Enterprise <Arrow /></a></aside>
        <div className="pricing-proof"><div><strong>14-day free trial</strong><span>Try any published plan.</span></div><div><strong>No credit card required</strong><span>Explore before you commit.</span></div><div><strong>Monthly or annual</strong><span>Annual billing saves 20%.</span></div></div>
        <PriceEstimator />
      </section>
      <SharedCTA title="Need help choosing the right starting point?" />
    </MarketingPage>
  );
}
