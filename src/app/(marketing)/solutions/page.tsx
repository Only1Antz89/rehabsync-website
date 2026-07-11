import type { Metadata } from 'next';
import { Activity, Building2, CheckCircle2, MapPinned, UserRound, UsersRound } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { ClinicalImageFrame, GlassPanel, GradientButton, PageHero } from '../components/Glass';

export const metadata: Metadata = {
  alternates: { canonical: '/solutions' },
  title: 'Solutions',
};

const segments = [
  {
    icon: <UserRound size={24} />,
    title: 'Solo Physiotherapists',
    desc: 'Replace evening admin with AI notes, online booking, and simple patient follow-up.',
    benefits: [
      'AI session documentation',
      'Patient portal',
      'Simple payments',
      'Automated reminders',
    ],
  },
  {
    icon: <UsersRound size={24} />,
    title: 'Small Clinics',
    desc: 'Give every practitioner shared records, coordinated schedules, and consistent clinical workflows.',
    benefits: ['Shared records', 'Team scheduling', 'Handover notes', 'Performance dashboards'],
  },
  {
    icon: <MapPinned size={24} />,
    title: 'Multi-Location Practices',
    desc: 'Standardise workflows across sites while keeping visibility over capacity, outcomes, and revenue.',
    benefits: [
      'Location dashboards',
      'Standard protocols',
      'Cross-site records',
      'Central analytics',
    ],
  },
  {
    icon: <Activity size={24} />,
    title: 'Sports Rehabilitation',
    desc: 'Track return-to-play progress, communicate with stakeholders, and surface performance trends.',
    benefits: ['Athlete progress', 'Return-to-play reports', 'Performance exports', 'Risk signals'],
  },
  {
    icon: <Building2 size={24} />,
    title: 'Growing Teams',
    desc: 'Onboard clinicians quickly and scale without multiplying admin overhead.',
    benefits: ['Role-based permissions', 'Templates', 'Workload balancing', 'Guided setup'],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title={
          <>
            RehabSync adapts to <span className="mkt-gradient-text">your practice</span>
          </>
        }
        subtitle="Whether you are a solo physio, a growing clinic, or a multi-location practice, RehabSync keeps care, admin, and outcomes aligned."
      >
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <GradientButton href="/pricing" size="lg">
            View Plans
          </GradientButton>
          <GradientButton href="/demo" variant="outline" size="lg">
            Talk to Sales
          </GradientButton>
        </div>
      </PageHero>

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <AnimatedItem>
              <SectionHeading
                label="Clinical flexibility"
                title="One AI platform, five operating models"
                subtitle="Keep the same clean care loop across different teams while tailoring capacity, permissions, reporting, and patient engagement to each practice type."
                centered={false}
              />
              <ClinicalImageFrame
                src="/marketing/ai-physio-hero.jpg"
                alt="AI-assisted physio treatment in a modern clinic"
                ratio="1.38 / 1"
                style={{ borderRadius: 26 }}
              />
            </AnimatedItem>
            <AnimatedItem>
              <div style={{ display: 'grid', gap: 14 }}>
                {segments.map((segment) => (
                  <GlassPanel key={segment.title} hover style={{ padding: 20 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 14 }}>
                      <span
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: 16,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(13,148,136,.1)',
                          color: 'var(--mkt-primary)',
                        }}
                      >
                        {segment.icon}
                      </span>
                      <div>
                        <h2 style={{ fontSize: 19, fontWeight: 900, marginBottom: 6 }}>
                          {segment.title}
                        </h2>
                        <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6 }}>
                          {segment.desc}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                      {segment.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: 13,
                            fontWeight: 800,
                            color: 'var(--mkt-gray-700)',
                            background: 'rgba(255,255,255,.62)',
                            border: '1px solid rgba(13,148,136,.1)',
                            padding: '7px 10px',
                            borderRadius: 999,
                          }}
                        >
                          <CheckCircle2 size={14} color="var(--mkt-primary)" />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </GlassPanel>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <GlassPanel
            tone="strong"
            style={{ padding: 'clamp(2rem, 5vw, 4rem)', textAlign: 'center' }}
          >
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 900,
                lineHeight: 1.08,
                marginBottom: 16,
              }}
            >
              Find the best fit for your clinic
            </h2>
            <p
              style={{
                color: 'var(--mkt-gray-600)',
                lineHeight: 1.7,
                maxWidth: 620,
                margin: '0 auto 26px',
              }}
            >
              We can tailor the walkthrough around your team size, services, and current admin
              workflow.
            </p>
            <GradientButton href="/demo" size="lg">
              Book a Demo
            </GradientButton>
          </GlassPanel>
        </div>
      </section>
    </>
  );
}
