import { CalendarDays, CheckCircle2, FileText, Users } from 'lucide-react';
import type { WebsiteOfferingProfile } from '@/lib/profiles/types';

/**
 * A profile-specific illustration of the product interface.
 *
 * This replaces the stock photography the site previously used. Neither is a real screenshot, but the
 * difference matters: a photograph of a clinician at a laptop implies nothing verifiable, whereas a
 * fabricated screenshot would show capabilities the offering may not include and would be read as
 * evidence of what the software does.
 *
 * So this renders a schematic drawn FROM the active manifest — it can only ever show capabilities the
 * published profile actually offers — and labels itself as an illustration. It carries no clinical
 * values: no scores, no percentages, no risk bands, no predicted dates. The panels show structure
 * (a diary, a plan, a record), never a reading.
 *
 * When real per-profile product captures exist, replace this component's body with them. The
 * `minProfile` rules still apply: a capture containing a disabled clinical feature is not publishable
 * in a profile that does not include it, whatever its caption says.
 */

/** A diary strip. Times and labels only — no clinical content of any kind. */
function DiaryPanel() {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        border: '1px solid rgba(13,148,136,.14)',
        padding: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <CalendarDays size={16} color="var(--mkt-primary)" />
        <strong style={{ fontSize: 13 }}>Today</strong>
      </div>
      {[
        ['09:00', 'Initial assessment'],
        ['10:00', 'Follow-up'],
        ['11:30', 'Review'],
      ].map(([time, label]) => (
        <div
          key={time}
          style={{
            display: 'grid',
            gridTemplateColumns: '46px 1fr',
            gap: 10,
            padding: '8px 0',
            borderTop: '1px solid rgba(13,148,136,.09)',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 11.5, color: 'var(--mkt-gray-500)' }}>{time}</span>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--mkt-gray-700)' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * A capability list drawn from the manifest. This is what makes the illustration profile-honest —
 * it cannot show a module the published offering does not include.
 */
function ModulePanel({ content }: { content: WebsiteOfferingProfile }) {
  const modules = content.features.slice(0, 5).map((feature) => feature.title);

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        border: '1px solid rgba(13,148,136,.14)',
        padding: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Users size={16} color="var(--mkt-primary)" />
        <strong style={{ fontSize: 13 }}>Workspace</strong>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {modules.map((module) => (
          <div
            key={module}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12.5,
              fontWeight: 700,
              color: 'var(--mkt-gray-700)',
            }}
          >
            <CheckCircle2 size={13} color="var(--mkt-primary)" style={{ flexShrink: 0 }} />
            {module}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A record card. Field labels with blanked values — structure without fabricated content. */
function RecordPanel() {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        border: '1px solid rgba(13,148,136,.14)',
        padding: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <FileText size={16} color="var(--mkt-primary)" />
        <strong style={{ fontSize: 13 }}>Patient record</strong>
      </div>
      {['Subjective', 'Objective', 'Plan'].map((field) => (
        <div key={field} style={{ marginBottom: 10 }}>
          <p
            style={{
              fontSize: 10.5,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '.06em',
              color: 'var(--mkt-gray-500)',
              marginBottom: 4,
            }}
          >
            {field}
          </p>
          {/* Blanked lines rather than invented clinical text. */}
          <div style={{ display: 'grid', gap: 4 }}>
            <span style={{ height: 6, borderRadius: 3, background: 'rgba(13,148,136,.13)' }} />
            <span
              style={{ height: 6, borderRadius: 3, background: 'rgba(13,148,136,.13)', width: '72%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductIllustration({
  content,
  compact = false,
}: {
  content: WebsiteOfferingProfile;
  compact?: boolean;
}) {
  return (
    <figure style={{ margin: 0 }}>
      <div
        style={{
          background: 'linear-gradient(150deg, rgba(13,148,136,.10), rgba(99,102,241,.08))',
          borderRadius: 24,
          border: '1px solid rgba(13,148,136,.16)',
          padding: 18,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 14,
        }}
      >
        <DiaryPanel />
        <ModulePanel content={content} />
        {!compact && <RecordPanel />}
      </div>
      <figcaption
        style={{
          marginTop: 10,
          fontSize: 12,
          lineHeight: 1.6,
          color: 'var(--mkt-gray-500)',
        }}
      >
        Illustration of the {content.displayName.split('—')[1]?.trim() ?? 'RehabSync'} workspace. Not a
        screenshot — the modules shown are drawn from the capabilities in this offering, and no
        clinical values, scores or patient data are depicted.
      </figcaption>
    </figure>
  );
}
