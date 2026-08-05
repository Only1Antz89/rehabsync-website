"use client";

import Link from "next/link";
import { useState } from "react";

export type DashboardRole = "client" | "consultant" | "admin";

type DashboardProps = {
  role: DashboardRole;
};

const roleConfig = {
  client: {
    label: "Client",
    name: "Sarah Johnson",
    initials: "SJ",
    greeting: "Good morning, Sarah",
    subtitle: "Here’s what matters for your recovery today.",
    nav: ["Overview", "My journey", "My programme", "Appointments", "Messages", "Documents"],
  },
  consultant: {
    label: "Consultant",
    name: "Joshua Mensah",
    initials: "JM",
    greeting: "Good morning, Joshua",
    subtitle: "You have six appointments and two patient updates to review.",
    nav: ["Overview", "Diary", "Patients", "Clinical notes", "Care plans", "Messages", "Reports"],
  },
  admin: {
    label: "Clinic admin",
    name: "Amelia Clarke",
    initials: "AC",
    greeting: "Good morning, Amelia",
    subtitle: "The clinic is running at 82% capacity this week.",
    nav: ["Overview", "Team", "Locations", "Scheduling", "Billing", "Governance", "Settings"],
  },
} satisfies Record<
  DashboardRole,
  {
    label: string;
    name: string;
    initials: string;
    greeting: string;
    subtitle: string;
    nav: string[];
  }
>;

function Mark() {
  return <span className="dash-mark">R</span>;
}

function ProgressRing({
  score,
  label,
  tone = "teal",
}: {
  score: number;
  label: string;
  tone?: "teal" | "orange";
}) {
  return (
    <div
      className={`dash-ring ${tone}`}
      style={{ "--score": `${score}%` } as React.CSSProperties}
      aria-label={`${label}: ${score}`}
    >
      <span>{score}</span>
      <small>{label}</small>
    </div>
  );
}

function MiniTrend() {
  return (
    <svg className="mini-trend" viewBox="0 0 250 90" role="img" aria-label="Improving trend">
      <defs>
        <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d9488" stopOpacity=".24" />
          <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="area"
        d="M4 70 C25 62, 40 69, 58 55 S92 42, 111 48 S146 34, 165 36 S198 17, 246 16 L246 88 L4 88 Z"
      />
      <path
        className="line"
        d="M4 70 C25 62, 40 69, 58 55 S92 42, 111 48 S146 34, 165 36 S198 17, 246 16"
      />
      <circle cx="246" cy="16" r="4" />
    </svg>
  );
}

function RehabJourney({ admin = false }: { admin?: boolean }) {
  const labels = admin
    ? ["Invited", "Profile", "Compliance", "Live"]
    : ["Assessment", "Plan created", "Build strength", "Return to activity"];
  return (
    <div className="dash-journey">
      {labels.map((label, index) => (
        <div
          className={`dash-journey-step ${index < 2 ? "done" : index === 2 ? "current" : ""}`}
          key={label}
        >
          <b>{index < 2 ? "✓" : index + 1}</b>
          <span>{label}</span>
          <small>{index < 2 ? (index === 0 ? "12 May" : "19 May") : index === 2 ? "In progress" : "Upcoming"}</small>
        </div>
      ))}
    </div>
  );
}

function WellnessSnapshot({ clinician = false }: { clinician?: boolean }) {
  return (
    <article className="dash-card wellness-snapshot">
      <div className="dash-card-head">
        <div>
          <span className="dash-kicker">{clinician ? "Patient check-in" : "Latest check-in"}</span>
          <h2>Wellness Snapshot</h2>
        </div>
        <span className="positive-pill">↑ 12 pts</span>
      </div>
      <div className="snapshot-layout">
        <ProgressRing score={82} label="Wellness" />
        <div className="snapshot-metrics">
          <div><span>Comfort</span><b>7.8</b><i><em style={{ width: "78%" }} /></i></div>
          <div><span>Energy</span><b>6.8</b><i><em style={{ width: "68%" }} /></i></div>
          <div><span>Confidence</span><b>8.4</b><i><em style={{ width: "84%" }} /></i></div>
        </div>
      </div>
      <div className="snapshot-footer">
        <MiniTrend />
        <p><strong>Trending upward</strong><span>Over the last 30 days</span></p>
      </div>
    </article>
  );
}

