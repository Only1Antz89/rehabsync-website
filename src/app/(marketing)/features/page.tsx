import type { Metadata } from 'next';
import {
  Activity,
  Bell,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  FileText,
  MessageSquare,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { ClinicalImageFrame, GlassPanel, GradientButton, PageHero } from '../components/Glass';

export const metadata: Metadata = {
  alternates: { canonical: '/features' },
  title: 'Features',
};

const featureGroups = [
  {
    icon: <ClipboardList size={24} />,
    title: 'AI Documentation Assistant',
    desc: 'Generate session notes, summaries, reports, and patient-facing follow-ups without slowing clinicians down.',
    items: [
      'Auto session notes',
      'Clinical summaries',
      'Report generation',
      'Template intelligence',
    ],
  },
  {
    icon: <Activity size={24} />,
    title: 'Patient Adherence',
    desc: 'Keep rehab moving between sessions with structured plans, progress visibility, reminders, and completion tracking.',
    items: ['Recovery plans', 'Exercise completion', 'Progress dashboards', 'Automated nudges'],
  },
  {
    icon: <Users size={24} />,
    title: 'Patient Management',
    desc: 'Create a single source of truth for records, treatment history, communication, documents, and outcomes.',
    items: ['Central records', 'Treatment timeline', 'Outcome tracking', 'Secure files'],
  },
  {
    icon: <CalendarDays size={24} />,
    title: 'Scheduling & Coordination',
    desc: 'Coordinate calendars, appointment changes, confirmations, and team availability from one workspace.',
    items: ['Appointment management', 'Calendar sync', 'Availability rules', 'No-show reduction'],
  },
  {
    icon: <MessageSquare size={24} />,
    title: 'Care Communication',
    desc: 'Keep every message and follow-up connected to the patient record so context never gets lost.',
    items: ['Secure messaging', 'Follow-up workflows', 'Patient notifications', 'Team handovers'],
  },
  {
    icon: <ChartNoAxesCombined size={24} />,
    title: 'Clinic Analytics',
    desc: 'Track utilisation, adherence, documentation speed, revenue signals, and outcome trends.',
    items: ['Clinic dashboard', 'Consultant metrics', 'Revenue insight', 'Outcome analytics'],
  },
];

const workflow = [
  {
    icon: <ClipboardList size={20} />,
    title: 'Capture',
    text: 'Session context, patient updates, and movement signals flow into the record.',
  },
  {
    icon: <FileText size={20} />,
    title: 'Draft',
    text: 'AI prepares notes, summaries, and follow-ups for clinician approval.',
  },
  {
    icon: <Bell size={20} />,
    title: 'Nudge',
    text: 'Patients receive timely prompts and plan updates between sessions.',
  },
  {
    icon: <ShieldCheck size={20} />,
    title: 'Approve',
    text: 'Clinicians stay in control of every note, plan, and message.',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        label="Platform features"
        title={
          <>
            Clinical workflows, <span className="mkt-gradient-text">AI speed</span>
          </>
        }
        subtitle="Comprehensive tools for documentation, adherence, scheduling, communication, analytics, and secure clinic operations."
      >
        <GradientButton href="/demo" size="lg">
          See the Platform
        </GradientButton>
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
                label="AI physio workflow"
                title="From movement analysis to approved clinical notes"
                subtitle="RehabSync gives clinicians an AI assistant that understands rehab context, but keeps every final decision in human hands."
                centered={false}
              />
              <div style={{ display: 'grid', gap: 14 }}>
                {workflow.map((step, index) => (
                  <GlassPanel
                    key={step.title}
                    hover
                    style={{
                      padding: 18,
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr',
                      gap: 14,
                      alignItems: 'start',
                    }}
                  >
                    <span
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 14,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--mkt-primary)',
                        background: 'rgba(13,148,136,.1)',
                      }}
                    >
                      {step.icon}
                    </span>
                    <div>
                      <p
                        style={{
                          fontSize: 12,
                          fontWeight: 900,
                          color: 'var(--mkt-primary)',
                          textTransform: 'uppercase',
                          letterSpacing: '.08em',
                        }}
                      >
                        Step {index + 1}
                      </p>
                      <h3 style={{ fontSize: 18, fontWeight: 900, margin: '3px 0 5px' }}>
                        {step.title}
                      </h3>
                      <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6 }}>{step.text}</p>
                    </div>
                  </GlassPanel>
                ))}
              </div>
            </AnimatedItem>
            <AnimatedItem>
              <ClinicalImageFrame
                src="/marketing/ai-workflow.jpg"
                alt="RehabSync AI movement analysis workflow"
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
            label="Core modules"
            title="Everything your clinic needs in one glass-clear workspace"
            subtitle="Each module is designed for real physio workflows, not generic practice management."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {featureGroups.map((group) => (
              <AnimatedItem key={group.title}>
                <GlassPanel hover style={{ padding: 26, height: '100%' }}>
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
                    {group.icon}
                  </span>
                  <h2 style={{ fontSize: 20, fontWeight: 900, marginTop: 18, marginBottom: 8 }}>
                    {group.title}
                  </h2>
                  <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65, marginBottom: 18 }}>
                    {group.desc}
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 8,
                    }}
                  >
                    {group.items.map((item) => (
                      <span
                        key={item}
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: 'var(--mkt-gray-700)',
                          padding: '9px 10px',
                          borderRadius: 10,
                          background: 'rgba(255,255,255,.56)',
                          border: '1px solid rgba(13,148,136,.1)',
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </GlassPanel>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container">
          <GlassPanel
            tone="strong"
            style={{ padding: 'clamp(2rem, 5vw, 4rem)', textAlign: 'center' }}
          >
            <Zap size={34} color="var(--mkt-accent)" />
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 900,
                lineHeight: 1.08,
                margin: '16px auto',
                maxWidth: 740,
              }}
            >
              Ready to see the full RehabSync workflow?
            </h2>
            <p
              style={{
                color: 'var(--mkt-gray-600)',
                lineHeight: 1.7,
                maxWidth: 620,
                margin: '0 auto 26px',
              }}
            >
              Book a guided walkthrough and see how AI notes, adherence, scheduling, and analytics
              work together.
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
