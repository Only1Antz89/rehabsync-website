import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  ChartNoAxesCombined,
  HeartPulse,
  NotebookText,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { ClinicalImageFrame, GlassPanel, PageHero } from '../components/Glass';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('blog');
}

const articles = [
  {
    icon: <HeartPulse size={20} />,
    title: '5 Ways to Improve Patient Adherence in Physiotherapy',
    category: 'Adherence',
    time: '6 min read',
    excerpt: 'Evidence-based strategies clinics use to keep patients engaged between sessions.',
  },
  {
    icon: <NotebookText size={20} />,
    title: 'Reducing Admin Overhead: A Guide for Clinic Operators',
    category: 'Operations',
    time: '8 min read',
    excerpt: 'Where time is lost and how modern clinics remove repetitive work.',
  },
  {
    icon: <Brain size={20} />,
    title: 'How AI Documentation Saves Consultants 4+ Hours Per Week',
    category: 'AI',
    time: '5 min read',
    excerpt: 'The real numbers behind AI-assisted clinical documentation.',
  },
  {
    icon: <TrendingUp size={20} />,
    title: 'Scaling Your Physiotherapy Practice Without Admin Chaos',
    category: 'Growth',
    time: '9 min read',
    excerpt: 'Operational foundations for sustainable multi-practitioner growth.',
  },
  {
    icon: <ChartNoAxesCombined size={20} />,
    title: 'Understanding Clinical Data: Analytics for Rehab Teams',
    category: 'Analytics',
    time: '6 min read',
    excerpt: 'A practical introduction to the metrics that matter most.',
  },
];

export default async function ResourcesPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('blog');
  return (
    <>
      <PageHero
        label="Resources"
        title={
          <>
            Insights for <span className="mkt-gradient-text">modern rehab teams</span>
          </>
        }
        subtitle="Practical guides, clinical insight, and operational strategies for AI-enabled physiotherapy practices."
      />

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <GlassPanel tone="strong" style={{ overflow: 'hidden' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 0,
                alignItems: 'stretch',
              }}
            >
              <ClinicalImageFrame
                src="/marketing/ai-workflow.jpg"
                alt="AI movement analysis featured resource"
                ratio="1.18 / 1"
                style={{ borderRadius: 0, boxShadow: 'none', border: 0 }}
              />
              <div style={{ padding: 'clamp(2rem, 5vw, 3.5rem)' }}>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 900,
                    color: 'var(--mkt-primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '.1em',
                    marginBottom: 14,
                  }}
                >
                  Featured guide
                </p>
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 900,
                    lineHeight: 1.08,
                    marginBottom: 16,
                  }}
                >
                  How AI documentation changes the clinic day
                </h2>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.7, marginBottom: 24 }}>
                  See how RehabSync turns session context into clinician-reviewed notes, patient
                  follow-up, and useful operational signals.
                </p>
                <Link
                  href="/blog"
                  style={{
                    color: 'var(--mkt-primary)',
                    fontWeight: 900,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  Read the guide <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </GlassPanel>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading label="Latest thinking" title="For clinics modernising care delivery" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {articles.map((article) => (
              <AnimatedItem key={article.title}>
                <GlassPanel
                  hover
                  style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}
                >
                  <span
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(13,148,136,.1)',
                      color: 'var(--mkt-primary)',
                    }}
                  >
                    {article.icon}
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'center',
                      marginTop: 18,
                      marginBottom: 12,
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 900, color: 'var(--mkt-primary)' }}>
                      {article.category}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--mkt-gray-500)' }}>
                      {article.time}
                    </span>
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.25, marginBottom: 10 }}>
                    {article.title}
                  </h2>
                  <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65, flex: 1 }}>
                    {article.excerpt}
                  </p>
                </GlassPanel>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
