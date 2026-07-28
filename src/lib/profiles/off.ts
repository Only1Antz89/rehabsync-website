import type { WebsiteOfferingProfile } from './types';

/**
 * OFF — Practice management.
 *
 * RehabSync presented as practice-management and patient-engagement software. Every clinical
 * interpretation claim is removed: no diagnosis, no triage classification, no AI treatment or exercise
 * recommendation, no recovery prediction, no injury-risk monitoring, no training-load banding, no
 * biomechanical interpretation or movement scoring, no medical-image AI, no patient clinical AI chat,
 * no patient-specific knowledgebase recommendation, no return-to-play readiness or clearance.
 *
 * The manual rehabilitation programme builder, generic resource library and raw logging ARE promoted —
 * they are clinician-driven workflows with no software interpretation, which is exactly what this
 * profile permits.
 */
export const OFF_PROFILE: WebsiteOfferingProfile = {
  profile: 'off',
  displayName: 'Off — Practice management',
  positioning:
    'RehabSync is practice-management and patient-engagement software for physiotherapy clinics.',
  contentRevision: 'off-2026-07-01',

  hero: {
    label: 'Physiotherapy practice management',
    headline: 'Run the clinic day in sync',
    headlineEmphasis: 'in sync',
    subheadline:
      'RehabSync brings scheduling, records, billing, messaging and team administration into one secure workspace, so your physiotherapists spend less time on admin and more time with patients.',
    points: [
      'Scheduling, reminders and waiting lists in one place',
      'Patient records and documents, securely stored',
      'Billing, invoicing and insurance administration',
    ],
  },
  primaryCTA: { label: 'Book a demo', href: '/demo', target: 'site' },
  secondaryCTA: { label: 'View pricing', href: '/pricing', target: 'site' },

  audiences: [
    {
      minProfile: 'off',
      title: 'Solo physiotherapists',
      description:
        'Replace evening admin with online booking, structured records and straightforward invoicing.',
      benefits: ['Online booking', 'Patient portal', 'Simple payments', 'Automated reminders'],
    },
    {
      minProfile: 'off',
      title: 'Small clinics',
      description:
        'Give every practitioner shared records, coordinated diaries and consistent administrative workflows.',
      benefits: ['Shared records', 'Team scheduling', 'Handover notes', 'Utilisation reporting'],
    },
    {
      minProfile: 'off',
      title: 'Multi-location practices',
      description:
        'Standardise administration across sites while keeping visibility of capacity and revenue.',
      benefits: [
        'Location dashboards',
        'Standard templates',
        'Cross-site records',
        'Central reporting',
      ],
    },
    {
      minProfile: 'off',
      title: 'Sports and performance teams',
      description:
        'Keep athlete records, session history, manually entered test results and stakeholder communication organised in one place.',
      benefits: [
        'Athlete records',
        'Session history',
        'Manual test logging',
        'Stakeholder messaging',
      ],
    },
    {
      minProfile: 'off',
      title: 'Growing teams',
      description: 'Onboard clinicians quickly and scale without multiplying administrative overhead.',
      benefits: ['Role-based permissions', 'Templates', 'Rota management', 'Guided setup'],
    },
  ],

  solutions: [
    {
      minProfile: 'off',
      claimId: 'scheduling',
      title: 'Scheduling and coordination',
      description:
        'Appointments, rescheduling, confirmations, reminders, waiting lists, rotas and team availability in one diary.',
      capabilities: [
        'Appointment management',
        'Calendar sync',
        'Availability rules',
        'Waiting lists',
        'Automated reminders',
        'Staff rotas and time off',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'records',
      title: 'Patient records and documents',
      description:
        'A single record per patient covering history, clinician-authored notes, documents and communication.',
      capabilities: [
        'Central patient records',
        'Clinician-authored notes',
        'Secure document storage',
        'Treatment timeline',
        'Record import and export',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'manual_plan_builder',
      title: 'Manual rehabilitation programme builder',
      description:
        'The physiotherapist selects the exercises, sets dosage, frequency, progression and review dates, and writes the patient instructions. RehabSync stores and delivers the plan; it does not choose or adapt it.',
      capabilities: [
        'Generic exercise library',
        'Clinician-selected exercises',
        'Clinician-set dosage and frequency',
        'Clinician-set review dates',
        'Patient plan delivery',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'raw_logging',
      title: 'Patient engagement and logging',
      description:
        'Patients log completed exercises, pain scores, activity and diary entries. The history is shown exactly as entered, with no automated interpretation.',
      capabilities: [
        'Exercise completion logging',
        'Pain and activity diary',
        'Chronological history',
        'Appointment self-management',
        'Patient notifications',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'billing',
      title: 'Billing and insurance administration',
      description:
        'Tenant-branded invoicing, payments, credit control, statements, insurer cases and claim administration.',
      capabilities: [
        'Invoicing and statements',
        'Payments and credit control',
        'Subscription billing',
        'Insurer cases and claims',
        'Revenue reporting',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'team',
      title: 'Team, security and governance',
      description:
        'Role-based permissions, secure staff and patient messaging, audit logs and data-retention controls.',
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
      minProfile: 'off',
      claimId: 'scheduling',
      title: 'Scheduling',
      description:
        'Coordinate diaries, appointment changes, confirmations and team availability from one workspace.',
      items: ['Appointment management', 'Calendar sync', 'Availability rules', 'Waiting lists'],
    },
    {
      minProfile: 'off',
      claimId: 'records',
      title: 'Records and documents',
      description:
        'One source of truth for history, clinician-authored notes, documents and correspondence.',
      items: ['Central records', 'Treatment timeline', 'Secure files', 'Import and export'],
    },
    {
      minProfile: 'off',
      claimId: 'manual_plan_builder',
      title: 'Manual programme builder',
      description:
        'Build rehabilitation programmes from a generic exercise library. Every clinical choice is the clinician’s.',
      items: [
        'Generic exercise library',
        'Clinician-set dosage',
        'Clinician-set progression',
        'Plan delivery to patients',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'messaging',
      title: 'Care communication',
      description:
        'Keep messages and follow-ups attached to the patient record so context is never lost.',
      items: ['Secure messaging', 'Follow-up workflows', 'Patient notifications', 'Team handovers'],
    },
    {
      minProfile: 'off',
      claimId: 'billing',
      title: 'Billing and invoicing',
      description:
        'Clinic-branded invoices, payments, credit control, insurance administration and statements.',
      items: ['Invoicing', 'Payments', 'Insurance administration', 'Statements'],
    },
    {
      minProfile: 'off',
      claimId: 'analytics',
      title: 'Business analytics',
      description:
        'Track utilisation, capacity, cancellations, revenue and administrative throughput.',
      items: ['Clinic dashboard', 'Consultant utilisation', 'Revenue insight', 'Capacity reporting'],
    },
    {
      minProfile: 'off',
      claimId: 'white_label',
      title: 'Branding and integrations',
      description:
        'White-label the clinic portal, serve it on your own domain and connect the tools you already use.',
      items: ['White-label branding', 'Custom domain', 'Integrations', 'API access'],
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
    {
      minProfile: 'off',
      label: 'Manual rehabilitation programme builder',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Generic exercise library',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Patient logging and diary (shown as entered)',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Secure messaging',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Invoicing and payments',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Insurance billing administration',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Business analytics',
      availability: { starter: 'Basic', clinic: true, growth: true, enterprise: true },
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
      label: 'API access',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'SSO and audit support',
      availability: { starter: false, clinic: false, growth: false, enterprise: true },
    },
  ],

  pricingPresentation: {
    heading: 'Simple pricing for physiotherapy practices',
    subheading:
      'Transparent pricing per consultant per month. Start with a 14-day free trial on any plan, no credit card required.',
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
        { minProfile: 'off', text: 'Appointment scheduling and reminders' },
        { minProfile: 'off', text: 'Patient records and documents' },
        { minProfile: 'off', text: 'Manual rehabilitation programme builder' },
        { minProfile: 'off', text: 'Patient messaging' },
        { minProfile: 'off', text: 'Exercise completion logging' },
      ],
      clinic: [
        { minProfile: 'off', text: 'Up to 200 active patients per consultant' },
        { minProfile: 'off', text: 'Shared records and handovers' },
        { minProfile: 'off', text: 'Invoicing, payments and statements' },
        { minProfile: 'off', text: 'Insurance billing administration' },
        { minProfile: 'off', text: 'Clinic analytics dashboard' },
        { minProfile: 'off', text: 'Staff rotas and time off' },
      ],
      growth: [
        { minProfile: 'off', text: 'Up to 500 active patients per consultant' },
        { minProfile: 'off', text: 'Multi-location reporting' },
        { minProfile: 'off', text: 'White-label branding and custom domain' },
        { minProfile: 'off', text: 'API access' },
        { minProfile: 'off', text: 'Workload and capacity reporting' },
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
        answer: 'Yes. You can upgrade or downgrade at any time as your practice changes.',
      },
      {
        minProfile: 'off',
        category: 'Pricing',
        question: 'Do you offer annual billing?',
        answer: 'Yes. Annual billing is available with a 20% discount against the monthly price.',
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

  // Deliberately restricted to imagery with no clinical interpretation on screen.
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
   * whatever its caption says. Caption for reference: "Illustration of the practice-management workspace. Not a product screenshot."
   */
  screenshots: [],

  // No testimonials are published in this profile: none currently carry an attributable, approved
  // evidence source, and an unevidenced quote is not publishable in any profile.
  testimonials: [],

  // Only factual, non-clinical metrics. No time-saving, adherence or outcome claims.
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
      minProfile: 'off',
      value: 'UK-based',
      label: 'data handling and support',
      evidenceSource: 'RehabSync hosting and support policy',
    },
  ],

  /**
   * Design goals — what the product is built to achieve, NOT measured results.
   *
   * Rendered in their own clearly-labelled section, never in the metric rail, and excluded from
   * structured data. Only operational and administrative goals appear in this profile: the software
   * performs no clinical function here, so a clinical-outcome goal would be a promise it cannot keep.
   */
  impactGoals: [
    {
      minProfile: 'off',
      metric: 'Evening admin',
      target: 'Under 15 minutes after the last patient',
      description:
        'Notes, invoices and follow-ups finished inside the working day rather than after it.',
      basis: 'Design target set from clinician interviews during discovery. Not yet independently measured.',
      horizon: 'per clinician, per day',
    },
    {
      minProfile: 'off',
      metric: 'Missed appointments',
      target: 'A measurable fall in no-shows',
      description:
        'Automated reminders, easy rescheduling and waiting-list backfill aimed at protecting clinic capacity.',
      basis: 'Design goal. Actual effect depends on your patient mix and reminder settings.',
      horizon: 'per clinic',
    },
    {
      minProfile: 'off',
      metric: 'One system, not five',
      target: 'Diary, records, billing and messaging in a single place',
      description:
        'Reduce the tool-switching and re-keying that fills a clinic administrator’s day.',
      basis: 'Product scope commitment — these modules ship as one platform.',
    },
  ],

  faqs: [
    {
      minProfile: 'off',
      category: 'General',
      question: 'What is RehabSync?',
      answer:
        'RehabSync is practice-management and patient-engagement software for physiotherapy and rehabilitation practices. It covers scheduling, records, billing, messaging, team administration and patient engagement.',
    },
    {
      minProfile: 'off',
      category: 'General',
      question: 'Who is RehabSync designed for?',
      answer:
        'Solo physiotherapists, private practices, sports and performance teams, growing clinics and multi-location organisations.',
    },
    {
      minProfile: 'off',
      category: 'General',
      question: 'How quickly can we get started?',
      answer:
        'Most practices configure the core workflow in under an hour and invite their team straight away.',
    },
    {
      minProfile: 'off',
      category: 'Clinical scope',
      question: 'Does RehabSync make clinical decisions?',
      answer:
        'No. RehabSync provides clinic-management and communication tools. Assessment, diagnosis, treatment selection and progression are decided and recorded by the treating physiotherapist.',
    },
    {
      minProfile: 'off',
      category: 'Clinical scope',
      question: 'Does RehabSync interpret patient data?',
      answer:
        'No. Pain scores, activity, adherence and diary entries are stored and displayed as the patient or clinician entered them. RehabSync does not classify, score or draw conclusions from them.',
    },
    {
      minProfile: 'off',
      category: 'Clinical scope',
      question: 'Can RehabSync build a rehabilitation programme for a patient?',
      answer:
        'The physiotherapist builds the programme. They choose the exercises from a generic library and set dosage, frequency, progression and review dates. RehabSync stores the plan and delivers it to the patient.',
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
        'RehabSync is built around UK GDPR data-handling requirements, including lawful-basis records, retention schedules aligned to the NHS Records Management Code of Practice, subject-access export and erasure workflows.',
    },
    {
      minProfile: 'off',
      category: 'Security and data',
      question: 'Can we export our data?',
      answer:
        'Yes. Practices can export their dataset in standard formats, so there is no lock-in.',
    },
  ],

  regulatoryNotice:
    'RehabSync provides clinic-management and communication tools. Clinical decisions are made by the treating physiotherapist. This website does not represent a regulatory approval, certification or registration.',
  footerNotice:
    'RehabSync is practice-management software for physiotherapy and rehabilitation practices. It does not diagnose, predict recovery, assess injury risk or recommend treatment.',

  seo: {
    title: 'RehabSync — Physiotherapy Practice Management Software',
    titleTemplate: '%s | RehabSync',
    description:
      'Practice-management software for physiotherapy and rehabilitation clinics. Scheduling, patient records, billing, secure messaging, manual rehabilitation programmes and clinic analytics in one secure workspace.',
    openGraph: {
      title: 'RehabSync — Physiotherapy Practice Management Software',
      description:
        'Scheduling, records, billing, messaging and clinic analytics for physiotherapy practices.',
      imageAlt: 'RehabSync physiotherapy practice-management software',
    },
    routes: {
      '': {
        title: 'RehabSync — Physiotherapy Practice Management Software',
        description:
          'Bring scheduling, records, billing, messaging and team administration into one secure workspace for your physiotherapy practice.',
      },
      features: {
        title: 'Features',
        description:
          'Scheduling, patient records, manual rehabilitation programmes, billing, messaging, analytics and governance for physiotherapy practices.',
      },
      solutions: {
        title: 'Solutions',
        description:
          'Practice-management workflows for solo physiotherapists, small clinics, multi-location practices, sports teams and growing teams.',
      },
      pricing: {
        title: 'Pricing',
        description:
          'Transparent pricing per consultant per month, with a 14-day free trial on any plan.',
      },
      faq: {
        title: 'FAQ',
        description:
          'Answers about RehabSync practice management, clinical scope, security and UK GDPR handling, and pricing.',
      },
      about: {
        title: 'About',
        description:
          'How RehabSync builds dependable practice-management software for physiotherapy teams.',
      },
      security: {
        title: 'Security',
        description:
          'Encryption, access control, tenant isolation, audit trails and UK GDPR handling in RehabSync.',
      },
      demo: {
        title: 'Book a demo',
        description:
          'See RehabSync practice management with your own workflow, team size and services in mind.',
      },
    },
  },

  structuredData: {
    // Deliberately NOT 'HealthApplication' in this profile: the software performs no clinical
    // function here, and the category is a machine-readable claim like any other.
    applicationCategory: 'BusinessApplication',
    featureList: [
      { minProfile: 'off', text: 'Appointment scheduling' },
      { minProfile: 'off', text: 'Patient records management' },
      { minProfile: 'off', text: 'Manual rehabilitation programme builder' },
      { minProfile: 'off', text: 'Secure clinic messaging' },
      { minProfile: 'off', text: 'Invoicing and payments' },
      { minProfile: 'off', text: 'Clinic analytics' },
    ],
    // No aggregateRating: no attributable review dataset exists to support one.
  },

  routes: [
    {
      path: '',
      heading: 'Run the clinic day in sync',
      intro:
        'Scheduling, records, billing, messaging and team administration in one secure workspace.',
      indexable: true,
    },
    {
      path: 'features',
      heading: 'Everything the practice needs to run smoothly',
      intro:
        'Administrative and patient-engagement tools built for real physiotherapy workflows.',
      indexable: true,
    },
    {
      path: 'solutions',
      heading: 'RehabSync adapts to your practice',
      intro:
        'The same dependable administrative core, tailored to how your team actually works.',
      indexable: true,
    },
    {
      path: 'pricing',
      heading: 'Simple pricing for physiotherapy practices',
      intro: 'Per consultant, per month. 14-day free trial on any plan.',
      indexable: true,
    },
    {
      path: 'faq',
      heading: 'Questions before your first demo',
      intro: 'What RehabSync does, what it deliberately does not do, and how your data is handled.',
      indexable: true,
    },
    {
      path: 'about',
      heading: 'Built for physiotherapy teams',
      intro: 'Practical software, built with clinicians, that keeps the clinic day moving.',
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
      heading: 'See RehabSync with your workflow in mind',
      intro: 'A guided walkthrough around your team size, services and current admin load.',
      indexable: true,
    },
    { path: 'accessibility', heading: 'Accessibility', intro: 'Our accessibility commitments.', indexable: true },
    { path: 'privacy', heading: 'Privacy notice', intro: 'How we handle personal data.', indexable: true },
    { path: 'terms', heading: 'Terms of service', intro: 'The terms that govern use of RehabSync.', indexable: true },
    { path: 'cookies', heading: 'Cookie notice', intro: 'The cookies this website uses.', indexable: true },
    { path: 'eula', heading: 'End user licence agreement', intro: 'The RehabSync EULA.', indexable: true },
    // Excluded from this profile: `testimonials` (no evidenced quotes) and `blog` (its current
    // articles describe clinical AI capabilities that this profile does not offer).
  ],
};
