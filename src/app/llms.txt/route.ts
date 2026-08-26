import { APP_URL, SITE_URL } from "../../lib/seo";

export const dynamic = "force-static";

const content = `# RehabSync

> The official RehabSync marketing website. RehabSync is physiotherapy practice management and patient engagement software for UK clinics.

- Canonical marketing website: ${SITE_URL}
- Authenticated product application: ${APP_URL}
- Company: RehabSync Ltd
- Market: United Kingdom
- Language: English (en-GB)

## What RehabSync does

RehabSync connects appointment scheduling, clinical notes and patient records, clinician-led rehabilitation plans, patient check-ins, billing and clinic operations in one web platform.

RehabSync organises information and workflow. It does not diagnose, prescribe treatment, assess clinical risk or replace the judgement of a qualified clinician.

## Primary pages

- [Home](${SITE_URL}/): Official RehabSync overview
- [Features](${SITE_URL}/features): Product capabilities and clinical boundaries
- [Solutions](${SITE_URL}/solutions): Software for independent consultants, clinics and provider networks
- [Pricing](${SITE_URL}/pricing): Starter, Clinic and Growth plans in GBP
- [Security](${SITE_URL}/security): Security and data-protection approach
- [FAQ](${SITE_URL}/faq): Product, pricing, trial and implementation answers
- [About](${SITE_URL}/about): RehabSync company and product purpose
- [Book a demo](${SITE_URL}/demo): Request a product walkthrough

## Additional machine-readable information

- [Full product summary](${SITE_URL}/llms-full.txt)
- [XML sitemap](${SITE_URL}/sitemap.xml)
- [Crawler policy](${SITE_URL}/robots.txt)
`;

export function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
