import type { Metadata } from 'next';
import { HelpCircle, ShieldCheck, Timer, TrendingUp } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedSection } from '../components/AnimatedSection';
import { GlassPanel, MetricRail, PageHero } from '../components/Glass';
import { PricingTiers } from './PricingTiers';

export const metadata: Metadata = {
  alternates: { canonical: '/pricing' },
  title: 'Pricing',
};

const roi = [
  { icon: <Timer size={22} />, title: '4.5 hours saved weekly', desc: 'AI documentation gives every practitioner more time back for care.' },
  { icon: <TrendingUp size={22} />, title: '73% better adherence', desc: 'Patients stay engaged with plans, nudges, and progress visibility.' },
  { icon: <ShieldCheck size={22} />, title: 'No risky lock-in', desc: 'Start with a trial, export your data, and scale plan-by-plan.' },
];

const faqs = [
  ['Is there a free trial?', 'Yes. Every plan includes a 14-day free trial with full access and no credit card required.'],
  ['Can I switch plans later?', 'Yes. Upgrade or downgrade at any time as your clinic changes.'],
  ['Do you offer annual billing?', 'Yes. Annual plans are available with a 20% discount.'],
  ['Is there NHS or charity pricing?', 'We offer tailored pricing for NHS trusts, charities, and education providers.'],
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title={<>Simple pricing for <span className="mkt-gradient-text">modern clinics</span></>}
        subtitle="Transparent pricing per consultant per month, with plans that grow with your practice. Start with a 14-day free trial on any plan, no credit card required."
      />

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <PricingTiers />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="Return on investment"
            title="Designed to pay for itself in recovered clinical time"
            subtitle="The value is not hidden in a spreadsheet. Your team gets time back, patients stay more engaged, and operations get cleaner."
          />
          <MetricRail
            metrics={[
              { value: '4.5hrs', label: 'saved per practitioner weekly', accent: 'var(--mkt-primary)' },
              { value: '8+', label: 'extra billable slots protected monthly', accent: 'var(--mkt-accent)' },
              { value: '14 days', label: 'full-feature trial', accent: '#6366F1' },
            ]}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginTop: 18 }}>
            {roi.map((item) => (
              <GlassPanel key={item.title} hover style={{ padding: 24 }}>
                <span style={{ color: 'var(--mkt-primary)' }}>{item.icon}</span>
                <h3 style={{ fontSize: 18, fontWeight: 900, margin: '14px 0 8px' }}>{item.title}</h3>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>{item.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container" style={{ maxWidth: 820 }}>
          <SectionHeading label="FAQ" title="Pricing questions" />
          <div style={{ display: 'grid', gap: 12 }}>
            {faqs.map(([q, a]) => (
              <GlassPanel key={q} style={{ padding: 22 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <HelpCircle size={20} color="var(--mkt-primary)" />
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 900, marginBottom: 6 }}>{q}</h3>
                    <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>{a}</p>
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
