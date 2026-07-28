import { Target } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { GlassPanel } from './Glass';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';

/**
 * Design goals — what RehabSync is built to achieve.
 *
 * These are deliberately rendered nowhere near the measured metric rail, and never share its styling.
 * Three things make the difference between an honest goal and a disguised claim, and all three are
 * enforced here rather than left to whoever writes the copy:
 *
 *   1. An unmissable section heading and a per-card "Goal" chip, so the framing travels with the
 *      number even if the card is screenshotted on its own.
 *   2. The `basis` is rendered under every target, not merely stored in the manifest. A reader can
 *      always see where a figure came from and how far to trust it.
 *   3. A closing statement that says plainly these are not measured results.
 *
 * The section is omitted entirely when the active profile declares no goals.
 */
export async function ImpactGoals({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const goals = visibleIn(content.impactGoals, content.profile);

  if (goals.length === 0) return null;

  return (
    <AnimatedSection className="mkt-section-band">
      <div className="mkt-container">
        <SectionHeading
          label="What we are working towards"
          title="The difference RehabSync is designed to make"
          subtitle="These are our design goals, not measured results. Each one says what it is based on so you can judge it for yourself."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 18,
          }}
        >
          {goals.map((goal) => (
            <AnimatedItem key={goal.metric}>
              <GlassPanel
                style={{
                  padding: 24,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  // A dashed border, distinct from the solid panels used for factual content, so the
                  // two never read as the same kind of statement even at a glance.
                  border: '1px dashed rgba(99,102,241,.42)',
                  background: 'rgba(99,102,241,.04)',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    alignSelf: 'flex-start',
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: '.08em',
                    textTransform: 'uppercase',
                    color: '#4f46e5',
                    background: 'rgba(99,102,241,.12)',
                    padding: '5px 10px',
                    borderRadius: 999,
                    marginBottom: 14,
                  }}
                >
                  <Target size={13} aria-hidden="true" />
                  Goal — not a measured result
                </span>

                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '.07em',
                    color: 'var(--mkt-gray-500)',
                    marginBottom: 6,
                  }}
                >
                  {goal.metric}
                </p>

                <p
                  style={{
                    fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                    fontWeight: 900,
                    lineHeight: 1.25,
                    color: 'var(--mkt-dark)',
                    marginBottom: 4,
                  }}
                >
                  {goal.target}
                </p>

                {goal.horizon && (
                  <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--mkt-gray-500)', marginBottom: 12 }}>
                    {goal.horizon}
                  </p>
                )}

                <p
                  style={{
                    color: 'var(--mkt-gray-600)',
                    lineHeight: 1.65,
                    fontSize: 14.5,
                    flex: 1,
                    marginBottom: 16,
                  }}
                >
                  {goal.description}
                </p>

                {/* The basis is rendered, not merely stored. A figure whose derivation is invisible is
                    indistinguishable from one that was invented. */}
                <p
                  style={{
                    fontSize: 12.5,
                    lineHeight: 1.6,
                    color: 'var(--mkt-gray-500)',
                    borderTop: '1px solid rgba(99,102,241,.16)',
                    paddingTop: 12,
                  }}
                >
                  <strong style={{ color: 'var(--mkt-gray-600)' }}>Based on:</strong> {goal.basis}
                </p>
              </GlassPanel>
            </AnimatedItem>
          ))}
        </div>

        <p
          style={{
            marginTop: 22,
            fontSize: 13.5,
            lineHeight: 1.7,
            color: 'var(--mkt-gray-500)',
            maxWidth: 820,
          }}
        >
          The targets above describe what RehabSync is designed to achieve. They are not measured
          outcomes, not a guarantee, and not results reported by customers. What any individual clinic
          experiences depends on its own workflow, patient mix and how the platform is used.
        </p>
      </div>
    </AnimatedSection>
  );
}
