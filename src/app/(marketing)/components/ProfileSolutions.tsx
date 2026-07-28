import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { GlassPanel, PageHero } from './Glass';
import { ProfileCta } from './ProfileCta';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';

/** The solutions page, rendered from the active profile's audiences and solutions. */
export async function ProfileSolutions({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  // Resolve the active offering unless the caller injected one (the signed preview route does).
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const route = content.routes.find((r) => r.path === 'solutions');
  const audiences = visibleIn(content.audiences, content.profile);
  const solutions = visibleIn(content.solutions, content.profile);

  return (
    <>
      <PageHero label="Solutions" title={route?.heading ?? 'Solutions'} subtitle={route?.intro}>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <ProfileCta cta={content.secondaryCTA} size="lg" />
          <ProfileCta cta={content.primaryCTA} variant="outline" size="lg" />
        </div>
      </PageHero>

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <SectionHeading
            label="By practice type"
            title="One platform, several operating models"
            subtitle="The same core, tailored to capacity, permissions, reporting and patient engagement for each practice type."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 16,
            }}
          >
            {audiences.map((audience) => (
              <AnimatedItem key={audience.title}>
                <GlassPanel hover style={{ padding: 22, height: '100%' }}>
                  <h2 style={{ fontSize: 19, fontWeight: 900, marginBottom: 8 }}>
                    {audience.title}
                  </h2>
                  <p
                    style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6, marginBottom: 16 }}
                  >
                    {audience.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {audience.benefits.map((benefit) => (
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
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="What you get"
            title="The published offering in detail"
            subtitle={content.regulatoryNotice}
          />
          <div style={{ display: 'grid', gap: 14 }}>
            {solutions.map((solution) => (
              <AnimatedItem key={solution.title}>
                <GlassPanel hover style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 900, marginBottom: 8 }}>
                    {solution.title}
                  </h3>
                  <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.65 }}>
                    {solution.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                    {solution.capabilities.map((capability) => (
                      <span
                        key={capability}
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: 'var(--mkt-gray-700)',
                          background: 'rgba(255,255,255,.62)',
                          border: '1px solid rgba(13,148,136,.1)',
                          padding: '7px 10px',
                          borderRadius: 999,
                        }}
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </GlassPanel>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
