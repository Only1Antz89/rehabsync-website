import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('cookies');
}

const sectionStyle: React.CSSProperties = {
  marginBottom: '2rem',
};

const h2Style: React.CSSProperties = {
  fontSize: '1.375rem',
  fontWeight: 700,
  color: 'var(--mkt-dark, #0F172A)',
  marginBottom: '0.75rem',
  lineHeight: 1.3,
};

const h3Style: React.CSSProperties = {
  fontSize: '1.125rem',
  fontWeight: 600,
  color: 'var(--mkt-dark, #0F172A)',
  marginBottom: '0.5rem',
  marginTop: '1.25rem',
  lineHeight: 1.4,
};

const pStyle: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: 1.75,
  color: 'var(--mkt-gray-600, #475569)',
  marginBottom: '0.75rem',
};

const ulStyle: React.CSSProperties = {
  paddingLeft: '1.5rem',
  marginBottom: '0.75rem',
};

const liStyle: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: 1.75,
  color: 'var(--mkt-gray-600, #475569)',
  marginBottom: '0.35rem',
};

const tableStyle: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
  marginBottom: '1.5rem',
  fontSize: '0.875rem',
};

const thStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: '0.75rem',
  borderBottom: '2px solid var(--mkt-gray-200, #E2E8F0)',
  color: 'var(--mkt-dark, #0F172A)',
  fontWeight: 600,
  fontSize: '0.8125rem',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
};

const tdStyle: React.CSSProperties = {
  padding: '0.75rem',
  borderBottom: '1px solid var(--mkt-gray-100, #F1F5F9)',
  color: 'var(--mkt-gray-600, #475569)',
  verticalAlign: 'top',
  lineHeight: 1.5,
};

