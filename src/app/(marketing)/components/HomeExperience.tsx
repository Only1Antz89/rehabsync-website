import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpenText,
  Bot,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  FileText,
  Handshake,
  Layers3,
  LineChart,
  MoveRight,
  UsersRound,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AnimatedItem, AnimatedSection } from './AnimatedSection';
import { ClinicalImageFrame, GlassPanel, GradientButton, MetricRail } from './Glass';
import { HeroSection } from './HeroSection';

const routes = [
  {
    href: '/features',
    icon: <Layers3 size={24} />,
    title: 'Features',
    text: 'AI notes, adherence, scheduling, messaging, records, analytics, and secure clinic operations.',
    stat: '6 core modules',
  },
  {
    href: '/solutions',
    icon: <UsersRound size={24} />,
    title: 'Solutions',
    text: 'Workflows for solo physios, clinics, sports rehab, growing teams, and multi-site practices.',
    stat: '5 practice types',
  },
  {
    href: '/pricing',
    icon: <LineChart size={24} />,
    title: 'Pricing',
    text: 'Simple pricing per consultant per month, built to scale from solo practice to larger clinics.',
    stat: 'From GBP 29',
  },
  {
    href: '/blog',
    icon: <BookOpenText size={24} />,
    title: 'Resources',
    text: 'Practical guides on adherence, AI documentation, clinic operations, growth, and analytics.',
    stat: 'Clinic playbooks',
  },
  {
    href: '/about',
    icon: <Handshake size={24} />,
    title: 'About',
    text: 'How RehabSync balances AI-native product speed with clinical trust and clinician control.',
    stat: 'Human-approved AI',
  },
];

const loop = [
  {
    icon: <Activity size={20} />,
    title: 'Observe',
    text: 'Movement context and patient updates are captured around the session.',
  },
  {
    icon: <Bot size={20} />,
    title: 'Draft',
    text: 'AI creates notes, summaries, and follow-up prompts for review.',
  },
  {
    icon: <CalendarDays size={20} />,
    title: 'Coordinate',
    text: 'Plans, schedules, reminders, and messages stay aligned.',
  },
  {
    icon: <ChartNoAxesCombined size={20} />,
    title: 'Improve',
    text: 'Clinic signals reveal adherence risk, capacity gaps, and outcome trends.',
  },
];

const benefits = [
  'Less evening documentation',
  'Clearer patient follow-through',
  'Faster consultant handovers',
  'Better visibility across the clinic',
];

const ctaLinks = [
  ['Explore features', '/features'],
  ['Find your solution', '/solutions'],
  ['View pricing', '/pricing'],
  ['Read resources', '/blog'],
] as const;

type FlowStyle = CSSProperties & {
  '--mkt-bg-x'?: string;
  '--mkt-bg-y'?: string;
};

function IconTile({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        width: 52,
        height: 52,
        borderRadius: 16,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(13,148,136,.1)',
        color: 'var(--mkt-primary)',
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );
}

