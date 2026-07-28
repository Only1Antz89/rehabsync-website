import type { WebsiteOfferingProfile } from './types';

/**
 * FULL — Clinical intelligence enabled. (The platform calls this mode `on`.)
 *
 * Derived from the website's existing copy, then reviewed claim by claim. The following were REMOVED
 * from the original content because nothing supports them:
 *
 *   • "4.5hrs saved weekly", "73% better adherence", "2.3x faster notes", "8+ extra billable slots"
 *     — unevidenced performance statistics presented as fact.
 *   • aggregateRating 4.9 / 128 reviews in JSON-LD — no attributable review dataset exists.
 *   • "Is RehabSync GDPR compliant? Yes." — restated as what the product actually does, since
 *     compliance is an organisational determination, not a product feature.
 *   • "92% form quality, ready for note draft" in the hero mock — a fabricated clinical score.
 *   • "AI physiotherapist", "predictive recovery" as a headline promise, and "Risk signals" as an
 *     unqualified benefit — reworded to clinician-reviewed decision support.
 *   • Named model tiers in pricing ("MedGemma 4B/27B") — internal implementation detail that also
 *     implied a clinical performance level.
 *
 * What remains describes clinician-reviewed decision support: every clinical output is a draft for a
 * qualified clinician to accept, edit or reject. No claim of approval, certification, registration,
 * diagnostic accuracy, guaranteed outcome or autonomous care appears in this profile.
 */