function JourneyOverview() {
  return (
    <article className="dash-card journey-overview">
      <div className="dash-card-head">
        <div>
          <span className="dash-kicker">Lower back recovery</span>
          <h2>Rehab Journey</h2>
        </div>
        <span className="positive-pill">On track</span>
      </div>
      <RehabJourney />
      <div className="journey-callout">
        <span>✓</span>
        <div>
          <strong>Week 4 target reached</strong>
          <p>Three sessions completed and the latest check-in is improving.</p>
        </div>
        <button type="button">View journey</button>
      </div>
    </article>
  );
}

function ClientDashboard({ notify }: { notify: (message: string) => void }) {
  return (
    <>
      <div className="dash-metrics client-metrics">
        <article className="metric-card accent">
          <span className="metric-icon">✓</span>
          <div><small>Next session</small><strong>Today, 18:30</strong><span>Core stability · 25 mins</span></div>
          <button onClick={() => notify("Session opened")} type="button">Start</button>
        </article>
        <article className="metric-card">
          <small>Weekly streak</small>
          <strong>4 days</strong>
          <span className="metric-change">Best this month</span>
        </article>
        <article className="metric-card">
          <small>Next appointment</small>
          <strong>Fri, 10:30</strong>
          <span>With Joshua Mensah</span>
        </article>
      </div>
      <div className="dash-primary-grid">
        <WellnessSnapshot />
        <JourneyOverview />
      </div>
      <div className="dash-secondary-grid">
        <article className="dash-card programme-card">
          <div className="dash-card-head">
            <div><span className="dash-kicker">Today</span><h2>My programme</h2></div>
            <button className="plain-button" onClick={() => notify("Programme opened")} type="button">View all →</button>
          </div>
          {[
            ["Cat-cow mobility", "2 sets · 10 reps", "8 min", "Ready"],
            ["Dead bug control", "3 sets · 8 reps", "10 min", "Ready"],
            ["Walking target", "Steady pace", "20 min", "Optional"],
          ].map((item, index) => (
            <div className="programme-row" key={item[0]}>
              <span className="programme-number">{index + 1}</span>
              <div><strong>{item[0]}</strong><small>{item[1]}</small></div>
              <span>{item[2]}</span>
              <b>{item[3]}</b>
            </div>
          ))}
        </article>
        <article className="dash-card message-card">
          <div className="dash-card-head"><div><span className="dash-kicker">Care team</span><h2>Latest message</h2></div></div>
          <div className="clinician-profile"><span>JM</span><div><strong>Joshua Mensah</strong><small>Physiotherapist · 24 mins ago</small></div></div>
          <p>“Great work on the home programme. Keep the walking target comfortable and we’ll review on Friday.”</p>
          <button className="secondary-button" onClick={() => notify("Reply window opened")} type="button">Reply to Joshua</button>
        </article>
      </div>
    </>
  );
}

