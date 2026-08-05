import { MarketingFooter, MarketingHeader } from "./MarketingShell";

export default function LegalPage({ title, sections }: { title: string; sections: Array<[string, string]> }) {
  return (
    <main><MarketingHeader /><section className="legal-hero" id="main-content"><span className="eyebrow">Legal</span><h1>{title}</h1><p>Last updated: 29 July 2026</p></section><div className="legal-layout"><aside><strong>On this page</strong>{sections.map(([heading]) => <a href={`#${heading.toLowerCase().replaceAll(" ", "-")}`} key={heading}>{heading}</a>)}</aside><article><div className="legal-notice"><strong>DEMO LEGAL CONTENT</strong><p>Requires formal legal and privacy review before production use.</p></div>{sections.map(([heading, copy], index) => <section id={heading.toLowerCase().replaceAll(" ", "-")} key={heading}><span>0{index + 1}</span><h2>{heading}</h2><p>{copy}</p></section>)}</article></div><MarketingFooter /></main>
  );
}
