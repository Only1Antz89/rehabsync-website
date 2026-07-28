import { CheckCircle2, HelpCircle, Minus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { GlassPanel, GradientButton, PageHero } from './Glass';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';
import { PUBLIC_PLANS, annualMonthly, publicPlan } from '@/lib/pricing';
import { appHref } from '@/lib/app-url';

/**
 * The pricing page.
 *
 * Monetary values come exclusively from `@/lib/pricing` — the canonical source. The active profile
 * supplies plan wording, feature bullets, comparison rows, the FAQ and any roadmap note, so a profile
 * switch changes what is described without ever changing what is charged.
 */
export async function ProfilePricing({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  // Resolve the active offering unless the caller injected one (the signed preview route does).
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const route = content.routes.find((r) => r.path === 'pricing');
  const pricing = content.pricingPresentation;
  const comparison = visibleIn(content.featureComparison, content.profile);
  const faqs = visibleIn(pricing.faqs, content.profile);

  const plans = pricing.planOrder
    .map((key) => publicPlan(key))
    .filter((plan): plan is NonNullable<ReturnType<typeof publicPlan>> => Boolean(plan));

  return (
    <>
      <PageHero
        label="Pricing"
        title={route?.heading ?? pricing.heading}
        subtitle={pricing.subheading}
      />

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 18,
            }}
          >
            {plans.map((plan) => {
              const bullets = visibleIn(pricing.planFeatures[plan.key] ?? [], content.profile);
              const annual = annualMonthly(plan);
              const href =
                plan.signupPath.startsWith('/demo')
                  ? plan.signupPath
                  : appHref(plan.signupPath);

              return (
                <AnimatedItem key={plan.key}>
                  <GlassPanel
                    tone={plan.highlight ? 'strong' : 'default'}
                    hover
                    style={{
                      padding: 28,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {plan.highlight && (
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          color: '#6366F1',
                          fontSize: 12,
                          fontWeight: 900,
                          marginBottom: 12,
                        }}
                      >
                        Most popular
                      </span>
                    )}
                    <h2 style={{ fontSize: 21, fontWeight: 900, marginBottom: 4 }}>{plan.name}</h2>
                    <p
                      style={{
                        color: 'var(--mkt-gray-500)',
                        fontSize: 14,
                        marginBottom: 22,
                      }}
                    >
                      {pricing.planAudience[plan.key]}
                    </p>
                    <div style={{ marginBottom: 24 }}>
                      <span
                        style={{
                          fontSize: plan.monthly == null ? 38 : 48,
                          fontWeight: 900,
                          color: plan.highlight ? '#6366F1' : 'var(--mkt-dark)',
                          lineHeight: 1,
                        }}
                      >
                        {plan.monthly == null ? 'Custom' : `£${plan.monthly}`}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          color: 'var(--mkt-gray-500)',
                          fontWeight: 800,
                          marginTop: 6,
                        }}
                      >
                        per consultant / month
                      </span>
                      {annual != null && (
                        <span
                          style={{
                            display: 'block',
                            color: 'var(--mkt-gray-500)',
                            fontWeight: 700,
                            fontSize: 13,
                            marginTop: 6,
                          }}
                        >
                          or £{annual}/mo billed annually
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'grid', gap: 11, flex: 1, marginBottom: 26 }}>
                      {bullets.map((bullet) => (
                        <div
                          key={bullet.text}
                          style={{
                            display: 'flex',
                            gap: 10,
                            alignItems: 'flex-start',
                            color: 'var(--mkt-gray-700)',
                            fontSize: 14,
                            lineHeight: 1.45,
                          }}
                        >
                          <CheckCircle2
                            size={17}
                            color="var(--mkt-primary)"
                            style={{ flexShrink: 0, marginTop: 1 }}
                          />
                          {bullet.text}
                        </div>
                      ))}
                    </div>
                    <GradientButton
                      href={href}
                      variant={plan.highlight ? 'primary' : 'outline'}
                      style={{ width: '100%' }}
                    >
                      {plan.monthly == null ? 'Contact sales' : 'Start free trial'}
                    </GradientButton>
                  </GlassPanel>
                </AnimatedItem>
              );
            })}
          </div>

          {pricing.roadmapNote && (
            <GlassPanel style={{ padding: 22, marginTop: 26 }}>
              <p
                style={{
                  color: 'var(--mkt-gray-600)',
                  lineHeight: 1.7,
                  fontSize: 14.5,
                }}
              >
                {pricing.roadmapNote}
              </p>
            </GlassPanel>
          )}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="Compare plans"
            title="What each plan includes"
            subtitle="Only capabilities available in the published offering are listed."
          />
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                minWidth: 640,
                borderCollapse: 'collapse',
                background: 'rgba(255,255,255,.6)',
                borderRadius: 16,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '14px 16px',
                      fontSize: 13,
                      fontWeight: 900,
                      color: 'var(--mkt-gray-700)',
                      borderBottom: '1px solid rgba(13,148,136,.14)',
                    }}
                  >
                    Capability
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.key}
                      style={{
                        textAlign: 'center',
                        padding: '14px 16px',
                        fontSize: 13,
                        fontWeight: 900,
                        color: 'var(--mkt-gray-700)',
                        borderBottom: '1px solid rgba(13,148,136,.14)',
                      }}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <td
                      style={{
                        padding: '12px 16px',
                        fontSize: 14,
                        color: 'var(--mkt-gray-700)',
                        borderBottom: '1px solid rgba(13,148,136,.08)',
                      }}
                    >
                      {row.label}
                    </td>
                    {plans.map((plan) => {
                      const value = row.availability[plan.key];
                      return (
                        <td
                          key={plan.key}
                          style={{
                            padding: '12px 16px',
                            textAlign: 'center',
                            fontSize: 13.5,
                            fontWeight: 700,
                            color: 'var(--mkt-gray-700)',
                            borderBottom: '1px solid rgba(13,148,136,.08)',
                          }}
                        >
                          {value === true ? (
                            <CheckCircle2
                              size={17}
                              color="var(--mkt-primary)"
                              aria-label="Included"
                            />
                          ) : value === false || value === undefined ? (
                            <Minus size={16} color="var(--mkt-gray-500)" aria-label="Not included" />
                          ) : (
                            value
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container" style={{ maxWidth: 820 }}>
          <SectionHeading label="FAQ" title="Pricing questions" />
          <div style={{ display: 'grid', gap: 12 }}>
            {faqs.map((faq) => (
              <GlassPanel key={faq.question} style={{ padding: 22 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <HelpCircle size={20} color="var(--mkt-primary)" style={{ flexShrink: 0 }} />
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 900, marginBottom: 6 }}>
                      {faq.question}
                    </h3>
                    <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>{faq.answer}</p>
                  </div>
                </div>
              </GlassPanel>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Plan keys the canonical pricing source knows about, for a build-time sanity check. */
export const CANONICAL_PLAN_KEYS = PUBLIC_PLANS.map((plan) => plan.key);