function ConsultantDashboard({ notify }: { notify: (message: string) => void }) {
  const appointments = [
    ["09:00", "Sarah Johnson", "Follow-up", "Checked in"],
    ["10:00", "Michael Chen", "Initial assessment", "Forms complete"],
    ["11:30", "Nadia Patel", "Progress review", "Update to review"],
    ["14:00", "James Wilson", "Follow-up", "Awaiting check-in"],
  ];
  return (
    <>
      <div className="dash-metrics">
        <article className="metric-card"><small>Appointments</small><strong>6</strong><span className="metric-change">First at 09:00</span></article>
        <article className="metric-card"><small>Patient updates</small><strong>2</strong><span>Need review before session</span></article>
        <article className="metric-card"><small>Notes to finish</small><strong>1</strong><span className="warning">From yesterday</span></article>
        <article className="metric-card"><small>Free clinical time</small><strong>1h 45m</strong><span>Across two windows</span></article>
      </div>
      <div className="consultant-main-grid">
        <article className="dash-card schedule-card">
          <div className="dash-card-head">
            <div><span className="dash-kicker">Wednesday 29 July</span><h2>Today’s diary</h2></div>
            <button className="secondary-button small" onClick={() => notify("New appointment flow opened")} type="button">+ Appointment</button>
          </div>
          <div className="appointment-list">
            {appointments.map((item, index) => (
              <button className={`appointment-row ${index === 0 ? "now" : ""}`} key={item[0]} onClick={() => notify(`${item[1]} record opened`)} type="button">
                <time>{item[0]}</time>
                <span className="patient-avatar">{item[1].split(" ").map((part) => part[0]).join("")}</span>
                <div><strong>{item[1]}</strong><small>{item[2]}</small></div>
                <span className={index === 2 ? "update-tag hot" : "update-tag"}>{item[3]}</span>
                <b>→</b>
              </button>
            ))}
          </div>
        </article>
        <article className="dash-card patient-focus">
          <div className="dash-card-head"><div><span className="dash-kicker">Next patient · 09:00</span><h2>Sarah Johnson</h2></div><span className="positive-pill">Checked in</span></div>
          <div className="patient-issue"><span>Lower back pain</span><span>Session 4 of 8</span><span>Pain 2/10</span></div>
          <WellnessSnapshot clinician />
          <button className="primary-wide" onClick={() => notify("Sarah’s patient record opened")} type="button">Open patient record <span>→</span></button>
        </article>
      </div>
      <div className="consultant-lower-grid">
        <article className="dash-card voice-card">
          <div className="dash-card-head"><div><span className="dash-kicker">Clinical workflow</span><h2>Voice notes</h2></div><span className="ai-pill">Speaker suggestions</span></div>
          <p>Capture the conversation, then review the transcript and confirm who is the consultant and patient.</p>
          <div className="waveform" aria-hidden="true">
            {[18, 32, 24, 48, 36, 62, 44, 26, 54, 70, 42, 31, 58, 39, 22, 48, 64, 34, 20, 40].map((height, index) => <i style={{ height }} key={index} />)}
          </div>
          <button className="secondary-button" onClick={() => notify("New voice note started")} type="button"><span className="record-dot" /> Start a voice note</button>
        </article>
        <JourneyOverview />
      </div>
    </>
  );
}

