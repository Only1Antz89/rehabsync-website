import type { Metadata } from 'next';
import { HelpCircle } from 'lucide-react';
import { GlassPanel, PageHero } from '../components/Glass';
import { JsonLd, faqSchema } from '../../../lib/structured-data';
import { SITE_URL } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers about RehabSync — AI clinical documentation, patient adherence workflows, security, GDPR compliance, and pricing for physiotherapy and rehab clinics.',
  alternates: { canonical: `${SITE_URL}/faq` },
};

const sections = [
  {
    category: 'General',
    items: [
      ['What is RehabSync?', 'RehabSync is an AI-powered clinic management platform built for physiotherapy and rehabilitation practices.'],
      ['Who is RehabSync designed for?', 'Solo physiotherapists, private practices, sports rehab teams, growing clinics, and multi-location organisations.'],
      ['How quickly can I get started?', 'Most clinics can configure the core workflow in under 15 minutes and invite their team straight away.'],
    ],
  },
  {
    category: 'AI Features',
    items: [
      ['Does AI replace clinical judgement?', 'No. RehabSync drafts documentation and follow-ups for clinician review. Final decisions always remain with qualified practitioners.'],
      ['What can the AI generate?', 'Session notes, summaries, discharge reports, exercise descriptions, and follow-up communication drafts.'],
      ['Is generated content editable?', 'Yes. Every AI output is editable and reviewable before it becomes part of the patient record.'],
    ],
  },
  {
    category: 'Security & Data',
    items: [
      ['How is my data secured?', 'Data is encrypted in transit and at rest, with role-based access controls and audit trails.'],
      ['Is RehabSync GDPR compliant?', 'Yes. RehabSync is built around GDPR data handling requirements for UK/EU clinics.'],
      ['Can I export my data?', 'Yes. Clinics can export their dataset in standard formats to avoid lock-in.'],
    ],
  },
  {
    category: 'Pricing',
    items: [
      ['Is there a free trial?', 'Yes. Every plan includes a 14-day trial with no credit card required.'],
      ['Can I switch plans?', 'Yes. You can upgrade or downgrade as your clinic changes.'],
      ['Do you offer annual billing?', 'Yes. Annual billing is available with a discount.'],
    ],
  },
];

export default function FaqPage() {
  const faqItems = sections.flatMap((section) =>
    section.items.map((item) => ({ question: item[0] ?? '', answer: item[1] ?? '' })),
  );
  return (
    <>
      {/* FAQ structured data — eligible for Google FAQ rich results and a strong
          signal for AI answer engines. */}
      <JsonLd data={faqSchema(faqItems)} />
      <PageHero
        label="FAQ"
        title={<>Answers before your <span className="mkt-gradient-text">first demo</span></>}
        subtitle="Everything you need to know about AI documentation, adherence workflows, pricing, and secure clinic data."
      />

      <section className="mkt-section-band is-tinted">
        <div className="mkt-container" style={{ maxWidth: 860 }}>
          <div style={{ display: 'grid', gap: 32 }}>
            {sections.map((section) => (
              <div key={section.category}>
                <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <HelpCircle size={22} color="var(--mkt-primary)" />
                  {section.category}
                </h2>
                <div style={{ display: 'grid', gap: 12 }}>
                  {section.items.map(([q, a]) => (
                    <GlassPanel key={q} style={{ padding: 0 }}>
                      <details style={{ padding: '20px 22px' }}>
                        <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: 900, color: 'var(--mkt-dark)', display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                          {q}
                          <span style={{ color: 'var(--mkt-primary)' }}>+</span>
                        </summary>
                        <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.7, marginTop: 12 }}>{a}</p>
                      </details>
                    </GlassPanel>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