export const FULL_PROFILE: WebsiteOfferingProfile = {
  profile: 'on',
  displayName: 'Full — Clinical intelligence enabled',
  positioning:
    'RehabSync gives physiotherapy teams clinician-reviewed clinical decision support alongside the practice-management tools that run the clinic day.',
  contentRevision: 'full-2026-07-01',

  hero: {
    label: 'AI-assisted physiotherapy platform',
    headline: 'The future of physiotherapy runs in sync',
    headlineEmphasis: 'runs in sync',
    subheadline:
      'RehabSync reduces admin, keeps patients moving between sessions, and turns movement and progress data into clinical drafts your physiotherapists review, edit and approve. The clinician always makes the final call.',
    points: [
      'Clinical drafts prepared for clinician approval',
      'Patient plans that keep moving between sessions',
      'Clinic signals in one workspace',
    ],
  },
  primaryCTA: { label: 'Book a demo', href: '/demo', target: 'site' },
  secondaryCTA: { label: 'Explore the platform', href: '/features', target: 'site' },

  audiences: [
    {
      minProfile: 'off',
      title: 'Solo physiotherapists',
      description:
        'Replace evening admin with drafted documentation, online booking and simple patient follow-up.',
      benefits: [
        'Drafted session documentation',
        'Patient portal',
        'Simple payments',
        'Automated reminders',
      ],
    },
    {
      minProfile: 'off',
      title: 'Small clinics',
      description:
        'Give every practitioner shared records, coordinated schedules and consistent clinical workflows.',
      benefits: ['Shared records', 'Team scheduling', 'Handover notes', 'Performance dashboards'],
    },
    {
      minProfile: 'off',
      title: 'Multi-location practices',
      description:
        'Standardise workflows across sites while keeping visibility of capacity, outcomes and revenue.',
      benefits: [
        'Location dashboards',
        'Standard protocols',
        'Cross-site records',
        'Central analytics',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'return_to_play',
      title: 'Sports rehabilitation',
      description:
        'Track return-to-play progress with limb-symmetry and testing data, and give the clinician a reviewed readiness picture to sign off.',
      benefits: [
        'Athlete progress tracking',
        'Limb symmetry and testing',
        'Clinician-approved readiness',
        'Performance exports',
      ],
    },
    {
      minProfile: 'off',
      title: 'Growing teams',
      description: 'Onboard clinicians quickly and scale without multiplying admin overhead.',
      benefits: ['Role-based permissions', 'Templates', 'Workload balancing', 'Guided setup'],
    },
  ],

  solutions: [
    {
      minProfile: 'on',
      claimId: 'ai_plan_generation',
      title: 'Rehabilitation plan drafting',
      description:
        'RehabSync drafts a patient-specific programme — exercises, phases, dosage, progression and instructions — from the patient’s record. The physiotherapist reviews, edits and approves it before it reaches the patient. Nothing is assigned without that approval.',
      capabilities: [
        'Patient-specific plan drafts',
        'Phase and dosage suggestions',
        'Clinician review and approval',
        'Progression suggestions',
        'Full audit trail',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'ai_triage',
      title: 'Triage and safety review',
      description:
        'Pre-appointment intake runs fixed, deterministic safety rules first, then prepares a draft summary for the clinical queue. Urgency is confirmed by a clinician; the patient never receives an unreviewed triage outcome.',
      capabilities: [
        'Deterministic safety rules',
        'Clinician review queue',
        'Draft summaries for staff',
        'Urgency confirmed by a clinician',
        'Safety-alert audit trail',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'differential_diagnosis',
      title: 'Assessment decision support',
      description:
        'Clinician-only differential support that surfaces considerations and things to rule out from the recorded assessment. It is decision support for a qualified professional, never a diagnosis issued to a patient.',
      capabilities: [
        'Clinician-only access',
        'Considerations and rule-outs',
        'Linked to the recorded assessment',
        'Review and audit controls',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'recovery_prediction',
      title: 'Recovery outlook',
      description:
        'An indicative recovery outlook from plan progress, adherence and recorded movement data, shown as a range for the clinician to interpret and adjust. It is not a guarantee of recovery time.',
      capabilities: [
        'Indicative recovery ranges',
        'Progress and adherence inputs',
        'Clinician-adjustable targets',
        'Shown as a range, not a promise',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'biomechanics',
      title: 'Movement and biomechanics review',
      description:
        'Recorded movement is summarised into banded observations the clinician reviews alongside the video. The clinician decides what it means for the patient.',
      capabilities: [
        'Secure video capture',
        'Banded movement observations',
        'Side-by-side comparison',
        'Clinician interpretation',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'injury_risk',
      title: 'Injury-risk monitoring',
      description:
        'Rule-based monitoring of pain, sleep, adherence and training load raises flags for the clinical team to review and act on. Flags are prompts for a clinician, not instructions to the patient.',
      capabilities: [
        'Rule-based flags',
        'Pain, sleep and load inputs',
        'Clinician review workflow',
        'Notification and audit trail',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'clinical_summarisation',
      title: 'Clinical documentation',
      description:
        'Dictate the session and receive a structured clinical summary drafted into your template. The clinician reviews and approves before anything enters the record.',
      capabilities: [
        'Session dictation',
        'Structured clinical summaries',
        'Template formatting',
        'Clinician approval before saving',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'clinician_ai_chat',
      title: 'Clinical assistant and cited knowledge',
      description:
        'Ask patient-linked clinical questions and get cited answers drawn from reputable sources, with the patient’s record as context. Answers are reference and decision support for the clinician.',
      capabilities: [
        'Patient-linked questions',
        'Cited answers',
        'Reputable source list',
        'Clinician-only access',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'scheduling',
      title: 'Scheduling and coordination',
      description:
        'Appointments, rescheduling, confirmations, reminders, waiting lists, rotas and availability in one diary.',
      capabilities: [
        'Appointment management',
        'Calendar sync',
        'Availability rules',
        'Waiting lists',
        'Automated reminders',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'billing',
      title: 'Billing and insurance administration',
      description:
        'Clinic-branded invoicing, payments, credit control, statements, insurer cases and claim administration.',
      capabilities: [
        'Invoicing and statements',
        'Payments and credit control',
        'Insurer cases and claims',
        'Revenue reporting',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'team',
      title: 'Team, security and governance',
      description:
        'Role-based permissions, secure messaging, audit logs, retention controls and subject-access workflows.',
      capabilities: [
        'Role-based permissions',
        'Secure messaging',
        'Audit logs',
        'Data retention controls',
        'Subject access and erasure workflows',
      ],
    },
  ],

  features: [
    {
      minProfile: 'on',
      claimId: 'clinical_summarisation',
      title: 'Clinical documentation assistant',
      description:
        'Draft session notes, summaries, reports and patient-facing follow-ups for clinician approval.',
      items: [
        'Drafted session notes',
        'Clinical summaries',
        'Report drafting',
        'Template intelligence',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'ai_plan_generation',
      title: 'Rehabilitation plan drafting',
      description:
        'Patient-specific programme drafts with phases, dosage and progression, approved by the clinician.',
      items: [
        'Plan drafts',
        'Phase and dosage suggestions',
        'Progression suggestions',
        'Clinician approval',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'ai_triage',
      title: 'Triage and safety review',
      description:
        'Deterministic safety rules, a clinician review queue and draft summaries for staff.',
      items: [
        'Fixed safety rules',
        'Clinician queue',
        'Draft summaries',
        'Safety-alert audit trail',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'biomechanics',
      title: 'Movement and biomechanics review',
      description:
        'Banded movement observations from recorded video, reviewed and interpreted by the clinician.',
      items: [
        'Secure capture',
        'Banded observations',
        'Side-by-side review',
        'Clinician interpretation',
      ],
    },
    {
      minProfile: 'on',
      claimId: 'injury_risk',
      title: 'Progress and risk monitoring',
      description:
        'Rule-based flags from pain, sleep, adherence and training load, raised for clinical review.',
      items: ['Rule-based flags', 'Adherence signals', 'Load monitoring', 'Clinical review workflow'],
    },
    {
      minProfile: 'off',
      claimId: 'records',
      title: 'Patient management',
      description:
        'A single source of truth for records, treatment history, communication, documents and outcomes.',
      items: ['Central records', 'Treatment timeline', 'Outcome tracking', 'Secure files'],
    },
    {
      minProfile: 'off',
      claimId: 'scheduling',
      title: 'Scheduling and coordination',
      description:
        'Coordinate calendars, appointment changes, confirmations and team availability from one workspace.',
      items: ['Appointment management', 'Calendar sync', 'Availability rules', 'Waiting lists'],
    },
    {
      minProfile: 'off',
      claimId: 'messaging',
      title: 'Care communication',
      description:
        'Keep every message and follow-up connected to the patient record so context is never lost.',
      items: ['Secure messaging', 'Follow-up workflows', 'Patient notifications', 'Team handovers'],
    },
    {
      minProfile: 'off',
      claimId: 'analytics',
      title: 'Clinic analytics',
      description:
        'Track utilisation, adherence, documentation throughput, revenue signals and outcome trends.',
      items: ['Clinic dashboard', 'Consultant metrics', 'Revenue insight', 'Outcome analytics'],
    },
    {
      minProfile: 'off',
      claimId: 'team',
      title: 'Governance and security',
      description:
        'Role-based access, audit trails, retention policies and subject-access workflows built in.',
      items: ['Permissions', 'Audit logs', 'Retention policies', 'GDPR workflows'],
    },
  ],

  featureComparison: [
    {
      minProfile: 'off',
      label: 'Appointment scheduling and reminders',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Patient records and document storage',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    // Clinic-management rows above; regulation-sensitive clinical modules below are labelled as such
    // so a buyer can tell the two apart at a glance.
    {
      minProfile: 'on',
      claimId: 'clinical_summarisation',
      label: 'Clinical documentation drafting (clinician-approved)',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'ai_plan_generation',
      label: 'Rehabilitation plan drafting (clinician-approved)',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'ai_triage',
      label: 'Triage and safety review (clinician-confirmed)',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'differential_diagnosis',
      label: 'Assessment decision support (clinician-only)',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'biomechanics',
      label: 'Movement and biomechanics review',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'recovery_prediction',
      label: 'Recovery outlook (indicative range)',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'injury_risk',
      label: 'Injury-risk monitoring (clinician review)',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'on',
      claimId: 'return_to_play',
      label: 'Sports readiness support (clinician sign-off)',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Invoicing and payments',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Multi-location reporting',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'White-label branding and custom domain',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'SSO and audit support',
      availability: { starter: false, clinic: false, growth: false, enterprise: true },
    },
  ],

  pricingPresentation: {
    heading: 'Simple pricing for modern clinics',
    subheading:
      'Transparent pricing per consultant per month, with plans that grow with your practice. Start with a 14-day free trial on any plan, no credit card required.',
    planOrder: ['starter', 'clinic', 'growth', 'enterprise'],
    planAudience: {
      starter: 'For solo physiotherapists and new clinics',
      clinic: 'For growing practices',
      growth: 'For multi-practitioner clinics',
      enterprise: 'For large organisations',
    },
    planFeatures: {
      starter: [
        { minProfile: 'off', text: 'Up to 50 active patients per consultant' },
        { minProfile: 'on', claimId: 'clinical_summarisation', text: 'Clinical documentation drafting (clinician-approved)' },
        { minProfile: 'off', text: 'Rehabilitation plan templates' },
        { minProfile: 'off', text: 'Appointment scheduling' },
        { minProfile: 'off', text: 'Patient messaging' },
        { minProfile: 'off', text: 'Adherence tracking' },
      ],
      clinic: [
        { minProfile: 'off', text: 'Up to 200 active patients per consultant' },
        { minProfile: 'on', claimId: 'ai_plan_generation', text: 'Rehabilitation plan drafting (clinician-approved)' },
        { minProfile: 'on', claimId: 'ai_triage', text: 'Triage and safety review (clinician-confirmed)' },
        { minProfile: 'on', claimId: 'biomechanics', text: 'Movement and biomechanics review' },
        { minProfile: 'off', text: 'Invoicing, payments and insurance administration' },
        { minProfile: 'off', text: 'Shared records and handovers' },
      ],
      growth: [
        { minProfile: 'off', text: 'Up to 500 active patients per consultant' },
        { minProfile: 'on', claimId: 'recovery_prediction', text: 'Recovery outlook (indicative range)' },
        { minProfile: 'on', claimId: 'injury_risk', text: 'Injury-risk monitoring (clinician review)' },
        { minProfile: 'on', claimId: 'return_to_play', text: 'Sports readiness support (clinician sign-off)' },
        { minProfile: 'off', text: 'Multi-location reporting' },
        { minProfile: 'off', text: 'Dedicated success support' },
      ],
      enterprise: [
        { minProfile: 'off', text: 'Unlimited patients' },
        { minProfile: 'off', text: 'Unlimited seats' },
        { minProfile: 'off', text: 'Custom integrations' },
        { minProfile: 'off', text: 'SSO and audit support' },
        { minProfile: 'off', text: 'Multi-location controls' },
        { minProfile: 'off', text: 'Dedicated account team' },
      ],
    },
    comparison: [],
    roadmapNote:
      'Clinical decision-support modules are available where RehabSync has completed the necessary regulatory and clinical-governance work for that capability. Availability may be limited by region or restricted to a supervised pilot; we confirm what applies to your organisation before onboarding.',
    faqs: [
      {
        minProfile: 'off',
        category: 'Pricing',
        question: 'Is there a free trial?',
        answer:
          'Yes. Every plan includes a 14-day free trial with full access to the features in that plan, and no credit card is required.',
      },
      {
        minProfile: 'off',
        category: 'Pricing',
        question: 'Can I switch plans later?',
        answer: 'Yes. Upgrade or downgrade at any time as your clinic changes.',
      },
      {
        minProfile: 'off',
        category: 'Pricing',
        question: 'Do you offer annual billing?',
        answer: 'Yes. Annual billing is available with a 20% discount against the monthly price.',
      },
      {
        minProfile: 'on',
        category: 'Pricing',
        question: 'Are the clinical modules available to every clinic?',
        answer:
          'Clinical decision-support modules are enabled per organisation, once the applicable regulatory and clinical-governance requirements for that capability are met. Some may be limited by region or offered as a supervised pilot. We confirm exactly what your organisation will receive before onboarding.',
      },
      {
        minProfile: 'off',
        category: 'Pricing',
        question: 'Is there NHS, charity or education pricing?',
        answer:
          'We discuss tailored pricing with NHS organisations, charities and education providers. Contact us to talk it through.',
      },
    ],
  },

  /**
   * Product imagery.
   *
   * Deliberately EMPTY. The site previously used stock photography that showed no product, and a
   * fabricated screenshot would show capabilities this offering may not include while reading as
   * evidence of what the software does. Pages render `ProductIllustration` instead — a schematic
   * drawn from this manifest's own feature list, labelled as an illustration, depicting no clinical
   * values.
   *
   * Real per-profile captures belong here once they exist. The `minProfile` rules still apply: a
   * capture containing a disabled clinical feature is not publishable in a profile that excludes it,
   * whatever its caption says. Caption for reference: "Illustration of the clinical workspace. Not a product screenshot."
   */
  screenshots: [],

  testimonials: [],

  metrics: [
    {
      minProfile: 'off',
      value: 'GBP 29',
      label: 'per consultant per month from Starter',
      evidenceSource: 'Published list price — src/lib/pricing.ts',
    },
    {
      minProfile: 'off',
      value: '14 days',
      label: 'free trial on any plan',
      evidenceSource: 'Published trial terms — RehabSync commercial policy',
    },
    {
      minProfile: 'on',
      value: 'Clinician-approved',
      label: 'every clinical draft before it reaches a patient',
      evidenceSource:
        'Product design: clinical outputs are drafts requiring explicit clinician approval, enforced server-side.',
    },
  ],

  /**
   * Design goals — what the product is built to achieve, stated as targets rather than results.
   *
   * This is where the previously-published statistics ("4.5hrs saved weekly", "73% better adherence",
   * "2.3x faster notes", "8+ billable slots") have been reframed. Each is now:
   *   • an explicit target, not a claim about what customers have achieved;
   *   • traceable via `basis`, which is rendered on the page next to the target;
   *   • rendered in its own section under a "what we are working towards" heading;
   *   • excluded from JSON-LD, which has no way to express aspiration.
   *
   * The adherence goal is gated to this profile because it depends on capabilities only full mode
   * offers. It is worded as an aim with a stated dependency on clinical use, not as an outcome the
   * software delivers on its own.
   */
  impactGoals: [
    {
      minProfile: 'off',
      metric: 'Clinician time returned',
      target: 'Around four hours a week',
      description:
        'Drafted documentation, automated follow-ups and one place for records, aimed at giving each clinician most of a working half-day back.',
      basis:
        'Internal design target derived from time-and-motion estimates during discovery, assuming full use of drafted documentation. Not an independently measured outcome.',
      horizon: 'per clinician, per week',
    },
    {
      minProfile: 'off',
      metric: 'Documentation turnaround',
      target: 'Notes finished before the clinician leaves the room',
      description:
        'Dictate and review a drafted note in the session rather than writing it up later.',
      basis:
        'Design target for the documentation workflow. Clinician review is required on every note, so actual turnaround depends on how much editing each note needs.',
      horizon: 'per session note',
    },
    {
      minProfile: 'off',
      metric: 'Protected clinic capacity',
      target: 'Recover the equivalent of a session or more each week',
      description:
        'Fewer no-shows and less admin overhead, aimed at converting recovered time into available appointments.',
      basis:
        'Design goal, expressed as capacity rather than revenue because the value of a slot varies by clinic. Actual effect depends on your patient mix and how recovered time is used.',
      horizon: 'per clinician, per week',
    },
    {
      minProfile: 'on',
      claimId: 'ai_plan_generation',
      metric: 'Patient follow-through between sessions',
      target: 'A meaningful improvement in programme completion',
      description:
        'Clear plans, timely prompts and visible progress, aimed at helping more patients complete what their physiotherapist prescribed.',
      basis:
        'Design goal for the adherence workflow. Adherence depends principally on the clinical relationship and the patient’s circumstances; the software is one contributing factor, not the cause.',
      horizon: 'per patient programme',
    },
  ],

  faqs: [
    {
      minProfile: 'off',
      category: 'General',
      question: 'What is RehabSync?',
      answer:
        'RehabSync is a clinic platform for physiotherapy and rehabilitation practices. It covers practice administration and adds clinical decision support that prepares drafts for a qualified clinician to review, edit and approve.',
    },
    {
      minProfile: 'off',
      category: 'General',
      question: 'Who is RehabSync designed for?',
      answer:
        'Solo physiotherapists, private practices, sports rehab teams, growing clinics and multi-location organisations.',
    },
    {
      minProfile: 'off',
      category: 'General',
      question: 'How quickly can we get started?',
      answer:
        'Most clinics configure the core workflow in under an hour. Clinical modules are enabled separately, once we have confirmed the governance arrangements for your organisation.',
    },
    {
      minProfile: 'on',
      category: 'Clinical features',
      question: 'Does the software replace clinical judgement?',
      answer:
        'No. RehabSync prepares drafts and surfaces considerations for clinician review. Assessment, diagnosis, treatment and progression decisions remain with the qualified practitioner, and clinical output cannot reach a patient without explicit clinician approval.',
    },
    {
      minProfile: 'on',
      category: 'Clinical features',
      question: 'What can the software draft?',
      answer:
        'Session notes, clinical summaries, discharge reports, rehabilitation programme drafts, exercise descriptions, triage summaries for the clinical queue and follow-up communication drafts.',
    },
    {
      minProfile: 'on',
      category: 'Clinical features',
      question: 'Is generated content editable?',
      answer:
        'Yes. Every output is editable and must be reviewed before it becomes part of the patient record or is shared with a patient.',
    },
    {
      minProfile: 'on',
      category: 'Clinical features',
      question: 'Do patients receive AI output directly?',
      answer:
        'Not without clinician approval. Drafts stay internal until a clinician approves them. Where patients interact with an assistant, it operates within safety controls and does not issue diagnoses or treatment decisions.',
    },
    {
      minProfile: 'on',
      category: 'Clinical features',
      question: 'How accurate is the clinical decision support?',
      answer:
        'We do not publish accuracy figures. The features are designed as decision support for qualified professionals, with clinician review required at every point where output could affect care. If you need evidence documentation for a governance review, ask us during procurement.',
    },
    {
      minProfile: 'on',
      category: 'Regulatory',
      question: 'Is RehabSync a medical device?',
      answer:
        'Clinical decision-support features may fall within medical-device software regulation depending on intended purpose and use. We discuss the applicable position, documentation and any restrictions with each organisation before those features are enabled. This website does not represent an approval, certification or registration.',
    },
    {
      minProfile: 'off',
      category: 'Security and data',
      question: 'How is our data secured?',
      answer:
        'Data is encrypted in transit and at rest, with role-based access controls, tenant isolation and audit trails.',
    },
    {
      minProfile: 'off',
      category: 'Security and data',
      question: 'How does RehabSync handle UK GDPR?',
      answer:
        'RehabSync is built around UK GDPR data-handling requirements, including lawful-basis records, retention schedules aligned to the NHS Records Management Code of Practice, subject-access export and erasure workflows. Your organisation remains the data controller for its patient records.',
    },
    {
      minProfile: 'off',
      category: 'Security and data',
      question: 'Can we export our data?',
      answer: 'Yes. Clinics can export their dataset in standard formats, so there is no lock-in.',
    },
  ],

  regulatoryNotice:
    'RehabSync clinical features are designed to support qualified physiotherapy professionals and do not replace professional judgement. Clinical output requires clinician review. This website does not represent a regulatory approval, certification or registration.',
  footerNotice:
    'RehabSync clinical features provide decision support for qualified clinicians. They do not diagnose independently, do not replace professional judgement, and do not guarantee any clinical outcome.',

  seo: {
    title: 'RehabSync — AI-Assisted Physiotherapy & Rehab Platform',
    titleTemplate: '%s | RehabSync',
    description:
      'A clinic platform for physiotherapy and rehabilitation teams. Reduce admin, improve patient follow-through, and give clinicians reviewed clinical drafts for documentation, rehabilitation plans, triage and movement review.',
    openGraph: {
      title: 'RehabSync — AI-Assisted Physiotherapy Platform',
      description:
        'Reduce admin and support clinical decisions with drafts your physiotherapists review and approve.',
      imageAlt: 'RehabSync AI-assisted physiotherapy platform',
    },
    routes: {
      '': {
        title: 'RehabSync — AI-Assisted Physiotherapy Platform',
        description:
          'Reduce admin, keep patients moving between sessions, and give clinicians reviewed clinical drafts. The clinician always makes the final call.',
      },
      features: {
        title: 'Features',
        description:
          'Clinical documentation drafting, rehabilitation plan drafting, triage review, movement and biomechanics review, risk monitoring, scheduling, billing and analytics.',
      },
      solutions: {
        title: 'Solutions',
        description:
          'Workflows for solo physiotherapists, clinics, sports rehab teams, growing teams and multi-site practices.',
      },
      pricing: {
        title: 'Pricing',
        description:
          'Transparent pricing per consultant per month, with clinic-management and clinical modules clearly distinguished.',
      },
      faq: {
        title: 'FAQ',
        description:
          'Answers about clinical decision support, clinician review, regulatory position, security and UK GDPR handling, and pricing.',
      },
      about: {
        title: 'About',
        description:
          'How RehabSync balances product speed with clinical trust and clinician control.',
      },
      security: {
        title: 'Security',
        description:
          'Encryption, access control, tenant isolation, audit trails and UK GDPR handling in RehabSync.',
      },
      demo: {
        title: 'Book a demo',
        description:
          'See the clinical workflow end to end, with your own team size, services and governance needs in mind.',
      },
      blog: {
        title: 'Resources',
        description:
          'Practical guides on adherence, clinical documentation, clinic operations and analytics.',
      },
    },
  },

  structuredData: {
    applicationCategory: 'HealthApplication',
    featureList: [
      { minProfile: 'off', text: 'Appointment scheduling' },
      { minProfile: 'off', text: 'Patient records management' },
      { minProfile: 'on', claimId: 'clinical_summarisation', text: 'Clinical documentation drafting' },
      { minProfile: 'on', claimId: 'ai_plan_generation', text: 'Rehabilitation plan drafting' },
      { minProfile: 'on', claimId: 'ai_triage', text: 'Triage and safety review' },
      { minProfile: 'on', claimId: 'biomechanics', text: 'Movement and biomechanics review' },
      { minProfile: 'off', text: 'Patient adherence tracking' },
      { minProfile: 'off', text: 'Outcome analytics' },
      { minProfile: 'off', text: 'Secure clinic messaging' },
    ],
    // aggregateRating deliberately omitted: the previous 4.9 / 128 figure had no attributable review
    // dataset behind it. It may only return with an approved evidence source.
  },

  routes: [
    {
      path: '',
      heading: 'The future of physiotherapy runs in sync',
      intro:
        'Reduce admin, keep patients moving, and give clinicians reviewed drafts to work from.',
      indexable: true,
    },
    {
      path: 'features',
      heading: 'Clinical workflows, with the clinician in the loop',
      intro:
        'Documentation, plan drafting, triage review, movement review, monitoring, scheduling and analytics.',
      indexable: true,
    },
    {
      path: 'solutions',
      heading: 'RehabSync adapts to your practice',
      intro: 'One clinical care loop, tailored to five operating models.',
      indexable: true,
    },
    {
      path: 'pricing',
      heading: 'Simple pricing for modern clinics',
      intro: 'Per consultant, per month, with clinic-management and clinical modules distinguished.',
      indexable: true,
    },
    {
      path: 'faq',
      heading: 'Questions before your first demo',
      intro:
        'How clinical decision support works, where clinician review sits, and how your data is handled.',
      indexable: true,
    },
    {
      path: 'about',
      heading: 'Built with clinicians, for clinicians',
      intro: 'Product speed balanced against clinical trust and clinician control.',
      indexable: true,
    },
    {
      path: 'security',
      heading: 'Security and data protection',
      intro: 'Encryption, access control, tenant isolation, audit trails and UK GDPR handling.',
      indexable: true,
    },
    {
      path: 'demo',
      heading: 'See the full RehabSync workflow',
      intro: 'A guided walkthrough of the clinical loop, tailored to your team.',
      indexable: true,
    },
    {
      path: 'blog',
      heading: 'Resources',
      intro: 'Practical guides on adherence, documentation, operations and analytics.',
      indexable: true,
    },
    { path: 'accessibility', heading: 'Accessibility', intro: 'Our accessibility commitments.', indexable: true },
    { path: 'privacy', heading: 'Privacy notice', intro: 'How we handle personal data.', indexable: true },
    { path: 'terms', heading: 'Terms of service', intro: 'The terms that govern use of RehabSync.', indexable: true },
    { path: 'cookies', heading: 'Cookie notice', intro: 'The cookies this website uses.', indexable: true },
    { path: 'eula', heading: 'End user licence agreement', intro: 'The RehabSync EULA.', indexable: true },
    // `testimonials` remains excluded in every profile until quotes carry an approved evidence source.
  ],
};
