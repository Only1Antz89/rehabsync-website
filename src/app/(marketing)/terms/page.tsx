import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('terms');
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

export default async function TermsOfServicePage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('terms');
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
            Terms of Service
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

          {/* 1. Agreement to Terms */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>1. Agreement to Terms</h2>
            <p style={pStyle}>
              These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement
              between you (&quot;you&quot; or &quot;User&quot;) and RehabSync Ltd
              (&quot;RehabSync&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), a company
              registered in England and Wales. By accessing or using the RehabSync platform,
              website, or any associated services (collectively, the &quot;Service&quot;), you agree
              to be bound by these Terms.
            </p>
            <p style={pStyle}>
              If you are entering into these Terms on behalf of a clinic, practice, or other
              organisation, you represent and warrant that you have the authority to bind that
              organisation to these Terms. In such cases, &quot;you&quot; refers to that
              organisation.
            </p>
            <p style={pStyle}>
              If you do not agree to these Terms, you must not access or use the Service.
            </p>
          </div>

          {/* 2. Description of Service */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>2. Description of Service</h2>
            <p style={pStyle}>
              RehabSync is a cloud-based, AI-powered practice management platform designed for
              physiotherapy clinics and rehabilitation professionals. The Service includes, but is
              not limited to:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>Clinical documentation and AI-assisted note generation</li>
              <li style={liStyle}>Patient management and scheduling</li>
              <li style={liStyle}>Exercise prescription and adherence tracking</li>
              <li style={liStyle}>Outcome measurement and analytics</li>
              <li style={liStyle}>Billing and invoicing tools</li>
              <li style={liStyle}>Team collaboration and workflow automation</li>
            </ul>
            <p style={pStyle}>
              RehabSync is a practice management tool and does not provide medical advice, diagnosis,
              or treatment. Clinical decisions remain the sole responsibility of qualified healthcare
              professionals.
            </p>
          </div>

          {/* 3. User Accounts */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>3. User Accounts</h2>
            <p style={pStyle}>
              To access most features of the Service, you must create an account. You agree to:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                Provide accurate, current, and complete registration information
              </li>
              <li style={liStyle}>
                Maintain the security and confidentiality of your login credentials
              </li>
              <li style={liStyle}>
                Promptly notify us of any unauthorised access to or use of your account
              </li>
              <li style={liStyle}>
                Accept responsibility for all activities that occur under your account
              </li>
            </ul>
            <p style={pStyle}>
              We reserve the right to suspend or terminate accounts that violate these Terms, remain
              inactive for an extended period, or pose a security risk to the platform.
            </p>
          </div>

          {/* 4. Acceptable Use */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>4. Acceptable Use</h2>
            <p style={pStyle}>
              You agree to use the Service only for lawful purposes and in accordance with these
              Terms. You must not:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                Use the Service in any way that violates applicable local, national, or
                international law or regulation
              </li>
              <li style={liStyle}>
                Attempt to gain unauthorised access to any part of the Service, other users&apos;
                accounts, or any systems or networks connected to the Service
              </li>
              <li style={liStyle}>
                Transmit any malware, viruses, or other harmful code through the Service
              </li>
              <li style={liStyle}>
                Use the Service to store or process data in violation of patient confidentiality
                obligations or data protection laws
              </li>
              <li style={liStyle}>
                Reverse engineer, decompile, or disassemble any part of the Service
              </li>
              <li style={liStyle}>
                Use automated tools to scrape, crawl, or extract data from the Service without our
                prior written consent
              </li>
              <li style={liStyle}>
                Resell, sublicense, or redistribute access to the Service to third parties
              </li>
            </ul>
          </div>

          {/* 5. Intellectual Property */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>5. Intellectual Property</h2>
            <p style={pStyle}>
              The Service and its original content, features, functionality, and underlying
              technology are owned by RehabSync Ltd and are protected by copyright, trademark,
              patent, and other intellectual property laws of England and Wales and international
              treaties.
            </p>
            <p style={pStyle}>
              You retain full ownership of any data, content, or materials you upload to or create
              within the Service (&quot;User Content&quot;). By using the Service, you grant
              RehabSync a limited, non-exclusive, worldwide licence to host, store, process, and
              display your User Content solely for the purpose of providing and improving the
              Service.
            </p>
            <p style={pStyle}>
              RehabSync branding, logos, and trademarks may not be used without our prior written
              permission.
            </p>
          </div>

          {/* 6. Payment Terms */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>6. Payment Terms</h2>

            <h3 style={h3Style}>6.1 Subscription Plans</h3>
            <p style={pStyle}>
              Access to the Service is offered through tiered subscription plans. Plan details,
              features, and pricing are published on our{' '}
              <Link href="/pricing" style={{ color: 'var(--mkt-primary, #0D9488)' }}>
                pricing page
              </Link>{' '}
              and may be updated from time to time. All prices are stated in British Pounds (GBP)
              and are exclusive of VAT unless otherwise indicated.
            </p>

            <h3 style={h3Style}>6.2 Billing</h3>
            <p style={pStyle}>
              Subscriptions are billed in advance on a monthly or annual basis, depending on your
              selected billing cycle. Payment is due on the date shown on your invoice. We accept
              payment by credit card, debit card, and direct debit.
            </p>

            <h3 style={h3Style}>6.3 Late Payments</h3>
            <p style={pStyle}>
              If payment is not received within 14 days of the due date, we reserve the right to
              suspend access to the Service until the outstanding balance is settled. Repeated
              payment failures may result in account downgrade or termination.
            </p>
          </div>

          {/* 7. Cancellation and Refunds */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>7. Cancellation and Refunds</h2>
            <p style={pStyle}>
              You may cancel your subscription at any time from your account settings. Cancellation
              takes effect at the end of your current billing period, and you will retain access to
              the Service until that date.
            </p>
            <p style={pStyle}>
              Annual subscriptions cancelled within the first 14 days of the initial purchase are
              eligible for a full refund. After this period, no refunds will be issued for partial
              billing periods. Monthly subscriptions are non-refundable.
            </p>
            <p style={pStyle}>
              Upon cancellation, you may export your data within 30 days. After this period, your
              data will be securely deleted in accordance with our data retention policies and
              applicable law.
            </p>
          </div>

          {/* 8. Limitation of Liability */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>8. Limitation of Liability</h2>
            <p style={pStyle}>
              To the maximum extent permitted by law, RehabSync and its directors, employees,
              agents, and affiliates shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, including but not limited to loss of profits,
              data, revenue, goodwill, or business opportunity, arising out of or in connection
              with your use of the Service.
            </p>
            <p style={pStyle}>
              Our total aggregate liability for any claims arising under or related to these Terms
              shall not exceed the total fees paid by you to RehabSync in the 12 months immediately
              preceding the event giving rise to the claim.
            </p>
            <p style={pStyle}>
              Nothing in these Terms excludes or limits our liability for death or personal injury
              caused by negligence, fraud or fraudulent misrepresentation, or any other liability
              that cannot be excluded or limited under English law.
            </p>
          </div>

          {/* 9. Indemnification */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>9. Indemnification</h2>
            <p style={pStyle}>
              You agree to indemnify, defend, and hold harmless RehabSync and its officers,
              directors, employees, and agents from and against any claims, damages, losses,
              liabilities, costs, and expenses (including reasonable legal fees) arising out of or
              related to:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>Your use or misuse of the Service</li>
              <li style={liStyle}>Your breach of these Terms</li>
              <li style={liStyle}>
                Your violation of any applicable law or regulation, including data protection
                legislation
              </li>
              <li style={liStyle}>
                Any claim by a third party arising from your User Content or your use of clinical
                data processed through the Service
              </li>
            </ul>
          </div>

          {/* 10. Data Processing */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>10. Data Processing</h2>
            <p style={pStyle}>
              Our processing of personal data is governed by our{' '}
              <Link href="/privacy" style={{ color: 'var(--mkt-primary, #0D9488)' }}>
                Privacy Policy
              </Link>
              . Where we process personal data on your behalf as a data processor, the terms of our
              Data Processing Agreement (DPA) apply. The DPA is incorporated into these Terms by
              reference and is available upon request.
            </p>
            <p style={pStyle}>
              You are responsible for ensuring that your use of the Service complies with all
              applicable data protection laws, including the UK GDPR and the Data Protection Act
              2018. This includes obtaining any necessary consents from patients before processing
              their data through the Service.
            </p>
            <p style={pStyle}>
              Kinetix treatment-intelligence features are enabled by default for client records. Only
              de-identified, banded or coded clinical markers are made available to Kinetix; names,
              email addresses, exact dates of birth, exact ages, postcodes and other direct
              identifiers are not sent to Kinetix. Clients may opt out of Kinetix marker sharing from
              their account settings, and clinics should explain this setting to clients where they
              manage access on a client&apos;s behalf.
            </p>
          </div>

          {/* 11. Modifications to Terms */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>11. Modifications to Terms</h2>
            <p style={pStyle}>
              We reserve the right to modify these Terms at any time. When we make material changes,
              we will provide at least 30 days&apos; notice via email or a prominent notice within
              the Service before the updated Terms take effect. Your continued use of the Service
              after the effective date constitutes acceptance of the revised Terms.
            </p>
            <p style={pStyle}>
              If you do not agree with the modified Terms, you must stop using the Service and may
              cancel your subscription in accordance with Section 7.
            </p>
          </div>

          {/* 12. Governing Law */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>12. Governing Law</h2>
            <p style={pStyle}>
              These Terms shall be governed by and construed in accordance with the laws of England
              and Wales, without regard to conflict of law principles. Any disputes arising out of
              or in connection with these Terms shall be subject to the exclusive jurisdiction of the
              courts of England and Wales.
            </p>
            <p style={pStyle}>
              If any provision of these Terms is found to be unenforceable or invalid, that
              provision shall be limited or eliminated to the minimum extent necessary so that the
              remaining provisions remain in full force and effect.
            </p>
          </div>

          {/* 13. Contact Information */}
          <div style={{ marginBottom: 0 }}>
            <h2 style={h2Style}>13. Contact Information</h2>
            <p style={pStyle}>
              If you have any questions about these Terms, please contact us:
            </p>
            <p style={pStyle}>
              <strong>RehabSync Ltd</strong>
              <br />
              Legal Department
              <br />
              Email:{' '}
              <a
                href="mailto:legal@rehabsync.com"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                legal@rehabsync.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