function AdminDashboard({ notify }: { notify: (message: string) => void }) {
  const utilisation: Array<[string, number, string]> = [
    ["Joshua M.", 88, "34h"],
    ["Amara L.", 81, "31h"],
    ["Sophie K.", 74, "28h"],
    ["Daniel R.", 66, "24h"],
  ];
  return (
    <>
      <div className="dash-metrics admin-metrics">
        <article className="metric-card"><small>Active patients</small><strong>428</strong><span className="metric-change">+18 this month</span></article>
        <article className="metric-card"><small>Weekly utilisation</small><strong>82%</strong><span>Across 3 locations</span></article>
        <article className="metric-card"><small>Outstanding invoices</small><strong>£6,240</strong><span className="warning">12 need attention</span></article>
        <article className="metric-card"><small>Team compliance</small><strong>96%</strong><span>2 actions remaining</span></article>
      </div>
      <div className="admin-main-grid">
        <article className="dash-card clinic-performance">
          <div className="dash-card-head">
            <div><span className="dash-kicker">Last 8 weeks</span><h2>Clinic performance</h2></div>
            <select aria-label="Clinic location"><option>All locations</option><option>London</option><option>Manchester</option></select>
          </div>
          <div className="performance-chart">
            <div className="chart-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div>
            <svg viewBox="0 0 740 230" role="img" aria-label="Clinic performance trend rising over eight weeks">
              {[35, 80, 125, 170].map((y) => <line x1="0" x2="740" y1={y} y2={y} key={y} />)}
              <path className="area" d="M5 180 C70 166,100 174,150 146 S245 122,300 134 S390 96,450 104 S540 66,610 78 S685 44,735 50 L735 220 L5 220 Z" />
              <path className="line" d="M5 180 C70 166,100 174,150 146 S245 122,300 134 S390 96,450 104 S540 66,610 78 S685 44,735 50" />
              <path className="line orange" d="M5 192 C90 184,125 176,190 178 S300 160,365 164 S470 146,535 150 S650 132,735 136" />
            </svg>
            <div className="chart-legend"><span><i /> Utilisation</span><span><i className="orange" /> Completed appointments</span></div>
          </div>
        </article>
        <article className="dash-card utilisation-card">
          <div className="dash-card-head"><div><span className="dash-kicker">This week</span><h2>Team utilisation</h2></div><button className="plain-button" onClick={() => notify("Team report opened")} type="button">View team →</button></div>
          {utilisation.map((person) => (
            <div className="utilisation-row" key={person[0]}>
              <span className="patient-avatar">{person[0].split(" ").map((part) => part[0]).join("")}</span>
              <div><strong>{person[0]}</strong><i><em style={{ width: `${person[1]}%` }} /></i></div>
              <b>{person[1]}%</b>
              <small>{person[2]}</small>
            </div>
          ))}
        </article>
      </div>
      <div className="admin-lower-grid">
        <article className="dash-card onboarding-card">
          <div className="dash-card-head"><div><span className="dash-kicker">New starter</span><h2>Priya Shah onboarding</h2></div><span className="positive-pill">3 of 4</span></div>
          <RehabJourney admin />
          <button className="secondary-button" onClick={() => notify("Onboarding checklist opened")} type="button">Open checklist</button>
        </article>
        <article className="dash-card action-card">
          <div className="dash-card-head"><div><span className="dash-kicker">Needs attention</span><h2>Admin actions</h2></div><span className="count-pill">4</span></div>
          {[
            ["Insurance claim", "Nadia Patel · missing reference", "High"],
            ["Data request", "Due in 3 working days", "Review"],
            ["Invoice batch", "12 overdue invoices", "Open"],
          ].map((item) => (
            <button key={item[0]} onClick={() => notify(`${item[0]} opened`)} type="button">
              <span className="action-dot" />
              <div><strong>{item[0]}</strong><small>{item[1]}</small></div>
              <b>{item[2]}</b>
            </button>
          ))}
        </article>
      </div>
    </>
  );
}

const clientSections: Record<string, { intro: string; items: string[][] }> = {
  "My journey": {
    intro: "Your goals, milestones and review points in one clear timeline.",
    items: [["Build confidence walking", "82% complete", "On track"], ["Return to desk work", "3 of 4 milestones", "Review Friday"], ["Comfort during movement", "7.8 / 10", "Improving"]],
  },
  Appointments: {
    intro: "Upcoming appointments and everything you need before each session.",
    items: [["Friday 31 July · 10:30", "Joshua Mensah", "Progress review"], ["Friday 7 August · 11:00", "Joshua Mensah", "Follow-up"], ["Friday 21 August · 10:30", "Joshua Mensah", "Outcome review"]],
  },
  Messages: {
    intro: "A simple, secure conversation with your care team.",
    items: [["Joshua Mensah", "Great work on the home programme. We’ll review on Friday.", "24 min ago"], ["Clinic reception", "Your appointment on Friday is confirmed.", "Yesterday"], ["Sarah Johnson", "Walking target completed without increased discomfort.", "Draft"]],
  },
  Documents: {
    intro: "Forms, letters and programme information shared with you.",
    items: [["Initial assessment summary", "PDF · 18 July 2026", "View"], ["Current rehabilitation programme", "PDF · Updated yesterday", "Download"], ["Consent and privacy form", "Signed · 12 July 2026", "View"]],
  },
};

