"use client";

import { useMemo, useState } from "react";

export function PriceEstimator() {
  const [consultants, setConsultants] = useState(3);
  const [plan, setPlan] = useState<"starter" | "clinic" | "growth">("clinic");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const prices = {
    starter: { label: "Starter", monthly: 29, annual: 23 },
    clinic: { label: "Clinic", monthly: 79, annual: 63 },
    growth: { label: "Growth", monthly: 149, annual: 119 },
  } as const;
  const selected = prices[plan];
  const unitPrice = selected[billing];
  const total = useMemo(() => consultants * unitPrice, [consultants, unitPrice]);
  return (
    <div className="price-estimator" id="estimator">
      <div className="estimator-heading"><span className="micro-label">INTERACTIVE ESTIMATE</span><h2>Build your RehabSync plan.</h2><p>Choose a published plan, billing cycle and the number of consultants.</p></div>
      <div className="billing-toggle" aria-label="Billing period">
        <button className={billing === "monthly" ? "active" : ""} onClick={() => setBilling("monthly")} type="button">Monthly</button>
        <button className={billing === "annual" ? "active" : ""} onClick={() => setBilling("annual")} type="button">Annual <span>Save 20%</span></button>
      </div>
      <div className="estimator-body">
        <div className="estimator-controls">
          <fieldset><legend>Plan</legend><div className="plan-picker">{(Object.keys(prices) as Array<keyof typeof prices>).map((key) => <button className={plan === key ? "active" : ""} key={key} onClick={() => setPlan(key)} type="button"><span>{prices[key].label}</span><small>£{prices[key][billing]}/consultant</small></button>)}</div></fieldset>
          <div className="consultant-control"><div><label htmlFor="consultants">Consultants</label><output htmlFor="consultants">{consultants}</output></div><input id="consultants" min="1" max="50" type="range" value={consultants} onChange={(event) => setConsultants(Number(event.target.value))} /><div className="range-labels"><span>1</span><span>50</span></div></div>
        </div>
        <aside className="estimate-summary"><span>{selected.label} · {billing === "annual" ? "billed annually" : "monthly"}</span><strong>£{total}<small>/month</small></strong><p>£{unitPrice} × {consultants} consultant{consultants === 1 ? "" : "s"}{billing === "annual" ? ", billed annually" : ""}.</p><a className="button button-light" href={`https://rehabsync.app/register?plan=${plan}`}>Start free trial <span aria-hidden="true">↗</span></a></aside>
      </div>
      <p className="estimate-note">Estimate shown in GBP, excluding any applicable taxes. Contact us for Enterprise requirements.</p>
    </div>
  );
}

export function FAQAccordion({ items }: { items: Array<[string, string]> }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map(([question, answer], index) => (
        <article className={open === index ? "open" : ""} key={question}>
          <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><b>{open === index ? "−" : "+"}</b></button>
          {open === index ? <p>{answer}</p> : null}
        </article>
      ))}
    </div>
  );
}

export function DemoForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="form-success"><span>✓</span><h2>Demo request captured.</h2><p>This demonstration form does not transmit data yet.</p><button className="button" type="button" onClick={() => setSent(false)}>Submit another</button></div>;
  return (
    <form className="demo-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <div className="form-row"><label>First name<input required /></label><label>Last name<input required /></label></div>
      <label>Work email<input required type="email" /></label>
      <label>Organisation<input required /></label>
      <label>Team size<select defaultValue=""><option disabled value="">Select a range</option><option>Just me</option><option>2–5</option><option>6–20</option><option>21+</option></select></label>
      <label>What would you like to improve?<textarea rows={5} placeholder="Scheduling, documentation, patient engagement…" /></label>
      <button className="button" type="submit">Request a walkthrough ↗</button>
      <small>Demo only — this form does not store or transmit information.</small>
    </form>
  );
}
