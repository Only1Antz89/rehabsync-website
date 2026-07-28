import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { ClinicalImageFrame, GlassPanel, PageHero } from './Glass';
import { ProfileCta } from './ProfileCta';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';

/** The features page, rendered from the active offering profile's feature list. */
export async function ProfileFeatures({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  // Resolve the active offering unless the caller injected one (the signed preview route does).
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const route = content.routes.find((r) => r.path === 'features');
  const features = visibleIn(content.features, content.profile);
  const screenshot = visibleIn(content.screenshots, content.profile).at(-1);

  return (
    <>
      <PageHero
        label="Platform features"
        title={route?.heading ?? 'Features'}
        subtitle={route?.intro}
      >
        <ProfileCta cta={content.primaryCTA} size="lg" />
      </PageHero>

      {screenshot && (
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
                  label="How it fits together"
                  title={content.positioning}
                  subtitle={content.regulatoryNotice}
                  centered={false}
                />
              </AnimatedItem>
              <AnimatedItem>
                <ClinicalImageFrame
                  src={screenshot.src}
                  alt={screenshot.alt}
                  ratio="1.08 / 1"
                  style={{ borderRadius: 28 }}
                />
              </AnimatedItem>
            </div>
          </div>
        </AnimatedSection>
      )}

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="Core modules"
            title="Everything in the published offering"
            subtitle="Each module below is available in the offering currently published. Nothing on this page describes a capability that is not enabled."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {features.map((feature) => (
              <AnimatedItem key={feature.title}>
                <GlassPanel hover style={{ padding: 26, height: '100%' }}>
                  <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 8 }}>{feature.title}</h2>
                  <p
                    style={{
                      color: 'var(--mkt-gray-600)',
                      lineHeight: 1.65,
                      marginBottom: 18,
                    }}
                  >
                    {feature.description}
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 8,
                    }}
                  >
                    {feature.items.map((item) => (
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
    </>
  );
}
