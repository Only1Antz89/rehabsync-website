import Link from "next/link";
import { createPageMetadata } from "../lib/seo";
import { Arrow, MarketingFooter, MarketingHeader, SharedCTA } from "./components/MarketingShell";

export const metadata = createPageMetadata({
  title: "Physiotherapy Practice Management Software | RehabSync",
  description:
    "RehabSync connects scheduling, clinical notes, rehabilitation plans, patient engagement and billing for UK physiotherapy clinics in one calm workspace.",
  path: "/",
});

function WellnessCard({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`product-card wellness-card ${compact ? "compact" : ""}`}>
      <div className="card-heading">
        <div>
          <span className="micro-label">TODAY</span>
          <h3>Wellness Snapshot</h3>
        </div>
        <span className="status-pill">Improving</span>
      </div>
      <div className="wellness-body">
        <div className="score-ring" aria-label="Wellness score 82 out of 100">
          <span>82</span>
          <small>Wellness</small>
        </div>
        <div className="metric-list">
          <div>
            <span>Recovery</span>
            <strong>76%</strong>
            <i style={{ "--fill": "76%" } as React.CSSProperties} />
          </div>
          <div>
            <span>Energy</span>
            <strong>68%</strong>
            <i style={{ "--fill": "68%" } as React.CSSProperties} />
          </div>
          <div>
            <span>Confidence</span>
            <strong>84%</strong>
            <i style={{ "--fill": "84%" } as React.CSSProperties} />
          </div>
        </div>
      </div>
      <p className="trend">
        <span>↑</span> 12 points since last review
      </p>
    </section>
  );
}

function JourneyCard({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`product-card journey-card ${compact ? "compact" : ""}`}>
      <div className="card-heading">
        <div>
          <span className="micro-label">CARE PLAN</span>
          <h3>Rehab Journey</h3>
        </div>
        <span className="status-pill on-track">On track</span>
      </div>
      <div className="journey-line" aria-label="Rehab journey progress">
        <div className="journey-step complete">
          <b>✓</b>
          <span>Assess</span>
          <small>12 May</small>
        </div>
        <div className="journey-step complete">
          <b>✓</b>
          <span>Plan</span>
          <small>19 May</small>
        </div>
        <div className="journey-step active">
          <b>3</b>
          <span>Build</span>
          <small>Now</small>
        </div>
        <div className="journey-step">
          <b>4</b>
          <span>Return</span>
          <small>Next</small>
        </div>
      </div>
      <div className="journey-note">
        <span className="tick">✓</span>
        <div>
          <strong>Week 4 of 8</strong>
          <p>Goals, sessions and check-ins stay visible to everyone.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <MarketingHeader />

      <section className="hero" id="main-content">
        <div className="hero-copy">
          <span className="eyebrow">Physiotherapy practice management</span>
          <h1>
            Better care starts with a <em>clearer picture.</em>
          </h1>
          <p>
            Bring clinic operations, clinical notes and patient progress into
            one calm, connected workspace.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/demo">
              Book a demo <Arrow />
            </Link>
            <Link className="button button-ghost" href="/consultant">
              Explore the platform <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>JM</span>
              <span>SK</span>
              <span>AL</span>
            </div>
            <p>
              <strong>Built around real clinic days</strong>
              <span>From first assessment to final outcome</span>
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/20860580/pexels-photo-20860580.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Physiotherapist helping a patient with a rehabilitation exercise"
            />
            <div className="image-caption">
              <span className="live-dot" />
              Today’s care, connected
            </div>
          </div>
          <div className="hero-dashboard">
            <div className="dashboard-topbar">
              <div>
                <span className="mini-brand">R</span>
                <strong>Patient overview</strong>
              </div>
              <span className="patient-chip">Sarah J. · Lower back</span>
            </div>
            <div className="dashboard-grid">
              <WellnessCard compact />
              <JourneyCard compact />
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Platform benefits">
        <p>One joined-up view for</p>
        <div>
          <span>Scheduling</span>
          <i />
          <span>Clinical notes</span>
          <i />
          <span>Rehab plans</span>
          <i />
          <span>Patient check-ins</span>
          <i />
          <span>Billing</span>
        </div>
      </section>

      <section className="section product-story">
        <div className="section-heading">
          <span className="eyebrow">See the whole journey</span>
          <h2>Two clear views. One shared understanding.</h2>
          <p>
            RehabSync turns scattered updates into a useful picture of how the
            patient is feeling and where their plan is going.
          </p>
        </div>
        <div className="story-grid">
          <article className="story-card story-wellness">
            <div className="story-copy">
              <span className="number">01</span>
              <h3>Wellness Snapshot</h3>
              <p>
                A concise view of patient-reported recovery, confidence,
                comfort and readiness—without pretending a score can replace
                clinical judgement.
              </p>
              <ul>
                <li>Patient-reported check-ins</li>
                <li>Trends between appointments</li>
                <li>Clinician review and context</li>
              </ul>
            </div>
            <WellnessCard />
          </article>
          <article className="story-card story-journey">
            <JourneyCard />
            <div className="story-copy">
              <span className="number">02</span>
              <h3>Rehab Journey</h3>
              <p>
                Keep milestones, goals and review dates visible, so patients
                know what is happening now and consultants can see what needs
                attention next.
              </p>
              <ul>
                <li>Shared milestones and goals</li>
                <li>Exercise completion history</li>
                <li>Review-ready progress summary</li>
              </ul>
            </div>
          </article>
        </div>
        <div className="home-more"><Link href="/features">Explore all product features <Arrow /></Link></div>
      </section>

      <section className="section role-section">
        <div className="section-heading left">
          <span className="eyebrow">Made for every role</span>
          <h2>One platform. Three focused workspaces.</h2>
        </div>
        <div className="role-grid">
          <Link href="/client" className="role-card">
            <span className="role-icon role-client">C</span>
            <span className="role-kicker">Client workspace</span>
            <h3>Know what to do next.</h3>
            <p>Appointments, exercises, check-ins and progress in plain English.</p>
            <span className="role-link">Open client dashboard <Arrow /></span>
          </Link>
          <Link href="/consultant" className="role-card featured">
            <span className="role-icon role-consultant">P</span>
            <span className="role-kicker">Consultant workspace</span>
            <h3>Start the session informed.</h3>
            <p>Today’s diary, patient context, voice notes and care-plan actions.</p>
            <span className="role-link">Open consultant dashboard <Arrow /></span>
          </Link>
          <Link href="/admin" className="role-card">
            <span className="role-icon role-admin">A</span>
            <span className="role-kicker">Admin workspace</span>
            <h3>See the clinic clearly.</h3>
            <p>Team capacity, onboarding, billing and governance at a glance.</p>
            <span className="role-link">Open admin dashboard <Arrow /></span>
          </Link>
        </div>
        <div className="home-more"><Link href="/solutions">Find the right solution <Arrow /></Link></div>
      </section>
      <SharedCTA />
      <MarketingFooter />
    </main>
  );
}
