import Link from 'next/link';
import { ArrowRight, CheckCircle2, MoveRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { ClinicalImageFrame, GlassPanel, GradientButton, MetricRail } from './Glass';
import { ProfileCta } from './ProfileCta';
import { ImpactGoals } from './ImpactGoals';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';

/**
 * The homepage, rendered from the active offering profile.
 *
 * One layout, three manifests — the hero, points, solutions, metrics and CTAs all come from the
 * active profile, so a profile switch changes the whole page consistently rather than leaving a
 * headline from one offering above features from another.
 */
export async function ProfileHome({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  // Resolve the active offering unless the caller injected one (the signed preview route does).
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const { hero } = content;

  // Render the emphasised fragment inline without dangerouslySetInnerHTML. The validator guarantees
  // the fragment is a substring of the headline.
  const emphasisIndex = hero.headline.indexOf(hero.headlineEmphasis);
  const before = emphasisIndex >= 0 ? hero.headline.slice(0, emphasisIndex) : hero.headline;
  const after =
    emphasisIndex >= 0 ? hero.headline.slice(emphasisIndex + hero.headlineEmphasis.length) : '';

  const solutions = visibleIn(content.solutions, content.profile).slice(0, 6);
  const metrics = visibleIn(content.metrics, content.profile);
  const heroImage = visibleIn(content.screenshots, content.profile)[0];

  return (
    <div className="mkt-home-flow">
      <section className="mkt-shell-bg mkt-home-hero">
        <div className="mkt-container" style={{ position: 'relative' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 42,
              alignItems: 'center',
            }}
          >
            <div className="mkt-hero-copy">
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--mkt-primary)',
                  marginBottom: 14,
                }}
              >
                {hero.label}
              </p>
              <h1
                style={{
                  fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)',
                  fontWeight: 900,
                  lineHeight: 1.02,
                  color: 'var(--mkt-dark)',
                  maxWidth: 720,
                  marginBottom: 24,
                }}
              >
                {before}
                <span className="mkt-gradient-text">{hero.headlineEmphasis}</span>
                {after}
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
                  lineHeight: 1.7,
                  color: 'var(--mkt-gray-600)',
                  maxWidth: 600,
                  marginBottom: 30,
                }}
              >
                {hero.subheadline}
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}>
                <ProfileCta cta={content.primaryCTA} size="lg">
                  <ArrowRight size={18} />
                </ProfileCta>
                <ProfileCta cta={content.secondaryCTA} variant="outline" size="lg">
                  <ArrowRight size={18} />
                </ProfileCta>
              </div>
              <div style={{ display: 'grid', gap: 10, maxWidth: 560 }}>
                {hero.points.map((point) => (
                  <div
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      color: 'var(--mkt-gray-800)',
                      fontWeight: 800,
                    }}
                  >
                    <CheckCircle2 size={19} color="var(--mkt-primary)" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {heroImage && (
              <div className="mkt-hero-media" style={{ position: 'relative' }}>
                <ClinicalImageFrame
                  src={heroImage.src}
                  alt={heroImage.alt}
                  ratio="1 / 1"
                  priority
                  style={{ borderRadius: 28 }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            label="What RehabSync does"
            title={content.positioning}
            subtitle="Each area below reflects what is available in the offering currently published."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {solutions.map((solution) => (
              <AnimatedItem key={solution.title}>
                <GlassPanel hover style={{ padding: 24, height: '100%' }}>
                  <h3 style={{ fontSize: 19, fontWeight: 900, marginBottom: 10 }}>
                    {solution.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--mkt-gray-600)',
                      lineHeight: 1.65,
                      marginBottom: 16,
                    }}
                  >
                    {solution.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {solution.capabilities.slice(0, 4).map((capability) => (
                      <span
                        key={capability}
                        style={{
                          fontSize: 12.5,
                          fontWeight: 800,
                          color: 'var(--mkt-gray-700)',
                          background: 'rgba(255,255,255,.6)',
                          border: '1px solid rgba(13,148,136,.1)',
                          padding: '6px 10px',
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

      {metrics.length > 0 && (
        <AnimatedSection className="mkt-section-band">
          <div className="mkt-container">
            <MetricRail
              metrics={metrics.map((metric, index) => ({
                value: metric.value,
                label: metric.label,
                accent:
                  index === 0
                    ? 'var(--mkt-primary)'
                    : index === 1
                      ? '#6366F1'
                      : 'var(--mkt-accent)',
              }))}
            />
          </div>
        </AnimatedSection>
      )}

      {/* Design goals sit after the measured metric rail, deliberately styled apart from it. */}
      <ImpactGoals config={resolved} />

      <section
        className="mkt-section-band"
        style={{
          background: 'linear-gradient(135deg, #07111f, #0F172A 48%, #0F766E 142%)',
          color: '#fff',
        }}
      >
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 30,
              alignItems: 'center',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 4.4vw, 3.6rem)',
                  fontWeight: 900,
                  lineHeight: 1.05,
                  marginBottom: 18,
                }}
              >
                Ready to see it with your own workflow?
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,.72)',
                  fontSize: 17,
                  lineHeight: 1.7,
                  maxWidth: 560,
                }}
              >
                Book a walkthrough or compare plans before you decide.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                <GradientButton href={content.primaryCTA.href} size="lg">
                  {content.primaryCTA.label} <MoveRight size={18} />
                </GradientButton>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {[
                ['Explore features', '/features'],
                ['Find your solution', '/solutions'],
                ['View pricing', '/pricing'],
                ['Read the FAQ', '/faq'],
              ].map(([label, href]) => (
                <Link key={href} href={href!} style={{ textDecoration: 'none' }}>
                  <GlassPanel
                    style={{ padding: 18, background: 'rgba(255,255,255,.1)', color: '#fff' }}
                    hover
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 14,
                        color: '#fff',
                        fontWeight: 900,
                      }}
                    >
                      {label}
                      <ArrowRight size={18} />
                    </span>
                  </GlassPanel>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
