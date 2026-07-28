import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';

/**
 * The on-page regulatory notice.
 *
 * The wording is controlled: it comes from the active profile's `regulatoryNotice`, and the API's
 * authorised statement is only shown when the API has explicitly flagged it as authorised. Anything
 * else falls back to the profile's neutral notice, so the page cannot drift into asserting approval,
 * certification, registration or exemption.
 */
export async function RegulatoryNotice({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  const resolved = config ?? (await getWebsiteConfig());
  const notice = resolved.regulatoryStatus.verifiedClaimAuthorised
    ? resolved.regulatoryStatus.statement
    : resolved.content.regulatoryNotice;

  return (
    <aside
      aria-label="Regulatory notice"
      style={{
        borderTop: '1px solid rgba(13,148,136,.14)',
        background: 'rgba(248,250,252,.9)',
        padding: '22px 0',
      }}
    >
      <div className="mkt-container">
        <p
          style={{
            fontSize: 13.5,
            lineHeight: 1.7,
            color: 'var(--mkt-gray-600)',
            maxWidth: 900,
          }}
        >
          {notice}
        </p>
        {/* Non-sensitive support diagnostics: which profile and revision produced this page. */}
        <p
          style={{
            marginTop: 10,
            fontSize: 11.5,
            color: 'var(--mkt-gray-500)',
            letterSpacing: '.02em',
          }}
          data-website-profile={resolved.profile}
          data-content-revision={resolved.contentRevision}
        >
          Offering: {resolved.content.displayName} · content revision {resolved.contentRevision}
        </p>
      </div>
    </aside>
  );
}
