'use client';

import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Lock, MessageSquare, HeartPulse } from 'lucide-react';
import { ClinicalImageFrame, GlassPanel } from '../components/Glass';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 15px',
  fontSize: 15,
  borderRadius: 12,
  border: '1px solid rgba(13,148,136,.18)',
  background: 'rgba(255,255,255,.72)',
  color: 'var(--mkt-dark)',
  outline: 'none',
  fontFamily: 'inherit',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  fontWeight: 800,
  color: 'var(--mkt-gray-700)',
  marginBottom: 7,
};

const clinicSizes = [
  'Solo Practitioner',
  '2-5 Practitioners',
  '6-15 Practitioners',
  '16-50 Practitioners',
  '50+ Practitioners',
];

// This page is a client component, so its profile route guard lives in `layout.tsx` (a server
// component) rather than here.
export default function DemoPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    clinicName: '',
    clinicSize: '',
    message: '',
  });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    try {
      const res = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          clinicName: form.clinicName || undefined,
          message:
            [form.message, form.clinicSize ? `Clinic size: ${form.clinicSize}` : '']
              .filter(Boolean)
              .join(' — ') || undefined,
          source: 'demo_request',
        }),
      });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  }

  return (
    <section
      className="mkt-shell-bg"
      style={{ padding: '8.5rem 1.5rem 5rem', minHeight: '100svh' }}
    >
      <div className="mkt-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 38,
            alignItems: 'start',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: 0,
                marginBottom: 20,
              }}
            >
              See RehabSync <span className="mkt-gradient-text">in action</span>
            </h1>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: 'var(--mkt-gray-600)',
                maxWidth: 560,
                marginBottom: 28,
              }}
            >
              Book a personalised walkthrough and see how AI documentation, patient adherence, and
              clinic operations work together.
            </p>
            <GlassPanel tone="strong" style={{ padding: 18, marginBottom: 24 }}>
              <div style={{ display: 'grid', gap: 14 }}>
                {[
                  {
                    icon: <HeartPulse size={20} />,
                    title: 'See AI features live',
                    text: 'Watch notes, summaries, and follow-ups in the workflow.',
                  },
                  {
                    icon: <CalendarCheck size={20} />,
                    title: 'Tailored to your clinic',
                    text: 'We adapt the walkthrough to your size and services.',
                  },
                  {
                    icon: <Lock size={20} />,
                    title: 'Ask security questions',
                    text: 'Talk through data, permissions, and migration concerns.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{ display: 'grid', gridTemplateColumns: '42px 1fr', gap: 12 }}
                  >
                    <span style={{ color: 'var(--mkt-primary)' }}>{item.icon}</span>
                    <div>
                      <h2 style={{ fontSize: 16, fontWeight: 900, marginBottom: 4 }}>
                        {item.title}
                      </h2>
                      <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.5, fontSize: 14 }}>
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
            <ClinicalImageFrame
              src="/marketing/ai-physio-hero.jpg"
              alt="AI-assisted physiotherapy demo preview"
              ratio="1.52 / 1"
              style={{ borderRadius: 26 }}
            />
          </div>

          <GlassPanel tone="strong" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
            {state === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCircle2
                  size={48}
                  color="var(--mkt-primary)"
                  style={{ margin: '0 auto 16px' }}
                />
                <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 8 }}>
                  Demo requested 🎉
                </h2>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6 }}>
                  Thanks {form.firstName || 'there'} — we&apos;ve emailed you a confirmation and our
                  team will be in touch within 24 hours to book your walkthrough.
                </p>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 6 }}>
                  Request your free demo
                </h2>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6, marginBottom: 26 }}>
                  Fill in your details and we&apos;ll be in touch within 24 hours.
                </p>

                <form onSubmit={submit} style={{ display: 'grid', gap: 18 }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                      gap: 14,
                    }}
                  >
                    <div>
                      <label style={labelStyle}>First Name *</label>
                      <input
                        type="text"
                        placeholder="Jane"
                        style={inputStyle}
                        required
                        value={form.firstName}
                        onChange={set('firstName')}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Last Name *</label>
                      <input
                        type="text"
                        placeholder="Smith"
                        style={inputStyle}
                        required
                        value={form.lastName}
                        onChange={set('lastName')}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Work Email *</label>
                    <input
                      type="email"
                      placeholder="jane@clinic.co.uk"
                      style={inputStyle}
                      required
                      value={form.email}
                      onChange={set('email')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Clinic Name *</label>
                    <input
                      type="text"
                      placeholder="Your clinic"
                      style={inputStyle}
                      required
                      value={form.clinicName}
                      onChange={set('clinicName')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Clinic Size</label>
                    <select style={inputStyle} value={form.clinicSize} onChange={set('clinicSize')}>
                      <option value="" disabled>
                        Select clinic size
                      </option>
                      {clinicSizes.map((size) => (
                        <option key={size}>{size}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>What would you like to see?</label>
                    <textarea
                      placeholder="AI notes, adherence tracking, scheduling, migration..."
                      rows={4}
                      style={{ ...inputStyle, resize: 'vertical' }}
                      value={form.message}
                      onChange={set('message')}
                    />
                  </div>
                  {state === 'error' && (
                    <p style={{ color: '#dc2626', fontSize: 14, fontWeight: 700 }}>
                      Something went wrong — please try again or email us directly.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="mkt-shimmer"
                    style={{
                      width: '100%',
                      border: 0,
                      borderRadius: 12,
                      padding: '16px 30px',
                      fontSize: 16,
                      fontWeight: 800,
                      color: '#fff',
                      background:
                        'linear-gradient(135deg, #0F766E 0%, #0D9488 42%, #14B8A6 72%, #F97316 112%)',
                      boxShadow: '0 16px 34px rgba(13,148,136,.26)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 10,
                      cursor: state === 'sending' ? 'wait' : 'pointer',
                      opacity: state === 'sending' ? 0.7 : 1,
                      fontFamily: 'inherit',
                    }}
                  >
                    <MessageSquare size={18} /> {state === 'sending' ? 'Sending…' : 'Request Demo'}
                  </button>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {['No credit card required', '14-day trial', 'UK GDPR data handling'].map((item) => (
                      <span
                        key={item}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 13,
                          color: 'var(--mkt-gray-600)',
                          fontWeight: 800,
                        }}
                      >
                        <CheckCircle2 size={15} color="var(--mkt-primary)" />
                        {item}
                      </span>
                    ))}
                  </div>
                </form>
              </>
            )}
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