function ClientWorkspace({ active, notify }: { active: string; notify: (message: string) => void }) {
  const [completed, setCompleted] = useState<string[]>(["Cat-cow mobility"]);

  if (active === "My programme") {
    const exercises = [
      ["Cat-cow mobility", "2 sets · 10 reps", "8 mins"],
      ["Dead bug control", "3 sets · 8 reps", "10 mins"],
      ["Supported walking", "Comfortable pace", "20 mins"],
      ["Hip flexor mobility", "2 sets · 30 sec", "6 mins"],
    ];
    return (
      <div className="client-workspace">
        <article className="dash-card client-session-player">
          <div className="session-visual"><span>Today’s programme</span><strong>{completed.length} of {exercises.length}</strong><button type="button" onClick={() => notify("Guided session started")}>▶ Start guided session</button></div>
          <div className="exercise-checklist">
            <div className="dash-card-head"><div><span className="dash-kicker">Week 4 · Session B</span><h2>Core control and comfortable movement</h2></div><span className="positive-pill">32 mins</span></div>
            {exercises.map(([name, dosage, time]) => {
              const done = completed.includes(name);
              return <button className={done ? "done" : ""} type="button" key={name} onClick={() => setCompleted(done ? completed.filter((item) => item !== name) : [...completed, name])}><span>{done ? "✓" : "○"}</span><div><strong>{name}</strong><small>{dosage}</small></div><b>{time}</b></button>;
            })}
          </div>
        </article>
        <article className="dash-card safety-note"><span>i</span><div><strong>Follow your clinician’s programme</strong><p>Stop and contact your care team if an exercise feels unsuitable. RehabSync does not alter or recommend treatment.</p></div></article>
      </div>
    );
  }

  const section = clientSections[active] ?? clientSections["My journey"];
  return (
    <div className="client-workspace">
      {active === "My journey" && <div className="dash-primary-grid"><WellnessSnapshot /><JourneyOverview /></div>}
      <article className="dash-card client-list-card">
        <div className="dash-card-head"><div><span className="dash-kicker">MY RECOVERY</span><h2>{active}</h2><p>{section.intro}</p></div><button className="secondary-button" type="button" onClick={() => notify(`${active} action opened`)}>+ Add update</button></div>
        {section.items.map(([title, detail, status]) => <button type="button" key={title} onClick={() => notify(`${title} opened`)}><span className="client-list-icon">{active === "Messages" ? "✉" : active === "Documents" ? "▤" : active === "Appointments" ? "◷" : "✓"}</span><div><strong>{title}</strong><small>{detail}</small></div><b>{status}</b><i>→</i></button>)}
      </article>
    </div>
  );
}

const consultantRows: Record<string, string[][]> = {
  Diary: [["09:00", "Sarah Johnson", "Follow-up", "Checked in"], ["10:00", "Michael Chen", "Initial assessment", "Forms complete"], ["11:30", "Nadia Patel", "Progress review", "Update to review"], ["14:00", "James Wilson", "Follow-up", "Awaiting check-in"], ["15:30", "Emily Carter", "Outcome review", "Ready"]],
  Patients: [["Sarah Johnson", "Lower back", "Session 4 of 8", "Improving"], ["Michael Chen", "Right shoulder", "Initial assessment", "New"], ["Nadia Patel", "Post-op knee", "Week 6", "Review"], ["James Wilson", "Neck pain", "Session 2 of 6", "On track"], ["Emily Carter", "Ankle sprain", "Outcome review", "Complete"]],
  Messages: [["Sarah Johnson", "Walking target completed comfortably", "24 min ago", "Unread"], ["Nadia Patel", "New wellness check-in submitted", "1 hour ago", "Review"], ["Clinic reception", "Michael Chen forms completed", "2 hours ago", "Info"]],
  Reports: [["Active caseload", "38 patients", "+4 this month", "View"], ["Programme completion", "78%", "+6% vs last month", "View"], ["Documentation", "96% complete", "2 notes outstanding", "Open"], ["Patient check-ins", "84% response", "Weekly", "Export"]],
};

