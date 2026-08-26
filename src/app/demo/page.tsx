import { DemoForm } from "../components/MarketingInteractive";
import { createPageMetadata } from "../../lib/seo";
import { MarketingFooter, MarketingHeader } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Book a Physiotherapy Software Demo",
  description: "Request a RehabSync walkthrough shaped around your physiotherapy clinic's scheduling, documentation and rehabilitation workflow.",
  path: "/demo",
});

export default function DemoPage() {
  return <main><MarketingHeader /><section className="demo-page" id="main-content"><aside><span className="eyebrow light">Book a demo</span><h1>Bring the workflow. We’ll bring the product.</h1><p>A walkthrough shaped around how your clinic schedules, documents and reviews rehabilitation progress.</p><ul><li><strong>01</strong> See client, consultant and admin workspaces</li><li><strong>02</strong> Use realistic clinical scenarios</li><li><strong>03</strong> Discuss implementation and data</li></ul></aside><div><span className="eyebrow">Tell us about the practice</span><h2>Request your RehabSync walkthrough.</h2><p>The form is interactive for demonstration and is not connected to a mailbox yet.</p><DemoForm /></div></section><MarketingFooter /></main>;
}
