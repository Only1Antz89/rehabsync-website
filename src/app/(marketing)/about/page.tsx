import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import { HeartPulse, LineChart, ShieldCheck, Timer } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { ClinicalImageFrame, GlassPanel, MetricRail, PageHero } from '../components/Glass';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('about');
}

const values = [
  {
    icon: <HeartPulse size={24} />,
    title: 'Patient-first innovation',
    desc: 'Technology should amplify the clinician-patient relationship, not replace it.',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Clinical credibility',
    desc: 'Workflows are designed around physiotherapy standards and clinician review.',
  },
  {
    icon: <Timer size={24} />,
    title: 'Operational excellence',
    desc: 'Speed, clarity, and reliability matter when clinics are moving all day.',
  },
  {
    icon: <LineChart size={24} />,
    title: 'Useful AI',
    desc: 'AI should remove busywork and keep clinicians in control of every outcome.',
  },
];

export default async function AboutPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('about');
  return (
    <>
      <PageHero
        label="About RehabSync"
        title={
          <>
            Software that understands <span className="mkt-gradient-text">rehab work</span>
          </>
        }
        subtitle="We started RehabSync because physiotherapy clinics deserve tools built for clinical reasoning, patient follow-through, and modern operations."
      />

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
                label="Our mission"
                title="Give clinicians their time back"
                subtitle="Physiotherapists train for years to master patient care, then spend too much of the day stitching together notes, reminders, scheduling, billing, and reporting. RehabSync uses AI to reduce that operational load without taking away clinical judgement."
                centered={false}
              />
              <MetricRail
                metrics={[
                  {
                    value: '70%',
                    label: 'clinic owners cite admin as a top frustration',
                    accent: 'var(--mkt-primary)',
                  },
                  {
                    value: '11hrs',
                    label: 'weekly non-clinical work for many physios',
                    accent: 'var(--mkt-accent)',
                  },
                  { value: '3-5', label: 'tools clinics juggle daily', accent: '#6366F1' },
                ]}
              />
            </AnimatedItem>
            <AnimatedItem>
              <ClinicalImageFrame
                src="/marketing/ai-workflow.jpg"
                alt="Physio reviewing AI-assisted rehab analysis"
                ratio="1.08 / 1"
                style={{ borderRadius: 28 }}
              />
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="Principles"
            title="Clinical trust with modern product speed"
            subtitle="The design is AI-native, but the product stays grounded in the realities of physiotherapy clinics."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 18,
            }}
          >
            {values.map((value) => (
              <GlassPanel key={value.title} hover style={{ padding: 26, height: '100%' }}>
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
                  {value.icon}
                </span>
                <h2 style={{ fontSize: 19, fontWeight: 900, marginTop: 18, marginBottom: 8 }}>
                  {value.title}
                </h2>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>{value.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container">
          <GlassPanel tone="strong" style={{ padding: 'clamp(2rem, 5vw, 4rem)' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 28,
                alignItems: 'center',
              }}
            >
              <div>
                <LineChart size={34} color="var(--mkt-primary)" />
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    margin: '16px 0',
                  }}
                >
                  Built alongside the workflows clinics repeat every day
                </h2>
              </div>
              <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.8, fontSize: 17 }}>
                From first intake to progress review and discharge, RehabSync is designed to make
                the care loop clearer for clinicians and patients alike.
              </p>
            </div>
          </GlassPanel>
        </div>
      </section>
    </>
  );
}