function ConsultantWorkspace({ active, notify }: { active: string; notify: (message: string) => void }) {
  if (active === "Clinical notes") {
    return (
      <div className="consultant-workspace clinical-note-demo">
        <article className="dash-card transcript-panel">
          <div className="dash-card-head"><div><span className="dash-kicker">SARAH JOHNSON · TODAY 09:00</span><h2>Reviewable voice note</h2></div><span className="ai-pill">Speaker suggestions</span></div>
          <div className="transcript-controls"><button type="button" onClick={() => notify("Audio playback started")}>▶ 02:14</button><div className="waveform">{[22,34,18,46,31,55,28,62,42,20,49,36,57,28,45,20].map((height,index)=><i style={{height}} key={index}/>)}</div></div>
          <div className="transcript-line"><span className="speaker clinician">JM</span><div><b>Suggested: Consultant</b><p>How have you been feeling since the last session, and have you managed the exercises?</p></div><button type="button" onClick={() => notify("Speaker confirmed as consultant")}>Confirm</button></div>
          <div className="transcript-line"><span className="speaker patient">SJ</span><div><b>Suggested: Patient</b><p>The back pain has been around two out of ten most days. I’ve kept up with the cat-cow stretches.</p></div><button type="button" onClick={() => notify("Speaker confirmed as patient")}>Confirm</button></div>
        </article>
        <article className="dash-card note-builder"><span className="dash-kicker">DRAFT NOTE</span><h2>Structured summary</h2><label>Subjective<textarea defaultValue="Patient reports lower back pain reduced to 2/10 most days and good adherence to the home programme." /></label><label>Plan<textarea defaultValue="Review current programme and walking tolerance during today’s appointment." /></label><button className="dashboard-primary-action" type="button" onClick={() => notify("Draft saved for clinical review")}>Save draft for review</button></article>
      </div>
    );
  }

  if (active === "Care plans") {
    return (
      <div className="consultant-workspace">
        <article className="dash-card care-plan-builder">
          <div className="dash-card-head"><div><span className="dash-kicker">SARAH JOHNSON · LOWER BACK</span><h2>Clinician-led programme builder</h2></div><button className="dashboard-primary-action" type="button" onClick={() => notify("Exercise library opened")}>+ Add exercise</button></div>
          {[["Cat-cow mobility","2","10 reps","Daily"],["Dead bug control","3","8 reps","4× weekly"],["Supported walking","1","20 mins","Daily"]].map((row,index)=><div className="builder-row" key={row[0]}><span>{index+1}</span><strong>{row[0]}</strong><label>Sets<input defaultValue={row[1]} /></label><label>Dosage<input defaultValue={row[2]} /></label><label>Frequency<select defaultValue={row[3]}><option>{row[3]}</option><option>Daily</option><option>3× weekly</option></select></label><button type="button" onClick={() => notify(`${row[0]} menu opened`)}>•••</button></div>)}
          <div className="builder-footer"><p>RehabSync organises the programme. Exercise selection, dosage and review remain clinician decisions.</p><button className="dashboard-primary-action" type="button" onClick={() => notify("Programme saved as draft")}>Save programme</button></div>
        </article>
      </div>
    );
  }

  const rows = consultantRows[active] ?? consultantRows.Diary;
  return (
    <div className="consultant-workspace">
      <div className="workspace-toolbar"><div><button className="active" type="button">All</button><button type="button">Needs attention</button><button type="button">Recently updated</button></div><button className="dashboard-primary-action" type="button" onClick={() => notify(`New ${active.toLowerCase()} item opened`)}>+ New</button></div>
      <article className="dash-card consultant-data-view">
        <div className="dash-card-head"><div><span className="dash-kicker">CLINICAL WORKSPACE</span><h2>{active}</h2></div><input aria-label={`Filter ${active}`} placeholder={`Filter ${active.toLowerCase()}…`} /></div>
        {rows.map((row) => <button type="button" key={row.join("-")} onClick={() => notify(`${row[1] ?? row[0]} opened`)}>{row.map((cell,index)=><span key={cell} className={index === 0 ? "primary-cell" : ""}>{cell}</span>)}<b>→</b></button>)}
      </article>
    </div>
  );
}

