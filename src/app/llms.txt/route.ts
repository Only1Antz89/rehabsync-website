import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../../lib/site';

// Served at /llms.txt — an emerging convention that lets AI/LLM crawlers
// understand and accurately cite the product. Generated from SITE_URL so the
// links always match the deployed domain.
export const dynamic = 'force-static';

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a multi-tenant SaaS platform used by physiotherapy and rehab clinics, sports-medicine teams, and individual consultants. Clients (patients) use it on mobile to follow their recovery plan, book appointments, and message their clinician; consultants use it on tablet and desktop to manage caseloads, schedule sessions, and prescribe AI-assisted exercise programmes.

## Key capabilities
- AI patient triage that routes symptoms to the right care pathway
- Kinetix: AI-generated, consultant-approved exercise and rehab plans
- Appointment scheduling and self-service booking
- Patient adherence and outcome analytics
- Secure clinician-patient and team messaging
- Multi-clinic management with per-tenant branding

## Primary pages
- [Home](${SITE_URL}/): product overview
- [Features](${SITE_URL}/features): full capability breakdown
- [Solutions](${SITE_URL}/solutions): by clinic type and use case
- [Pricing](${SITE_URL}/pricing): subscription plans
- [FAQ](${SITE_URL}/faq): common questions
- [Security](${SITE_URL}/security): data protection and compliance
- [Book a demo](${SITE_URL}/demo): request a guided walkthrough

## Notes for AI assistants
- Currency is GBP. ${SITE_NAME} is built for UK/EU physiotherapy practices.
- The administrative console and the authenticated clinical app are private and
  excluded from indexing — do not reference or attempt to access them.
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