export default async function CookiePolicyPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('cookies');
  return (
    <section
      className="mkt-section"
      style={{
        background: 'var(--mkt-gray-50, #F8FAFC)',
        padding: '4rem 1.5rem',
        minHeight: '60vh',
      }}
    >
      <div
        className="mkt-container"
        style={{
          maxWidth: '780px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--mkt-gray-200, #E2E8F0)',
            borderRadius: '12px',
            padding: '3rem',
          }}
        >
          <h1
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--mkt-dark, #0F172A)',
              marginBottom: '0.5rem',
            }}
          >
            Cookie Policy
          </h1>
          <p
            style={{
              fontSize: '0.875rem',
              color: 'var(--mkt-gray-400, #94A3B8)',
              marginBottom: '2.5rem',
            }}
          >
            Last updated: 1 March 2026
          </p>

          {/* 1. What Are Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>1. What Are Cookies</h2>
            <p style={pStyle}>
              Cookies are small text files that are placed on your device (computer, tablet, or
              mobile phone) when you visit a website. They are widely used to make websites work
              more efficiently, provide a better browsing experience, and supply information to
              the site owner.
            </p>
            <p style={pStyle}>
              Cookies may be set by the website you are visiting (&quot;first-party cookies&quot;)
              or by third-party services that provide content or functionality on the page
              (&quot;third-party cookies&quot;). They can persist for varying lengths of time:
              &quot;session cookies&quot; are deleted when you close your browser, while
              &quot;persistent cookies&quot; remain on your device until they expire or you delete
              them.
            </p>
          </div>

          {/* 2. How We Use Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>2. How We Use Cookies</h2>
            <p style={pStyle}>
              RehabSync uses cookies and similar technologies (such as local storage and pixel tags)
              to:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                Keep you signed in and maintain your session as you navigate the platform
              </li>
              <li style={liStyle}>
                Remember your preferences and settings between visits
              </li>
              <li style={liStyle}>
                Understand how visitors use our website so we can improve the experience
              </li>
              <li style={liStyle}>
                Measure the effectiveness of our marketing campaigns
              </li>
              <li style={liStyle}>
                Protect the security of your account and prevent fraud
              </li>
            </ul>
          </div>

          {/* 3. Types of Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>3. Types of Cookies We Use</h2>

            <h3 style={h3Style}>3.1 Essential Cookies</h3>
            <p style={pStyle}>
              These cookies are strictly necessary for the platform to function. They enable core
              features such as authentication, session management, and security. You cannot opt out
              of essential cookies as the Service would not work without them.
            </p>

            <h3 style={h3Style}>3.2 Analytics Cookies</h3>
            <p style={pStyle}>
              Analytics cookies help us understand how visitors interact with our website by
              collecting anonymous, aggregated data. This information helps us identify areas for
              improvement and measure the performance of our content and features.
            </p>

            <h3 style={h3Style}>3.3 Functional Cookies</h3>
            <p style={pStyle}>
              Functional cookies allow the platform to remember choices you make (such as your
              preferred language, timezone, or display settings) and provide enhanced, personalised
              features. They may also be used to provide services you have requested, such as
              watching a video or commenting on a blog.
            </p>

            <h3 style={h3Style}>3.4 Marketing Cookies</h3>
            <p style={pStyle}>
              Marketing cookies are used to track visitors across websites and display relevant
              advertisements. They help us measure the effectiveness of our advertising campaigns
              and limit the number of times you see a particular advert. These cookies are only set
              with your explicit consent.
            </p>
          </div>

          {/* 4. Cookie Table */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>4. Cookies We Use</h2>
            <p style={pStyle}>
              The following tables list the specific cookies used on the RehabSync platform and
              website.
            </p>

            <h3 style={h3Style}>Essential Cookies</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Cookie Name</th>
                    <th style={thStyle}>Purpose</th>
                    <th style={thStyle}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tdStyle}><code>rs_session</code></td>
                    <td style={tdStyle}>Maintains your authenticated session</td>
                    <td style={tdStyle}>Session</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>rs_csrf</code></td>
                    <td style={tdStyle}>Protects against cross-site request forgery attacks</td>
                    <td style={tdStyle}>Session</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>rs_tenant</code></td>
                    <td style={tdStyle}>Identifies the active clinic workspace</td>
                    <td style={tdStyle}>Session</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>rs_cookie_consent</code></td>
                    <td style={tdStyle}>Records your cookie consent preferences</td>
                    <td style={tdStyle}>1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 style={h3Style}>Analytics Cookies</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Cookie Name</th>
                    <th style={thStyle}>Purpose</th>
                    <th style={thStyle}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tdStyle}><code>_rs_analytics</code></td>
                    <td style={tdStyle}>Tracks page views and feature usage anonymously</td>
                    <td style={tdStyle}>26 months</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>_rs_analytics_session</code></td>
                    <td style={tdStyle}>Groups page views into a single browsing session</td>
                    <td style={tdStyle}>30 minutes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 style={h3Style}>Functional Cookies</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Cookie Name</th>
                    <th style={thStyle}>Purpose</th>
                    <th style={thStyle}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tdStyle}><code>rs_locale</code></td>
                    <td style={tdStyle}>Remembers your language and region preferences</td>
                    <td style={tdStyle}>1 year</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>rs_theme</code></td>
                    <td style={tdStyle}>Stores your display theme preference (light/dark)</td>
                    <td style={tdStyle}>1 year</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>rs_sidebar</code></td>
                    <td style={tdStyle}>Remembers sidebar collapsed/expanded state</td>
                    <td style={tdStyle}>1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 style={h3Style}>Marketing Cookies</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Cookie Name</th>
                    <th style={thStyle}>Purpose</th>
                    <th style={thStyle}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tdStyle}><code>_rs_utm</code></td>
                    <td style={tdStyle}>Tracks which marketing campaign brought you to our site</td>
                    <td style={tdStyle}>90 days</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><code>_rs_ref</code></td>
                    <td style={tdStyle}>Records the referral source for attribution</td>
                    <td style={tdStyle}>90 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Managing Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>5. Managing Cookies</h2>
            <p style={pStyle}>
              When you first visit RehabSync, you will be presented with a cookie consent banner
              that allows you to accept or decline non-essential cookies. You can change your
              preferences at any time by clicking the &quot;Cookie Settings&quot; link in the
              website footer.
            </p>
            <p style={pStyle}>
              You can also control cookies through your browser settings. Most browsers allow you
              to view, delete, and block cookies from specific or all websites. Please note that
              disabling essential cookies will prevent the platform from functioning correctly.
              Instructions for managing cookies in common browsers:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Chrome:</strong> Settings &gt; Privacy and Security &gt; Cookies and other
                site data
              </li>
              <li style={liStyle}>
                <strong>Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and
                Site Data
              </li>
              <li style={liStyle}>
                <strong>Safari:</strong> Preferences &gt; Privacy &gt; Manage Website Data
              </li>
              <li style={liStyle}>
                <strong>Edge:</strong> Settings &gt; Cookies and site permissions &gt; Manage and
                delete cookies and site data
              </li>
            </ul>
          </div>

          {/* 6. Third-Party Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>6. Third-Party Cookies</h2>
            <p style={pStyle}>
              Some cookies on our website are placed by third-party services that we use to enhance
              functionality and understand usage. These third parties have their own privacy
              policies governing how they use the data collected. We work with the following
              categories of third-party providers:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Analytics providers:</strong> Help us measure website traffic and user
                behaviour in aggregate
              </li>
              <li style={liStyle}>
                <strong>Payment processors:</strong> Set cookies necessary to process payments
                securely
              </li>
              <li style={liStyle}>
                <strong>Customer support tools:</strong> May set cookies to provide live chat or
                support ticket functionality
              </li>
            </ul>
            <p style={pStyle}>
              We do not allow third-party advertising networks to set cookies on RehabSync.
            </p>
          </div>

          {/* 7. Changes to This Policy */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>7. Changes to This Policy</h2>
            <p style={pStyle}>
              We may update this Cookie Policy from time to time to reflect changes in the cookies
              we use or for other operational, legal, or regulatory reasons. When changes are made,
              we will update the &quot;Last updated&quot; date at the top of this page and, where
              appropriate, notify you via our cookie consent banner.
            </p>
          </div>

          {/* 8. Contact Us */}
          <div style={{ marginBottom: 0 }}>
            <h2 style={h2Style}>8. Contact Us</h2>
            <p style={pStyle}>
              If you have questions about our use of cookies or this policy, please contact us:
            </p>
            <p style={pStyle}>
              <strong>RehabSync Ltd</strong>
              <br />
              Email:{' '}
              <a
                href="mailto:privacy@rehabsync.com"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                privacy@rehabsync.com
              </a>
            </p>
            <p style={pStyle}>
              For more information about how we handle your personal data, please read our{' '}
              <Link href="/privacy" style={{ color: 'var(--mkt-primary, #0D9488)' }}>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