const adminRows: Record<string, string[][]> = {
  Team: [["Joshua Mensah", "Physiotherapist", "London", "Active"], ["Amara Lewis", "Physiotherapist", "Manchester", "Active"], ["Sophie King", "Senior physiotherapist", "London", "Active"], ["Priya Shah", "Physiotherapist", "Birmingham", "Onboarding"]],
  Locations: [["London Clinic", "8 consultants", "88% utilisation", "Open"], ["Manchester Clinic", "5 consultants", "79% utilisation", "Open"], ["Birmingham Clinic", "3 consultants", "72% utilisation", "Setup"]],
  Scheduling: [["London", "48 appointments", "4 gaps", "86%"], ["Manchester", "31 appointments", "6 gaps", "78%"], ["Birmingham", "18 appointments", "3 gaps", "72%"], ["Remote", "22 appointments", "2 gaps", "91%"]],
  Billing: [["INV-2048", "Northbridge Insurance", "£1,240", "Overdue"], ["INV-2051", "Sarah Johnson", "£95", "Due Friday"], ["INV-2053", "Welllife Partners", "£2,480", "Processing"], ["INV-2056", "Michael Chen", "£120", "Paid"]],
  Governance: [["Professional registration review", "2 team members", "Due in 14 days", "Review"], ["Data access audit", "All locations", "Completed yesterday", "View"], ["Policy acknowledgement", "3 outstanding", "Due Friday", "Send reminder"], ["Subject access request", "1 open request", "Due in 3 days", "Open"]],
  Settings: [["Organisation profile", "Physio Health UK", "Company details", "Edit"], ["Roles and permissions", "6 role templates", "Access controls", "Manage"], ["Notifications", "Email and in-app", "Team defaults", "Configure"], ["Integrations", "3 connected services", "Operational tools", "View"]],
};

