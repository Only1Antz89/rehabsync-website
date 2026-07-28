import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('privacy');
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

export default async function PrivacyPolicyPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('privacy');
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
            Privacy Policy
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

          {/* 1. Introduction */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>1. Introduction</h2>
            <p style={pStyle}>
              RehabSync Ltd (&quot;RehabSync&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              is committed to protecting the privacy and security of the personal data we process.
              This Privacy Policy explains how we collect, use, store, and share information when you
              use our AI-powered physiotherapy platform, visit our website, or interact with our
              services.
            </p>
            <p style={pStyle}>
              We act as a data processor on behalf of the clinics and practitioners
              (&quot;Customers&quot;) who use RehabSync to manage their practices. For clinical and
              patient data, our Customers are the data controllers and determine the purposes and
              means of processing. This policy covers data we collect directly from you as a visitor,
              account holder, or platform user.
            </p>
          </div>

          {/* 2. Information We Collect */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>2. Information We Collect</h2>

            <h3 style={h3Style}>2.1 Personal Information</h3>
            <p style={pStyle}>
              When you create an account or interact with our platform, we may collect:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>Full name, email address, and phone number</li>
              <li style={liStyle}>Professional credentials and registration numbers</li>
              <li style={liStyle}>Billing address and payment information</li>
              <li style={liStyle}>Job title and clinic affiliation</li>
              <li style={liStyle}>Profile photograph (optional)</li>
            </ul>

            <h3 style={h3Style}>2.2 Usage Data</h3>
            <p style={pStyle}>
              We automatically collect certain information about how you interact with our services:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>Device type, browser, operating system, and IP address</li>
              <li style={liStyle}>Pages visited, features used, and session duration</li>
              <li style={liStyle}>Referring URLs and search terms</li>
              <li style={liStyle}>Crash reports and performance metrics</li>
            </ul>

            <h3 style={h3Style}>2.3 Clinical Data</h3>
            <p style={pStyle}>
              On behalf of our Customers, the platform processes clinical and patient data including:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>Patient names, contact details, and demographic information</li>
              <li style={liStyle}>Clinical notes, assessment records, and treatment plans</li>
              <li style={liStyle}>Exercise prescriptions and adherence data</li>
              <li style={liStyle}>Outcome measures, progress photographs, and uploaded documents</li>
            </ul>
            <p style={pStyle}>
              Clinical data is processed strictly in accordance with the Data Processing Agreement
              between RehabSync and the Customer. We do not use clinical data for our own purposes
              outside of providing the agreed services.
            </p>
          </div>

          {/* 3. How We Use Your Information */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>3. How We Use Your Information</h2>
            <p style={pStyle}>We process personal data for the following purposes:</p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Service delivery:</strong> To provide, operate, and maintain the RehabSync
                platform and its features
              </li>
              <li style={liStyle}>
                <strong>Account management:</strong> To create and manage your user account,
                authenticate access, and provide customer support
              </li>
              <li style={liStyle}>
                <strong>Billing:</strong> To process payments, send invoices, and manage
                subscriptions
              </li>
              <li style={liStyle}>
                <strong>Communication:</strong> To send transactional emails, service updates, and
                (with consent) marketing communications
              </li>
              <li style={liStyle}>
                <strong>Improvement:</strong> To analyse usage patterns, diagnose technical issues,
                and improve our platform
              </li>
              <li style={liStyle}>
                <strong>Security:</strong> To detect, prevent, and respond to fraud, abuse, or
                security incidents
              </li>
              <li style={liStyle}>
                <strong>Legal compliance:</strong> To comply with applicable laws, regulations, and
                legal processes
              </li>
            </ul>
          </div>

          {/* 4. Data Storage and Security */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>4. Data Storage and Security</h2>
            <p style={pStyle}>
              All data is stored on servers located within the United Kingdom and the European
              Economic Area. We use industry-standard security measures to protect your data,
              including:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                Encryption in transit (TLS 1.2+) and at rest (AES-256)
              </li>
              <li style={liStyle}>
                Strict access controls with role-based permissions and multi-factor authentication
              </li>
              <li style={liStyle}>
                Regular security audits, penetration testing, and vulnerability assessments
              </li>
              <li style={liStyle}>
                Automated backups with point-in-time recovery capabilities
              </li>
              <li style={liStyle}>
                Tenant isolation ensuring each clinic&apos;s data is logically separated at the
                database level
              </li>
            </ul>
            <p style={pStyle}>
              While we take every reasonable precaution to protect your data, no method of
              transmission or storage is completely secure. We cannot guarantee absolute security
              but are committed to promptly addressing any breaches in accordance with our
              obligations under UK GDPR.
            </p>
          </div>

          {/* 5. Data Sharing */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>5. Data Sharing</h2>
            <p style={pStyle}>
              We do not sell your personal data. We may share information with the following
              categories of recipients:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Service providers:</strong> Trusted third parties who help us deliver the
                platform (e.g., cloud hosting, payment processing, email delivery), bound by
                contractual obligations to protect your data
              </li>
              <li style={liStyle}>
                <strong>Your organisation:</strong> If you use RehabSync through a clinic or
                practice, your account administrator may access certain information related to your
                use of the service
              </li>
              <li style={liStyle}>
                <strong>Legal authorities:</strong> When required by law, court order, or to protect
                our rights, safety, or property
              </li>
              <li style={liStyle}>
                <strong>Business transfers:</strong> In the event of a merger, acquisition, or sale
                of assets, your data may be transferred as part of that transaction
              </li>
            </ul>
          </div>

          {/* 6. Your Rights */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>6. Your Rights</h2>
            <p style={pStyle}>
              Under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act
              2018, you have the following rights:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Right of access:</strong> Request a copy of the personal data we hold about
                you
              </li>
              <li style={liStyle}>
                <strong>Right to rectification:</strong> Request correction of inaccurate or
                incomplete data
              </li>
              <li style={liStyle}>
                <strong>Right to erasure:</strong> Request deletion of your personal data where
                there is no compelling reason for continued processing
              </li>
              <li style={liStyle}>
                <strong>Right to restrict processing:</strong> Request that we limit how we use your
                data in certain circumstances
              </li>
              <li style={liStyle}>
                <strong>Right to data portability:</strong> Request your data in a structured,
                commonly used, and machine-readable format
              </li>
              <li style={liStyle}>
                <strong>Right to object:</strong> Object to processing based on legitimate interests
                or for direct marketing purposes
              </li>
              <li style={liStyle}>
                <strong>Rights related to automated decision-making:</strong> Not be subject to
                decisions based solely on automated processing that produce legal or similarly
                significant effects
              </li>
            </ul>
            <p style={pStyle}>
              To exercise any of these rights, please contact us at{' '}
              <a
                href="mailto:privacy@rehabsync.com"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                privacy@rehabsync.com
              </a>
              . We will respond to your request within 30 days. If you are a patient whose data is
              processed through RehabSync on behalf of a clinic, please direct your request to the
              relevant clinic in the first instance.
            </p>
          </div>

          {/* 7. Cookies */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>7. Cookies</h2>
            <p style={pStyle}>
              We use cookies and similar tracking technologies to enhance your experience, analyse
              usage, and support our marketing efforts. Essential cookies are required for the
              platform to function correctly. Analytics and marketing cookies are only set with your
              consent.
            </p>
            <p style={pStyle}>
              For detailed information about the cookies we use and how to manage your preferences,
              please see our{' '}
              <Link
                href="/cookies"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>

          {/* 8. Data Retention */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>8. Data Retention</h2>
            <p style={pStyle}>
              We retain personal data only for as long as necessary to fulfil the purposes for which
              it was collected, or as required by law. Specific retention periods include:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Account data:</strong> Retained for the duration of your account and up to
                90 days after deletion, to allow for account recovery
              </li>
              <li style={liStyle}>
                <strong>Clinical data:</strong> Retained in accordance with the Customer&apos;s data
                retention policies and applicable healthcare regulations (typically a minimum of 8
                years for adult records under NHS guidelines)
              </li>
              <li style={liStyle}>
                <strong>Billing records:</strong> Retained for 7 years to comply with HMRC
                requirements
              </li>
              <li style={liStyle}>
                <strong>Usage and analytics data:</strong> Retained in anonymised or aggregated form
                for up to 26 months
              </li>
            </ul>
            <p style={pStyle}>
              When data is no longer required, it is securely deleted or anonymised so that it can
              no longer be associated with you.
            </p>
          </div>

          {/* 9. Children's Privacy */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>9. Children&apos;s Privacy</h2>
            <p style={pStyle}>
              RehabSync is designed for use by healthcare professionals and adult patients. We do
              not knowingly collect personal data from children under the age of 16 without
              verifiable parental or guardian consent. Where a clinic uses RehabSync to manage the
              care of a patient under 16, the clinic is responsible for ensuring appropriate consent
              has been obtained in line with their professional obligations.
            </p>
            <p style={pStyle}>
              If we become aware that we have inadvertently collected personal data from a child
              without appropriate consent, we will take steps to delete that information promptly.
            </p>
          </div>

          {/* 10. Changes to This Policy */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>10. Changes to This Policy</h2>
            <p style={pStyle}>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices, technology, or legal requirements. When we make material changes, we will
              notify you by email or by posting a prominent notice within the platform at least 30
              days before the changes take effect. The &quot;Last updated&quot; date at the top of
              this page indicates when the policy was most recently revised.
            </p>
          </div>

          {/* 11. Contact Us */}
          <div style={{ marginBottom: 0 }}>
            <h2 style={h2Style}>11. Contact Us</h2>
            <p style={pStyle}>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our
              data practices, please contact us:
            </p>
            <p style={pStyle}>
              <strong>RehabSync Ltd</strong>
              <br />
              Data Protection Officer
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
              You also have the right to lodge a complaint with the Information Commissioner&apos;s
              Office (ICO) if you believe your data protection rights have been infringed. You can
              contact the ICO at{' '}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                ico.org.uk
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
