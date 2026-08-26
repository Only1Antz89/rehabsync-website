import Link from "next/link";
import { createPageMetadata } from "../../lib/seo";
import { FeatureGrid, MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Security & Data Protection",
  description: "Read how RehabSync approaches role-based access, auditability, data minimisation and operational resilience for physiotherapy practice software.",
  path: "/security",
});

const controls = [
  { number: "01", title: "Role-based access", copy: "Each user receives access appropriate to their responsibilities.", bullets: ["Clients", "Consultants", "Administrators"] },
  { number: "02", title: "Auditability", copy: "Important workflow actions should remain attributable and reviewable.", bullets: ["Action history", "Accountability", "Review"] },
  { number: "03", title: "Data minimisation", copy: "Collect and retain only what is needed to provide the service.", bullets: ["Purpose", "Retention", "Control"] },
  { number: "04", title: "Operational resilience", copy: "Plan for recovery, incidents and continuity as part of normal operations.", bullets: ["Recovery", "Incident response", "Continuity"] },
];

export default function SecurityPage() {
  return <MarketingPage><PageHero eyebrow="Security and trust" title="Designed for sensitive work, with honest claims." description="Security is an operating discipline, not a decorative badge."><Link className="button" href="/demo">Discuss security requirements ↗</Link></PageHero><section className="page-section"><div className="section-intro"><span className="eyebrow">Core safeguards</span><h2>Practical controls across people, product and infrastructure.</h2></div><FeatureGrid items={controls} /></section><SharedCTA title="Bring your security questions to the demo." /></MarketingPage>;
}
