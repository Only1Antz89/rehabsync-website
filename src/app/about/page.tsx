import Link from "next/link";
import { createPageMetadata } from "../../lib/seo";
import { Arrow, MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "About Our Physiotherapy Practice Software",
  description: "Learn why RehabSync is building connected practice management and patient engagement software around the full physiotherapy rehabilitation journey.",
  path: "/about",
});

const productAreas = [
  ["01", "Run the clinic", "Bring scheduling, reminders, staff availability, billing and everyday administration into one organised operational view."],
  ["02", "Support clinical work", "Keep patient records, notes, documents, goals and rehabilitation programmes connected around the treating clinician’s decisions."],
  ["03", "Involve the patient", "Give patients a clear place for appointments, exercises, check-ins and progress—so they understand what to do next."],
  ["04", "See what needs attention", "Help clinic leaders understand workload, capacity, handovers and service activity without piecing together separate spreadsheets."],
];

const principles = [
  ["Clinical judgement stays human", "RehabSync organises information and workflow. It does not diagnose, prescribe treatment or replace the judgement of a qualified clinician."],
  ["One patient journey, not scattered tools", "The product is designed around continuity—from first contact and assessment through rehabilitation, review and discharge."],
  ["Clarity for every role", "Clients, consultants and administrators each receive a focused workspace, while the underlying information stays connected."],
];

export default function AboutPage() {
  return (
    <MarketingPage>
      <PageHero eyebrow="About RehabSync" title="A clearer system for the whole rehabilitation journey." description="RehabSync is practice-management and patient-engagement software for physiotherapy teams. We are building it to make care easier to coordinate, clinics easier to run and progress easier for patients to understand.">
        <Link className="button" href="/features">Explore the product <Arrow /></Link><Link className="button button-ghost" href="/demo">Book a demo →</Link>
      </PageHero>

      <section className="page-section about-story">
        <div className="about-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.pexels.com/photos/20860579/pexels-photo-20860579.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist working with a patient during rehabilitation" />
        </div>
        <div><span className="eyebrow">Why we are building it</span><h2>The patient journey should not depend on disconnected systems.</h2><p>Physiotherapy teams often use separate tools for the diary, clinical records, exercise programmes, messages, payments, staff coordination and reporting. The information may exist, but the full picture is difficult to see.</p><p>RehabSync brings those working parts together. The goal is not to add another layer of software—it is to reduce repeated administration and make the right context available when a consultant, patient or administrator needs it.</p><div className="about-stats"><span><strong>1</strong> connected workspace</span><span><strong>3</strong> focused role experiences</span><span><strong>UK</strong> physiotherapy focus</span></div></div>
      </section>

      <section className="page-section about-product">
        <div className="section-intro"><span className="eyebrow">What the product brings together</span><h2>From clinic operations to patient participation.</h2><p>RehabSync is designed as one platform for the practical work surrounding rehabilitation, with clear boundaries around clinical responsibility.</p></div>
        <div className="about-product-grid">{productAreas.map(([number, title, copy]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="about-product-link"><Link href="/features">See RehabSync features <Arrow /></Link></div>
      </section>

      <section className="about-aim">
        <div><span className="eyebrow light">What we are trying to achieve</span><h2>Calmer clinic days. Better continuity. Patients who know what happens next.</h2></div>
        <div className="about-aim-copy"><p>We want physiotherapy practices to spend less time reconciling systems and more time delivering a consistent service. That means making schedules easier to coordinate, records easier to follow, programmes easier to share and operational decisions easier to make.</p><p>For patients, it means a rehabilitation experience that feels joined up: appointments, goals, exercises and progress in one understandable place. For teams, it means a reliable shared picture without removing professional autonomy.</p></div>
      </section>

      <section className="page-section about-principles">
        <div className="section-intro"><span className="eyebrow">Product principles</span><h2>The boundaries matter as much as the features.</h2></div>
        <div className="about-principles-grid">{principles.map(([title, copy]) => <article key={title}><span aria-hidden="true">✓</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <SharedCTA title="See the thinking turned into a working clinic day." />
    </MarketingPage>
  );
}