function AdminWorkspace({ active, notify }: { active: string; notify: (message: string) => void }) {
  const rows = adminRows[active] ?? adminRows.Team;
  return (
    <div className="admin-workspace">
      <div className="admin-section-metrics"><article><small>{active} records</small><strong>{rows.length}</strong><span>Across the organisation</span></article><article><small>Needs attention</small><strong>{active === "Billing" ? "12" : "2"}</strong><span>Actions remaining</span></article><article><small>Last updated</small><strong>Today</strong><span>09:42 by Amelia</span></article></div>
      <article className="dash-card admin-table">
        <div className="dash-card-head"><div><span className="dash-kicker">ORGANISATION CONTROL</span><h2>{active}</h2></div><div><input placeholder={`Search ${active.toLowerCase()}…`} /><button className="dashboard-primary-action" type="button" onClick={() => notify(`Add ${active.toLowerCase()} opened`)}>+ Add</button></div></div>
        <div className="admin-table-head"><span>Record</span><span>Details</span><span>Status</span><span>Action</span></div>
        {rows.map((row) => <button type="button" key={row[0]} onClick={() => notify(`${row[0]} opened`)}><span className="primary-cell">{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span><b>{row[3]} →</b></button>)}
      </article>
    </div>
  );
}

export default function Dashboard({ role }: DashboardProps) {
  const config = roleConfig[role];
  const [active, setActive] = useState("Overview");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  return (
    <main className={`dashboard-shell role-${role}`}>
      <aside className={menuOpen ? "dashboard-sidebar open" : "dashboard-sidebar"}>
        <div className="sidebar-brand">
          <Mark />
          <strong>RehabSync</strong>
        </div>
        <div className="workspace-chip">
          <span>{role === "client" ? "SJ" : "PH"}</span>
          <div><small>Workspace</small><strong>{role === "client" ? "My recovery" : "Physio Health UK"}</strong></div>
          <b>⌄</b>
        </div>
        <nav aria-label={`${config.label} dashboard navigation`}>
          {config.nav.map((item, index) => (
            <button
              className={active === item ? "active" : ""}
              key={item}
              onClick={() => {
                setActive(item);
                setMenuOpen(false);
              }}
              type="button"
            >
              <span>{["⌂", "◫", "♙", "□", "◇", "○", "⌁"][index]}</span>
              {item}
              {item === "Messages" && <b>2</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Link href="/">← Public website</Link>
          <div className="support-card">
            <span>?</span>
            <div><strong>Need help?</strong><small>Support usually replies quickly.</small></div>
          </div>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topnav">
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} type="button" aria-label="Toggle navigation">☰</button>
          <div className="dash-search">
            <span>⌕</span>
            <input aria-label="Search" placeholder={role === "client" ? "Search my care plan" : "Search patients, records or actions"} />
            <kbd>⌘ K</kbd>
          </div>
          <div className="role-switcher">
            <span>Demo:</span>
            <Link className={role === "client" ? "active" : ""} href="/client">Client</Link>
            <Link className={role === "consultant" ? "active" : ""} href="/consultant">Consultant</Link>
            <Link className={role === "admin" ? "active" : ""} href="/admin">Admin</Link>
          </div>
          <button className="notification-button" onClick={() => notify("You’re all caught up")} type="button" aria-label="Notifications">♢<span>2</span></button>
          <div className="profile-menu"><span>{config.initials}</span><div><strong>{config.name}</strong><small>{config.label}</small></div><b>⌄</b></div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-title">
            <div>
              <span>{active}</span>
              <h1>{active === "Overview" ? config.greeting : active}</h1>
              <p>{active === "Overview" ? config.subtitle : role === "client" ? "Everything you need for this part of your recovery." : role === "consultant" ? "A working clinical view with realistic demonstration data." : "Organisation-wide controls and operational information."}</p>
            </div>
            <div className="title-actions">
              <button className="secondary-button" onClick={() => notify("Report ready for review")} type="button">Export summary</button>
              <button className="dashboard-primary-action" onClick={() => notify(role === "client" ? "Check-in opened" : role === "consultant" ? "New patient flow opened" : "Invite team member opened")} type="button">
                {role === "client" ? "Complete check-in" : role === "consultant" ? "+ New patient" : "+ Invite team member"}
              </button>
            </div>
          </div>

          {active === "Overview" && role === "client" && <ClientDashboard notify={notify} />}
          {active === "Overview" && role === "consultant" && <ConsultantDashboard notify={notify} />}
          {active === "Overview" && role === "admin" && <AdminDashboard notify={notify} />}
          {active !== "Overview" && role === "client" && <ClientWorkspace active={active} notify={notify} />}
          {active !== "Overview" && role === "consultant" && <ConsultantWorkspace active={active} notify={notify} />}
          {active !== "Overview" && role === "admin" && <AdminWorkspace active={active} notify={notify} />}

          <footer className="product-demo-disclaimer">
            <span>DEMONSTRATION ENVIRONMENT</span>
            <p>This interactive product preview uses fictional data. Features, workflows, availability and visual design are illustrative and subject to change as RehabSync develops.</p>
          </footer>
        </div>
      </section>

      {toast && <div className="demo-toast" role="status"><span>✓</span>{toast}</div>}
      {menuOpen && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} type="button" />}
    </main>
  );
}
