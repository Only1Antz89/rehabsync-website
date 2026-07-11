import type { Metadata } from 'next';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { AnimatedItem, AnimatedSection } from '../components/AnimatedSection';
import { GlassPanel, MetricRail, PageHero } from '../components/Glass';

export const metadata: Metadata = {
  alternates: { canonical: '/testimonials' },
  title: 'Testimonials',
};

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Lead Physiotherapist', quote: 'RehabSync completely transformed how I run my practice. Notes are done before I leave the clinic.' },
  { name: 'James Hargreaves', role: 'Clinic Director', quote: 'The AI documentation saves each practitioner over four hours per week. The ROI was clear within the first month.' },
  { name: 'Priya Patel', role: 'Senior Physiotherapist', quote: 'Patient adherence improved as soon as we started using structured follow-up programmes.' },
  { name: 'Tom Brennan', role: 'Head of Rehabilitation', quote: 'Return-to-play reporting is finally clear enough for clinicians and coaching staff.' },
  { name: 'Elena Voss', role: 'Practice Owner', quote: 'Scaling across locations feels manageable now that workflows and records are in one place.' },
  { name: 'David Okonkwo', role: 'MSK Specialist', quote: 'The patient portal changes every check-in because compliance data is visible in real time.' },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        label="Testimonials"
        title={<>Real results from <span className="mkt-gradient-text">real clinics</span></>}
        subtitle="Physiotherapy teams use RehabSync to save time, improve adherence, and keep care moving between appointments."
      />

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <MetricRail
            metrics={[
              { value: '73%', label: 'improvement in patient adherence', accent: '#6366F1' },
              { value: '4.5hrs', label: 'saved per practitioner weekly', accent: 'var(--mkt-primary)' },
              { value: '2.3x', label: 'faster documentation turnaround', accent: 'var(--mkt-accent)' },
              { value: '92%', label: 'practitioner satisfaction', accent: '#EC4899' },
            ]}
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading label="Clinic voices" title="What physiotherapy teams are saying" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
            {testimonials.map((testimonial) => (
              <AnimatedItem key={testimonial.name}>
                <GlassPanel hover style={{ padding: 26, height: '100%' }}>
                  <div style={{ display: 'flex', gap: 4, color: '#F59E0B', marginBottom: 18 }}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={24} color="var(--mkt-primary)" />
                  <p style={{ color: 'var(--mkt-gray-700)', lineHeight: 1.7, fontSize: 16, margin: '14px 0 22px' }}>&ldquo;{testimonial.quote}&rdquo;</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 42, height: 42, borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--mkt-gradient)', color: '#fff', fontWeight: 900 }}>
                      {testimonial.name.split(' ').map((part) => part[0]).join('')}
                    </span>
                    <div>
                      <p style={{ fontWeight: 900, color: 'var(--mkt-dark)' }}>{testimonial.name}</p>
                      <p style={{ fontSize: 13, color: 'var(--mkt-gray-500)' }}>{testimonial.role}</p>
                    </div>
                  </div>
                </GlassPanel>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="mkt-section-band">
        <div className="mkt-container">
          <GlassPanel tone="strong" style={{ padding: 'clamp(2rem, 5vw, 4rem)', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
              See what those results could look like in your clinic
            </h2>
            <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.7, maxWidth: 620, margin: '0 auto' }}>
              Book a walkthrough tailored to your clinic size, services, and current admin workflow.
            </p>
          </GlassPanel>
        </div>
      </section>
    </>
  );
}
