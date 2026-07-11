'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { appHref } from '@/lib/app-url';
import { AnimatedItem } from '../components/AnimatedSection';
import { GlassPanel, GradientButton } from '../components/Glass';

interface Tier {
  name: string;
  audience: string;
  /** Monthly price per consultant in GBP; null = custom/quote. */
  monthly: number | null;
  highlight?: boolean;
  features: string[];
  href: string;
}

const TIERS: Tier[] = [
  {
    name: 'Starter',
    audience: 'For solo physiotherapists and new clinics',
    monthly: 29,
    features: ['Up to 50 active patients per consultant', 'AI session note generation', 'Recovery plan templates', 'Appointment scheduling', 'Patient messaging', 'Basic adherence tracking'],
    href: appHref('/register?plan=starter'),
  },
  {
    name: 'Clinic',
    audience: 'For growing practices',
    monthly: 79,
    highlight: true,
    features: ['Up to 200 active patients per consultant', 'Full AI documentation suite', 'Kinetix image analysis (MedGemma 4B)', 'Custom recovery plans', 'Adherence dashboards', 'Shared records and handovers'],
    href: appHref('/register?plan=clinic'),
  },
  {
    name: 'Growth',
    audience: 'For multi-practitioner clinics',
    monthly: 149,
    features: ['Up to 500 active patients per consultant', 'Deep research (MedGemma 27B)', 'Advanced AI reports', 'Workload balancing', 'Multi-location reporting', 'Dedicated success support'],
    href: appHref('/register?plan=growth'),
  },
  {
    name: 'Enterprise',
    audience: 'For large organisations',
    monthly: null,
    features: ['Unlimited patients', 'Unlimited seats', 'Custom integrations', 'SSO and audit support', 'Multi-location controls', 'Dedicated account team'],
    href: '/demo?plan=enterprise',
  },
];

const ANNUAL_DISCOUNT = 0.2;

export function PricingTiers() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center', marginBottom: 42, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: annual ? 800 : 900, color: annual ? 'var(--mkt-gray-500)' : 'var(--mkt-primary)' }}>Monthly</span>
        <button
          type="button"
          onClick={() => setAnnual((v) => !v)}
          aria-label="Toggle annual billing"
          style={{
            width: 48, height: 28, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 4,
            background: 'var(--mkt-gradient)', display: 'inline-flex', alignItems: 'center',
            justifyContent: annual ? 'flex-end' : 'flex-start',
          }}
        >
          <span style={{ width: 20, height: 20, borderRadius: 999, background: '#fff', transition: 'all .15s' }} />
        </button>
        <span style={{ fontWeight: annual ? 900 : 800, color: annual ? 'var(--mkt-primary)' : 'var(--mkt-gray-500)' }}>Annual</span>
        <span style={{ fontSize: 12, fontWeight: 900, color: 'var(--mkt-accent)', background: 'rgba(249,115,22,.1)', padding: '5px 10px', borderRadius: 999 }}>Save 20%</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
        {TIERS.map((tier) => {
          const annualMonthly = tier.monthly != null ? Math.round(tier.monthly * (1 - ANNUAL_DISCOUNT)) : null;
          const display = annual ? annualMonthly : tier.monthly;
          const savingPerYear = tier.monthly != null && annualMonthly != null ? (tier.monthly - annualMonthly) * 12 : 0;
          return (
            <AnimatedItem key={tier.name}>
              <GlassPanel tone={tier.highlight ? 'strong' : 'default'} hover style={{ padding: 28, height: '100%', display: 'flex', flexDirection: 'column' }}>
                {tier.highlight && <span style={{ alignSelf: 'flex-start', color: '#6366F1', fontSize: 12, fontWeight: 900, marginBottom: 12 }}>Most popular</span>}
                <h2 style={{ fontSize: 21, fontWeight: 900, marginBottom: 4 }}>{tier.name}</h2>
                <p style={{ color: 'var(--mkt-gray-500)', fontSize: 14, marginBottom: 22 }}>{tier.audience}</p>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: display == null ? 38 : 48, fontWeight: 900, color: tier.highlight ? '#6366F1' : 'var(--mkt-dark)', lineHeight: 1 }}>
                    {display == null ? 'Custom' : `£${display}`}
                  </span>
                  <span style={{ display: 'block', color: 'var(--mkt-gray-500)', fontWeight: 800, marginTop: 6 }}>per consultant / month</span>
                  {annual && annualMonthly != null && (
                    <span style={{ display: 'block', color: 'var(--mkt-accent)', fontWeight: 800, fontSize: 13, marginTop: 6 }}>
                      billed annually · save £{savingPerYear}/consultant per year
                    </span>
                  )}
                  {!annual && annualMonthly != null && (
                    <span style={{ display: 'block', color: 'var(--mkt-gray-500)', fontWeight: 700, fontSize: 13, marginTop: 6 }}>
                      or £{annualMonthly}/mo billed annually
                    </span>
                  )}
                </div>
                <div style={{ display: 'grid', gap: 11, flex: 1, marginBottom: 26 }}>
                  {tier.features.map((feature) => (
                    <div key={feature} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--mkt-gray-700)', fontSize: 14, lineHeight: 1.45 }}>
                      <CheckCircle2 size={17} color="var(--mkt-primary)" style={{ flexShrink: 0, marginTop: 1 }} />
                      {feature}
                    </div>
                  ))}
                </div>
                <GradientButton href={tier.href} variant={tier.highlight ? 'primary' : 'outline'} style={{ width: '100%' }}>
                  {tier.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                </GradientButton>
              </GlassPanel>
            </AnimatedItem>
          );
        })}
      </div>
    </>
  );
}
