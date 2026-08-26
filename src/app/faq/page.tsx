import { FAQAccordion } from "../components/MarketingInteractive";
import { createPageMetadata, JsonLd } from "../../lib/seo";
import { MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers about RehabSync's physiotherapy practice management features, clinical boundaries, pricing, free trial and supported clinic types.",
  path: "/faq",
});

const items: Array<[string, string]> = [
  ["What is RehabSync?", "A practice-management and patient-engagement platform connecting scheduling, records, rehabilitation plans and operational oversight."],
  ["Does RehabSync recommend treatment?", "No. Clinicians select exercises, dosage and review points. RehabSync organises the plan but does not diagnose, prescribe or assess clinical risk."],
  ["Who is it designed for?", "Independent consultants, growing clinics and multi-location providers, with focused workspaces for clients, consultants and administrators."],
  ["What are Wellness Snapshot and Rehab Journey?", "Wellness Snapshot presents patient-reported information for review. Rehab Journey makes goals, milestones and programme progress visible."],
  ["How much does it cost?", "Starter is £29, Clinic is £79 and Growth is £149 per consultant per month. Annual billing is £23, £63 and £119 respectively. Contact us about Enterprise requirements."],
  ["Is there a trial?", "The current published offer includes a 14-day free trial without requiring a credit card."],
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function FAQPage() {
  return <MarketingPage><JsonLd data={faqStructuredData} /><PageHero eyebrow="Frequently asked questions" title="Straight answers before the walkthrough." description="Product scope, pricing and implementation—without the fog-machine language." /><section className="page-section faq-section"><div><span className="eyebrow">Product and setup</span><h2>What teams usually ask first.</h2></div><FAQAccordion items={items} /></section><SharedCTA title="Still have a wonderfully specific question?" /></MarketingPage>;
}
