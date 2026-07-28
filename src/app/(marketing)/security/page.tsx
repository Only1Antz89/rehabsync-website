import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import { Database, FileCheck2, KeyRound, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { GlassPanel, PageHero } from '../components/Glass';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('security');
}

const features = [
  { icon: <Lock size={24} />, title: 'Data encryption', desc: 'TLS in transit and encrypted storage for sensitive clinical and operational records.' },
  { icon: <KeyRound size={24} />, title: 'Access controls', desc: 'Role-based permissions keep patient information limited to the right team members.' },
  { icon: <ShieldCheck size={24} />, title: 'Privacy by design', desc: 'Data minimisation, audit trails, and controlled processing are built into workflows.' },
  { icon: <Database size={24} />, title: 'Data ownership', desc: 'Your clinic owns its patient data and can export it in standard formats.' },
  { icon: <RotateCcw size={24} />, title: 'Continuity', desc: 'Backup and recovery workflows protect operations if something goes wrong.' },
  { icon: <FileCheck2 size={24} />, title: 'Compliance support', desc: 'Built for GDPR-aware clinics with clear processing and retention practices.' },
];

const handling = ['Collection', 'Processing', 'Storage', 'Retention'];

export default async function SecurityPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('security');
  return (
    <>
      <PageHero
        label="Security & privacy"
        title={<>Healthcare data deserves <span className="mkt-gradient-text">clinical-grade protection</span></>}
        subtitle="RehabSync is built with encryption, access controls, transparent data handling, and clinician-reviewed AI workflows."
      />

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="Security layers"
            title="Designed for sensitive physiotherapy data"
            subtitle="Security is not a separate feature. It is part of how records, AI drafts, communication, and clinic workflows are handled."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {features.map((feature) => (
              <AnimatedItem key={feature.title}>
                <GlassPanel hover style={{ padding: 26, height: '100%' }}>
                  <span style={{ color: 'var(--mkt-primary)' }}>{feature.icon}</span>
                  <h2 style={{ fontSize: 19, fontWeight: 900, margin: '16px 0 8px' }}>{feature.title}</h2>
                  <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>{feature.desc}</p>
                </GlassPanel>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container" style={{ maxWidth: 920 }}>
          <SectionHeading
            label="Data handling"
            title="Clear controls across the full data lifecycle"
            subtitle="Know what data is collected, how it is processed, where it is stored, and how long it is retained."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}>
            {handling.map((item, index) => (
              <GlassPanel key={item} tone="strong" style={{ padding: 24 }}>
                <span style={{ width: 38, height: 38, borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--mkt-gradient)', color: '#fff', fontWeight: 900 }}>
                  {index + 1}
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 900, margin: '16px 0 8px' }}>{item}</h3>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6 }}>
                  {item === 'Collection' && 'Only data needed for clinic workflows and patient care is collected.'}
                  {item === 'Processing' && 'AI and workflow processing remain scoped to providing the service.'}
                  {item === 'Storage' && 'Records are stored in protected environments with tenant isolation.'}
                  {item === 'Retention' && 'Export and deletion workflows support responsible data lifecycle management.'}
                </p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