export default function HomeExperience() {
  const flowStyle: FlowStyle = {
    '--mkt-bg-x': '72%',
    '--mkt-bg-y': '18%',
  };

  return (
    <div className="mkt-home-flow" style={flowStyle}>
      <HeroSection />

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
              gap: 34,
              alignItems: 'center',
            }}
          >
            <AnimatedItem>
              <SectionHeading
                title="AI-powered physio operations without the noise"
                subtitle="RehabSync keeps the homepage simple: a quick view of what the platform does, then clear routes into the pages with the detail."
                centered={false}
              />
              <div style={{ display: 'grid', gap: 12 }}>
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      color: 'var(--mkt-gray-800)',
                      fontWeight: 850,
                    }}
                  >
                    <CheckCircle2 size={20} color="var(--mkt-primary)" />
                    {benefit}
                  </div>
                ))}
              </div>
            </AnimatedItem>
            <AnimatedItem>
              <GlassPanel
                tone="strong"
                style={{ padding: 24, position: 'relative', overflow: 'hidden' }}
              >
                <span
                  className="mkt-orbit"
                  style={{ width: 290, height: 290, right: -84, top: -80 }}
                />
                <span
                  className="mkt-orbit"
                  style={{
                    width: 180,
                    height: 180,
                    right: 38,
                    top: 58,
                    animationDuration: '11s',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: 12,
                  }}
                >
                  {[
                    ['4.5hrs', 'saved weekly'],
                    ['73%', 'better adherence'],
                    ['2.3x', 'faster notes'],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      style={{
                        borderRadius: 16,
                        padding: '20px 16px',
                        background: '#fff',
                        border: '1px solid rgba(13,148,136,.12)',
                      }}
                    >
                      <strong
                        style={{
                          display: 'block',
                          fontSize: 'clamp(1.65rem, 4vw, 2.4rem)',
                          color: 'var(--mkt-primary)',
                          lineHeight: 1,
                        }}
                      >
                        {value}
                      </strong>
                      <span
                        style={{
                          display: 'block',
                          marginTop: 8,
                          color: 'var(--mkt-gray-600)',
                          fontSize: 13,
                          fontWeight: 800,
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <SectionHeading
            title="Choose the page that matches what you need"
            subtitle="The homepage stays fast and focused. The deeper pages now carry the heavier product, clinic, pricing, resource, and company information."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
            }}
          >
            {routes.map((route, index) => (
              <AnimatedItem key={route.href}>
                <Link href={route.href} style={{ textDecoration: 'none' }}>
                  <div
                    className="mkt-route-lift"
                    style={{ '--mkt-route-rotate': index % 2 === 0 ? '-1deg' : '1deg' } as CSSProperties}
                  >
                    <GlassPanel className="mkt-route-card" hover style={{ padding: 22 }}>
                      <IconTile>{route.icon}</IconTile>
                      <h3 style={{ fontSize: 20, fontWeight: 900, marginTop: 18, marginBottom: 8 }}>
                        {route.title}
                      </h3>
                      <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6, flex: 1 }}>
                        {route.text}
                      </p>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 18,
                          color: 'var(--mkt-primary-dark)',
                          fontWeight: 900,
                        }}
                      >
                        {route.stat} <ArrowRight size={16} />
                      </span>
                    </GlassPanel>
                  </div>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band">
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 38,
              alignItems: 'center',
            }}
          >
            <AnimatedItem>
              <div style={{ position: 'relative' }}>
                <ClinicalImageFrame
                  src="/marketing/ai-workflow.jpg"
                  alt="Physio reviewing AI-assisted movement and rehab workflow"
                  ratio="1.12 / 1"
                  style={{ borderRadius: 28 }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 120"
                  style={{
                    position: 'absolute',
                    left: '7%',
                    right: '7%',
                    bottom: '8%',
                    width: '86%',
                    height: 120,
                    pointerEvents: 'none',
                  }}
                >
                  <path
                    className="mkt-trace-line"
                    d="M12 62 C 90 6, 142 118, 210 58 S 322 5, 408 62"
                    fill="none"
                    stroke="url(#homeTrace)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="homeTrace" x1="0" x2="1">
                      <stop stopColor="#5EEAD4" />
                      <stop offset=".55" stopColor="#6366F1" />
                      <stop offset="1" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </AnimatedItem>
            <AnimatedItem>
              <SectionHeading
                title="The future loop: observe, draft, coordinate, improve"
                subtitle="RehabSync is designed around the clinical care loop, not a generic CRM. Each step gives the clinician more context and the patient more momentum."
                centered={false}
              />
              <div style={{ display: 'grid', gap: 14 }}>
                {loop.map((step, index) => (
                  <div
                    key={step.title}
                    className="mkt-reveal-item"
                    style={{ animationDelay: `${index * 0.06}s` }}
                  >
                    <GlassPanel
                      style={{
                        padding: 18,
                        display: 'grid',
                        gridTemplateColumns: '48px 1fr',
                        gap: 14,
                      }}
                    >
                      <IconTile>{step.icon}</IconTile>
                      <div>
                        <h3 style={{ fontSize: 18, fontWeight: 900, marginBottom: 5 }}>
                          {step.title}
                        </h3>
                        <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.6 }}>{step.text}</p>
                      </div>
                    </GlassPanel>
                  </div>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mkt-section-band is-tinted">
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: 34,
              alignItems: 'center',
            }}
          >
            <AnimatedItem>
              <SectionHeading
                title="Small homepage, stronger signal"
                subtitle="For details, visitors can go straight to the right page. For confidence, the homepage gives a fast proof snapshot and a clear next action."
                centered={false}
              />
              <MetricRail
                metrics={[
                  {
                    value: 'GBP 29',
                    label: 'per consultant per month from Starter',
                    accent: 'var(--mkt-primary)',
                  },
                  { value: '14 days', label: 'full platform trial', accent: '#6366F1' },
                  {
                    value: 'UK-ready',
                    label: 'security and workflow focus',
                    accent: 'var(--mkt-accent)',
                  },
                ]}
              />
            </AnimatedItem>
            <AnimatedItem>
              <GlassPanel tone="strong" style={{ padding: 30 }}>
                <Activity size={30} color="var(--mkt-accent)" />
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 900,
                    lineHeight: 1.08,
                    margin: '16px 0',
                  }}
                >
                  See the AI physio platform in motion
                </h2>
                <p style={{ color: 'var(--mkt-gray-600)', lineHeight: 1.7, marginBottom: 24 }}>
                  Book a guided demo or compare consultant pricing before choosing a plan.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <GradientButton href="/demo" size="lg">
                    Book a Demo <MoveRight size={18} />
                  </GradientButton>
                  <GradientButton href="/pricing" variant="outline" size="lg">
                    View Pricing
                  </GradientButton>
                </div>
              </GlassPanel>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <section
        className="mkt-section-band"
        style={{
          background: 'linear-gradient(135deg, #07111f, #0F172A 48%, #0F766E 142%)',
          color: '#fff',
        }}
      >
        <div className="mkt-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 30,
              alignItems: 'center',
            }}
          >
            <div>
              <FileText size={34} color="var(--mkt-primary-light)" />
              <h2
                style={{
                  fontSize: 'clamp(2.3rem, 5vw, 4.5rem)',
                  fontWeight: 900,
                  lineHeight: 1.02,
                  margin: '18px 0',
                }}
              >
                Ready to run the clinic day differently?
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,.72)',
                  fontSize: 17,
                  lineHeight: 1.7,
                  maxWidth: 560,
                }}
              >
                See the platform, compare consultant pricing, or explore the clinical workflow in
                more detail.
              </p>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {ctaLinks.map(([label, href]) => (
                <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                  <GlassPanel
                    style={{ padding: 18, background: 'rgba(255,255,255,.1)', color: '#fff' }}
                    hover
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 14,
                        color: '#fff',
                        fontWeight: 900,
                      }}
                    >
                      {label}
                      <ArrowRight size={18} />
                    </span>
                  </GlassPanel>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
