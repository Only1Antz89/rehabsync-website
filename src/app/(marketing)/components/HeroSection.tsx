import { ArrowDown, ArrowRight, Activity, CalendarDays, CheckCircle2 } from 'lucide-react';
import { ClinicalImageFrame, GlassPanel, GradientButton } from './Glass';

const quickPoints = [
  'AI notes ready for approval',
  'Patient plans that keep moving',
  'Clinic signals in one workspace',
];

export function HeroSection() {
  return (
    <section
      className="mkt-shell-bg mkt-home-hero"
    >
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
            <h1
              style={{
                fontSize: 'clamp(2.85rem, 5.4vw, 4.8rem)',
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: 0,
                color: 'var(--mkt-dark)',
                maxWidth: 720,
                marginBottom: 24,
              }}
            >
              The Future of <span className="mkt-gradient-text">Physiotherapy</span> Runs in Sync
            </h1>
            <p
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                lineHeight: 1.7,
                color: 'var(--mkt-gray-600)',
                maxWidth: 570,
                marginBottom: 30,
              }}
            >
              RehabSync helps modern clinics reduce admin, guide patients between sessions, and turn
              AI-assisted movement context into clearer clinical decisions.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}>
              <GradientButton href="/demo" size="lg">
                Book a Demo <ArrowRight size={18} />
              </GradientButton>
              <GradientButton href="/features" variant="outline" size="lg">
                Explore Platform <ArrowRight size={18} />
              </GradientButton>
            </div>
            <div style={{ display: 'grid', gap: 10, maxWidth: 560 }}>
              {quickPoints.map((point) => (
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

          <div className="mkt-hero-media" style={{ position: 'relative' }}>
            <ClinicalImageFrame
              src="/marketing/ai-physio-hero.jpg"
              alt="Clinician guiding a rehab patient with AI movement tracking and RehabSync progress panels"
              ratio="1 / 1"
              priority
              style={{ borderRadius: 28 }}
            />
            <div
              className="mkt-soft-float"
              style={{
                position: 'absolute',
                right: -14,
                top: '11%',
                width: 'min(270px, 52vw)',
              }}
            >
              <GlassPanel
                tone="strong"
                style={{ padding: 18, background: 'rgba(255,255,255,.96)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <CalendarDays size={18} color="var(--mkt-primary)" />
                  <strong style={{ fontSize: 14 }}>Today&apos;s care loop</strong>
                </div>
                {[
                  ['09:00', 'Exercise review', 'In progress'],
                  ['10:00', 'Rehab session', 'Upcoming'],
                  ['11:00', 'AI follow-up', 'Ready'],
                ].map(([time, label, status]) => (
                  <div
                    key={time}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr',
                      gap: 10,
                      padding: '9px 0',
                      borderTop: '1px solid rgba(13,148,136,.1)',
                    }}
                  >
                    <span style={{ fontSize: 12, color: 'var(--mkt-gray-500)' }}>{time}</span>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 800, marginBottom: 2 }}>{label}</p>
                      <p style={{ fontSize: 11, color: 'var(--mkt-primary-dark)' }}>{status}</p>
                    </div>
                  </div>
                ))}
              </GlassPanel>
            </div>
            <GlassPanel
              tone="strong"
              className="mkt-soft-float"
              style={{
                position: 'absolute',
                left: -18,
                bottom: '8%',
                width: 'min(250px, 54vw)',
                padding: 18,
                animationDelay: '1.2s',
                background: 'rgba(255,255,255,.96)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <Activity size={18} color="var(--mkt-primary)" />
                <strong style={{ fontSize: 14 }}>Movement analysis</strong>
              </div>
              <div
                style={{
                  height: 8,
                  borderRadius: 8,
                  background: 'rgba(13,148,136,.12)',
                  overflow: 'hidden',
                  marginBottom: 10,
                }}
              >
                <div
                  className="mkt-progress-fill"
                  style={{ height: '100%', borderRadius: 8, background: 'var(--mkt-gradient)' }}
                />
              </div>
              <p style={{ fontSize: 12, color: 'var(--mkt-gray-600)' }}>
                92% form quality, ready for note draft
              </p>
            </GlassPanel>
          </div>
        </div>

        <div
          style={{
            marginTop: 38,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            color: 'var(--mkt-primary-dark)',
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          <span style={{ width: 1, height: 54, background: 'var(--mkt-primary)' }} />
          <span>Scroll to explore</span>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              border: '1px solid rgba(13,148,136,.28)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowDown size={18} />
          </span>
        </div>
      </div>
    </section>
  );
}
