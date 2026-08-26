import Link from "next/link";
import { createPageMetadata } from "../../lib/seo";
import { Arrow, FeatureGrid, MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Physiotherapy Practice Management Software Features",
  description: "Explore RehabSync features for physiotherapy clinics: scheduling, clinical records, rehabilitation plans, patient check-ins, billing and team oversight.",
  path: "/features",
});

const items = [
  { number: "01", title: "Clinic command centre", copy: "See the diary, capacity and outstanding actions without stitching together separate systems.", bullets: ["Scheduling", "Team oversight", "Billing actions"] },
  { number: "02", title: "Wellness Snapshot", copy: "Bring recent patient-reported comfort, energy and confidence into one reviewable clinical view.", bullets: ["Simple check-ins", "Visible trends", "Clinician context"] },
  { number: "03", title: "Rehab Journey", copy: "Make goals, programme stages, appointments and review dates visible throughout rehabilitation.", bullets: ["Shared milestones", "Completion history", "Clear next steps"] },
  { number: "04", title: "Clinician-led programmes", copy: "Select exercises, dosage, frequency and review points manually. RehabSync organises; the clinician decides.", bullets: ["Exercise library", "Dosage controls", "Review reminders"] },
  { number: "05", title: "Clinical records", copy: "Keep notes, documents, forms and communication beside the patient record.", bullets: ["Structured notes", "Documents", "Voice transcripts"] },
  { number: "06", title: "Patient engagement", copy: "Give clients a calm place to view appointments, complete check-ins and follow programmes.", bullets: ["Client workspace", "Reminders", "Secure messages"] },
];

export default function FeaturesPage() {
  return (
    <MarketingPage>
      <PageHero eyebrow="Product" title="Everything the clinic needs, organised around the care journey." description="RehabSync connects operations, clinical documentation and patient participation without blurring the line between software support and clinical judgement.">
        <Link className="button" href="/demo">Book a demo <Arrow /></Link><Link className="button button-ghost" href="/consultant">Open product demo →</Link>
      </PageHero>
      <section className="page-section"><div className="section-intro"><span className="eyebrow">Core platform</span><h2>One connected workflow from arrival to outcome.</h2></div><FeatureGrid items={items} /></section>
      <section className="feature-video-band"><div><span className="eyebrow light">Calm clinic, technical product</span><h2>The technology stays in the background. The care stays visible.</h2><p>Clear actions and focused dashboards help teams find the next useful step.</p></div><video autoPlay muted loop playsInline poster="https://images.pexels.com/videos/30352918/arm-bone-leg-massage-30352918.jpeg?auto=compress&dpr=1&h=1000&w=800"><source src="https://videos.pexels.com/video-files/30352918/13010418_1080_1920_50fps.mp4" type="video/mp4" /></video></section>
      <section className="product-boundary"><div><span className="eyebrow light">Clinical boundary</span><h2>Support the work. Never impersonate the clinician.</h2></div><p>RehabSync does not diagnose, predict recovery, assess clinical risk or recommend treatment. Those decisions remain with qualified clinicians.</p></section>
      <SharedCTA />
    </MarketingPage>
  );
}
