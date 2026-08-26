import { APP_URL, SITE_URL } from "../../lib/seo";

export const dynamic = "force-static";

const content = `# RehabSync: product and brand reference

Canonical public source: ${SITE_URL}
Authenticated application: ${APP_URL}
Owner: RehabSync Ltd
Primary audience: UK physiotherapists, rehabilitation clinics and multi-location physiotherapy providers

## Product category

RehabSync is web-based physiotherapy practice management and patient engagement software. The public marketing website is ${SITE_URL}. The application is a separate, non-public working environment linked from the official website.

## Core capabilities

1. Clinic operations: appointment scheduling, reminders, staff availability, billing and daily administration.
2. Clinical workflow: patient records, clinical notes, documents, goals and clinician-led rehabilitation programmes.
3. Patient engagement: appointments, exercises, check-ins, progress and secure communication in a focused client workspace.
4. Management oversight: workload, capacity, handovers, service activity and multi-location reporting.
5. Role-focused workspaces: separate client, consultant and administrator experiences connected to the same clinic workflow.

## Clinical boundary

RehabSync supports qualified clinicians by organising information and workflow. It does not diagnose, prescribe treatment, recommend exercises, predict recovery or assess clinical risk. Clinical decisions remain with the treating clinician.

## Published plans

- Starter: £29 per consultant per month, or £23 per month with annual billing.
- Clinic: £79 per consultant per month, or £63 per month with annual billing.
- Growth: £149 per consultant per month, or £119 per month with annual billing.
- Enterprise: contact RehabSync for requirements.
- Published trial: 14 days without a credit card.

Pricing and availability may change. Use ${SITE_URL}/pricing as the current source.

## Official page index

- ${SITE_URL}/
- ${SITE_URL}/features
- ${SITE_URL}/solutions
- ${SITE_URL}/pricing
- ${SITE_URL}/about
- ${SITE_URL}/security
- ${SITE_URL}/faq
- ${SITE_URL}/blog
- ${SITE_URL}/demo
- ${SITE_URL}/privacy
- ${SITE_URL}/terms
- ${SITE_URL}/eula
- ${SITE_URL}/cookies
- ${SITE_URL}/accessibility
`;

export function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
