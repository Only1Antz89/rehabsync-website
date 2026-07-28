import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('accessibility');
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

export default async function AccessibilityPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('accessibility');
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
            Accessibility Statement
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

          {/* 1. Our Commitment */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>1. Our Commitment</h2>
            <p style={pStyle}>
              RehabSync is committed to ensuring that our platform is accessible to all users,
              including people with disabilities. As a healthcare technology provider, we believe
              that digital accessibility is not just a legal requirement but a fundamental part of
              delivering inclusive, equitable care.
            </p>
            <p style={pStyle}>
              We strive to provide a consistent, usable experience for everyone — whether you are a
              clinician documenting a session, a practice manager reviewing analytics, or a patient
              completing an exercise programme. Accessibility is embedded in our design and
              development process, not treated as an afterthought.
            </p>
          </div>

          {/* 2. Accessibility Standards */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>2. Accessibility Standards</h2>
            <p style={pStyle}>
              RehabSync targets conformance with the Web Content Accessibility Guidelines (WCAG) 2.1
              at Level AA. WCAG is the internationally recognised standard for web accessibility,
              developed by the World Wide Web Consortium (W3C). Level AA compliance means that we
              address the most common barriers that users with disabilities encounter online.
            </p>
            <p style={pStyle}>
              We also aim to comply with the Equality Act 2010 and the Public Sector Bodies
              (Websites and Mobile Applications) Accessibility Regulations 2018 where applicable to
              our Customers. Our ongoing goal is to ensure the platform meets or exceeds these
              standards across all features and pages.
            </p>
          </div>

          {/* 3. What We Do */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>3. What We Do</h2>
            <p style={pStyle}>
              We have implemented the following measures to support accessibility across the
              RehabSync platform:
            </p>

            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>Keyboard navigation:</strong> All interactive elements — including forms,
                buttons, menus, and modals — can be accessed and operated using a keyboard alone.
                Visible focus indicators are provided to help keyboard users track their position
                on the page.
              </li>
              <li style={liStyle}>
                <strong>Screen reader compatibility:</strong> The platform is built with semantic
                HTML and ARIA (Accessible Rich Internet Applications) attributes to ensure that
                screen readers can accurately interpret and convey page structure, content, and
                interactive controls.
              </li>
              <li style={liStyle}>
                <strong>Colour contrast:</strong> Text and interactive elements meet WCAG AA
                contrast ratio requirements (a minimum of 4.5:1 for normal text and 3:1 for large
                text). We avoid relying on colour alone to convey information, using icons, labels,
                and patterns alongside colour cues.
              </li>
              <li style={liStyle}>
                <strong>Text resizing:</strong> The platform supports browser-level text resizing up
                to 200% without loss of content or functionality. Layouts are responsive and adapt
                to different screen sizes, zoom levels, and orientations.
              </li>
              <li style={liStyle}>
                <strong>Alternative text:</strong> All meaningful images, icons, and visual elements
                include descriptive alternative text. Decorative images are marked appropriately so
                screen readers can skip them.
              </li>
              <li style={liStyle}>
                <strong>Form accessibility:</strong> All form fields have associated labels, clear
                error messages, and instructions. Required fields are identified both visually and
                programmatically. Form validation errors are announced to assistive technologies.
              </li>
              <li style={liStyle}>
                <strong>Consistent navigation:</strong> Navigation patterns are consistent
                throughout the platform. Page headings follow a logical hierarchy, and skip
                navigation links allow users to bypass repetitive content.
              </li>
            </ul>
          </div>

          {/* 4. Known Limitations */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>4. Known Limitations</h2>
            <p style={pStyle}>
              While we work continuously to improve accessibility, some areas of the platform may
              have limitations that we are actively addressing:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <strong>PDF reports:</strong> Some generated PDF reports may not be fully accessible
                to screen readers. We are working to implement tagged PDF output that meets
                accessibility standards.
              </li>
              <li style={liStyle}>
                <strong>Complex data visualisations:</strong> Charts and graphs in the analytics
                dashboard include summary text, but may not convey all data points to screen reader
                users. We are developing accessible data tables as an alternative view.
              </li>
              <li style={liStyle}>
                <strong>Third-party integrations:</strong> Some embedded third-party content (such
                as payment processing forms) may not fully meet our accessibility standards. We
                actively work with our partners to improve their accessibility compliance.
              </li>
              <li style={liStyle}>
                <strong>Video content:</strong> Older tutorial videos may not have captions or
                transcripts. All new video content is produced with captions and transcripts as
                standard.
              </li>
            </ul>
            <p style={pStyle}>
              We maintain an internal accessibility backlog and prioritise fixes based on user
              impact. If you encounter a specific issue, please let us know so we can prioritise
              it accordingly.
            </p>
          </div>

          {/* 5. Feedback and Contact */}
          <div style={sectionStyle}>
            <h2 style={h2Style}>5. Feedback and Contact</h2>
            <p style={pStyle}>
              We welcome your feedback on the accessibility of RehabSync. If you encounter any
              barriers, have difficulty using a feature, or have suggestions for improvement, please
              reach out to us:
            </p>
            <p style={pStyle}>
              <strong>RehabSync Ltd</strong>
              <br />
              Accessibility Team
              <br />
              Email:{' '}
              <a
                href="mailto:accessibility@rehabsync.com"
                style={{ color: 'var(--mkt-primary, #0D9488)' }}
              >
                accessibility@rehabsync.com
              </a>
            </p>
            <p style={pStyle}>
              When reporting an accessibility issue, please include as much detail as possible:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>A description of the issue and where it occurred</li>
              <li style={liStyle}>The browser and operating system you were using</li>
              <li style={liStyle}>
                Any assistive technology in use (e.g., screen reader name and version)
              </li>
              <li style={liStyle}>
                Steps to reproduce the issue, if possible
              </li>
            </ul>
            <p style={pStyle}>
              We aim to respond to accessibility feedback within 5 working days and will provide an
              estimated timeline for resolution where applicable.
            </p>
          </div>

          {/* 6. Continuous Improvement */}
          <div style={{ marginBottom: 0 }}>
            <h2 style={h2Style}>6. Continuous Improvement</h2>
            <p style={pStyle}>
              Accessibility is an ongoing process, and we are committed to continuous improvement.
              Our approach includes:
            </p>
            <ul style={ulStyle}>
              <li style={liStyle}>
                Regular automated and manual accessibility audits using industry-standard tools and
                methodologies
              </li>
              <li style={liStyle}>
                User testing with people who use assistive technologies, conducted at least
                quarterly
              </li>
              <li style={liStyle}>
                Accessibility training for all members of our design and engineering teams
              </li>
              <li style={liStyle}>
                Accessibility review as a required step in our feature development and release
                process
              </li>
              <li style={liStyle}>
                Monitoring of emerging accessibility standards, including preparation for WCAG 2.2
                and the European Accessibility Act
              </li>
            </ul>
            <p style={pStyle}>
              We are dedicated to making RehabSync a platform that everyone can use effectively,
              and we appreciate your patience and feedback as we continue to improve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
