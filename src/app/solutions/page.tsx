import Link from "next/link";
import { createPageMetadata } from "../../lib/seo";
import { Arrow, MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Physiotherapy Software for Consultants, Clinics & Networks",
  description: "See how RehabSync supports independent physiotherapists, growing clinics and multi-location providers with connected, role-focused workspaces.",
  path: "/solutions",
});

const solutions = [
  ["solo", "Independent consultants", "Run the practice without letting admin run you.", "Keep appointments, notes, programmes, invoices and patient updates in one workspace sized for an independent clinician.", "/consultant", "View consultant dashboard"],
  ["clinics", "Growing clinics", "Give every role the view it actually needs.", "Consultants can focus on care, administrators coordinate the day, and patients follow their plan through separate focused workspaces.", "/admin", "View clinic command centre"],
  ["networks", "Multi-location providers", "See the network without losing patient-level detail.", "Bring locations, utilisation, governance actions and billing oversight into a single operational view.", "/admin", "Explore admin workspace"],
];

export default function SolutionsPage() {
  return (
    <MarketingPage>
      <PageHero eyebrow="Solutions" title="A focused workspace for every shape of practice." description="Start with the workflow you have today and keep the same calm operating model as the organisation grows.">
        <Link className="button" href="/demo">Discuss your workflow <Arrow /></Link><Link className="button button-ghost" href="/pricing">View pricing →</Link>
      </PageHero>
      <nav className="solution-nav">{solutions.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
      <section className="page-section solution-list">
        {solutions.map(([id, label, title, copy, href, link], index) => (
          <article id={id} className={index % 2 ? "reverse" : ""} key={id}>
            <div><span className="eyebrow">{label}</span><h2>{title}</h2><p>{copy}</p><ul><li>Role-focused workspace</li><li>Clear daily priorities</li><li>Connected patient and clinic context</li></ul><Link href={href}>{link} <Arrow /></Link></div>
            <div className="solution-mock"><header><span>R</span><b>{index === 0 ? "Today’s practice" : index === 1 ? "Clinic command centre" : "Network overview"}</b></header><section><aside /><div><i /><i /><i /><strong /><strong /></div></section></div>
          </article>
        ))}
      </section>
      <SharedCTA title="Which RehabSync workspace fits your practice?" />
    </MarketingPage>
  );
}
