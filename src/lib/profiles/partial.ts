import type { WebsiteOfferingProfile } from './types';

/**
 * PARTIAL — Scaled-back professional tools.
 *
 * Everything in the off profile, plus the restricted, clinician-controlled tools that partial mode
 * actually exposes: plain pre-appointment questionnaires with no interpretation, raw charts with no
 * risk or deterioration labelling, general cited reference search with no patient context,
 * transcription and formatting that adds no clinical meaning, secure media capture with manual
 * annotation only, raw sports and movement measurements with clinician-written conclusions, and a
 * plain numeric BMI value.
 *
 * Nothing here claims the software diagnoses, predicts, recommends treatment, determines urgency,
 * assesses injury risk, clears return to sport or personalises care. Nothing here suggests partial
 * mode is outside medical-device regulation.
 */
export const PARTIAL_PROFILE: WebsiteOfferingProfile = {
  profile: 'partial',
  displayName: 'Partial — Scaled-back professional tools',
  positioning:
    'RehabSync supports physiotherapy teams with structured workflows, clinician-controlled tools and restricted AI productivity features.',
  contentRevision: 'partial-2026-07-01',

  hero: {
    label: 'Clinician-controlled physiotherapy software',
    headline: 'Structured workflows, clinician in control',
    headlineEmphasis: 'clinician in control',
    subheadline:
      'RehabSync handles the practice administration and gives your team structured, clinician-controlled tools — including transcription that adds no clinical meaning and cited reference search with no patient data attached. Every clinical judgement stays with the physiotherapist.',
    points: [
      'Practice administration, scheduling and billing in one place',
      'Transcription and formatting of what the clinician actually said',
      'Raw progress charts, shown exactly as recorded',
    ],
  },
  primaryCTA: { label: 'Book a demo', href: '/demo', target: 'site' },
  secondaryCTA: { label: 'View pricing', href: '/pricing', target: 'site' },

  audiences: [
    {
      minProfile: 'off',
      title: 'Solo physiotherapists',
      description:
        'Cut evening admin with online booking, structured records, dictation-to-text notes and straightforward invoicing.',
      benefits: ['Online booking', 'Dictation to text', 'Simple payments', 'Automated reminders'],
    },
    {
      minProfile: 'off',
      title: 'Small clinics',
      description:
        'Shared records, coordinated diaries and consistent documentation templates across the team.',
      benefits: ['Shared records', 'Team scheduling', 'Handover notes', 'Utilisation reporting'],
    },
    {
      minProfile: 'off',
      title: 'Multi-location practices',
      description:
        'Standardise administration and documentation across sites with central visibility.',
      benefits: [
        'Location dashboards',
        'Standard templates',
        'Cross-site records',
        'Central reporting',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'raw_measurements',
      title: 'Sports and performance teams',
      description:
        'Record athletic test results and limb measurements, compare them factually over time, and let the clinician write the conclusion.',
      benefits: [
        'Manual test logging',
        'Factual comparisons over time',
        'Clinician-written conclusions',
        'Stakeholder messaging',
      ],
    },
    {
      minProfile: 'off',
      title: 'Growing teams',
      description: 'Onboard clinicians quickly with templates, permissions and guided setup.',
      benefits: ['Role-based permissions', 'Templates', 'Rota management', 'Guided setup'],
    },
  ],

  solutions: [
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
        'Staff rotas and time off',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'plain_questionnaire',
      title: 'Pre-appointment questionnaires',
      description:
        'Send a plain intake questionnaire before the appointment so the clinician arrives with the patient’s own words on file. Answers are stored and shown as written — RehabSync does not interpret them, score them, assign an urgency or suggest where the patient should go. Every patient sees the same standard emergency-services notice.',
      capabilities: [
        'Plain intake questionnaire',
        'Answers stored as written',
        'Standard emergency notice for everyone',
        'No scoring, urgency or signposting',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'transcription',
      title: 'Dictation, transcription and formatting',
      description:
        'Dictate the session and get back a clean, punctuated, speaker-separated transcript of what was actually said. RehabSync corrects spelling and formatting; it does not add facts, conclusions, diagnoses, red flags or coding. Nothing reaches the record until the clinician reviews and approves it.',
      capabilities: [
        'Session dictation',
        'Punctuation and spelling',
        'Speaker separation',
        'Formatting into your template',
        'Clinician approval before saving',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'manual_plan_builder',
      title: 'Manual rehabilitation programme builder',
      description:
        'The physiotherapist selects exercises from a generic library and sets dosage, frequency, progression, instructions and review dates. RehabSync does not rank exercises for a patient or adapt a plan automatically.',
      capabilities: [
        'Generic exercise library',
        'Clinician-selected exercises',
        'Clinician-set dosage and progression',
        'Clinician-set review dates',
        'Plan delivery to patients',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'general_reference_search',
      title: 'Cited reference search',
      description:
        'Search reputable physiotherapy and clinical-guideline sources and get an answer with its citations. Questions carry no patient identifiers and no patient context, and answers are general reference material — not a recommendation for a specific patient.',
      capabilities: [
        'Cited answers',
        'Reputable source list',
        'No patient data in the query',
        'General reference only',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'media_capture_manual',
      title: 'Secure movement media and manual annotation',
      description:
        'Record and store movement video securely, play it back, compare clips side by side and add your own annotations and measurements. RehabSync does not interpret the movement, detect compensations, score quality or suggest corrections.',
      capabilities: [
        'Secure video capture and storage',
        'Playback and side-by-side review',
        'Manual clinician annotation',
        'Clinician-entered measurements',
        'No automated interpretation',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'raw_measurements',
      title: 'Athletic testing and measurement records',
      description:
        'Log test results, limb measurements and training sessions, and see them compared factually over time. Readiness, clearance, risk banding and return-to-play conclusions are written by the clinician, not produced by the software.',
      capabilities: [
        'Manual test entry',
        'Limb measurement records',
        'Session and duration logging',
        'Factual comparisons and totals',
        'Clinician-written conclusions',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'raw_logging',
      title: 'Patient logging and raw progress charts',
      description:
        'Patients log completed exercises, pain scores, sleep and activity. The charts show exactly what was recorded, in date order, with no risk, caution, deterioration or prognosis labelling.',
      capabilities: [
        'Exercise completion logging',
        'Pain and activity diary',
        'Raw chronological charts',
        'No interpretation or alerts',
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
      minProfile: 'partial',
      claimId: 'transcription',
      title: 'Documentation assistant (transcription only)',
      description:
        'Dictate and receive a clean transcript of exactly what was said, formatted into your template. No added facts, conclusions or coding, and clinician approval before anything is saved.',
      items: [
        'Session dictation',
        'Punctuation and spelling',
        'Speaker separation',
        'Clinician approval required',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'plain_questionnaire',
      title: 'Pre-appointment questionnaires',
      description:
        'Structured intake before the appointment, stored as written, with the same standard emergency notice for every patient.',
      items: [
        'Plain questionnaire',
        'Answers as written',
        'Standard emergency notice',
        'No scoring or urgency',
      ],
    },
    {
      minProfile: 'partial',
      claimId: 'general_reference_search',
      title: 'Cited reference search',
      description:
        'General clinical reference search with citations, carrying no patient identifiers or context.',
      items: ['Cited answers', 'Reputable sources', 'No patient data', 'General reference only'],
    },
    {
      minProfile: 'partial',
      claimId: 'media_capture_manual',
      title: 'Movement media and annotation',
      description:
        'Secure capture, playback, side-by-side comparison and manual clinician annotation. No automated interpretation.',
      items: [
        'Secure capture',
        'Side-by-side playback',
        'Manual annotation',
        'Clinician measurements',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'manual_plan_builder',
      title: 'Manual programme builder',
      description:
        'Build programmes from a generic exercise library. Every clinical choice is the clinician’s.',
      items: [
        'Generic exercise library',
        'Clinician-set dosage',
        'Clinician-set progression',
        'Plan delivery',
      ],
    },
    {
      minProfile: 'off',
      claimId: 'raw_logging',
      title: 'Adherence and raw progress charts',
      description:
        'Completion, pain, sleep and activity history in date order, exactly as recorded, with no labelling.',
      items: ['Completion tracking', 'Raw charts', 'Patient diary', 'No risk labelling'],
    },
    {
      minProfile: 'off',
      claimId: 'scheduling',
      title: 'Scheduling and coordination',
      description:
        'Diaries, appointment changes, confirmations, reminders and team availability in one workspace.',
      items: ['Appointment management', 'Calendar sync', 'Availability rules', 'Waiting lists'],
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
      title: 'Clinic analytics',
      description: 'Utilisation, capacity, cancellations, revenue and documentation throughput.',
      items: ['Clinic dashboard', 'Consultant utilisation', 'Revenue insight', 'Capacity reporting'],
    },
    {
      minProfile: 'off',
      claimId: 'team',
      title: 'Governance and security',
      description:
        'Role-based access, audit trails, retention policies and subject-access workflows.',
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
      minProfile: 'partial',
      claimId: 'transcription',
      label: 'Dictation and transcription (no clinical inference)',
      availability: { starter: true, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'partial',
      claimId: 'plain_questionnaire',
      label: 'Pre-appointment questionnaire (no interpretation)',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'partial',
      claimId: 'general_reference_search',
      label: 'Cited reference search (no patient context)',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'partial',
      claimId: 'media_capture_manual',
      label: 'Movement media capture and manual annotation',
      availability: { starter: false, clinic: true, growth: true, enterprise: true },
    },
    {
      minProfile: 'partial',
      claimId: 'raw_measurements',
      label: 'Athletic testing records and factual comparisons',
      availability: { starter: false, clinic: false, growth: true, enterprise: true },
    },
    {
      minProfile: 'off',
      label: 'Raw progress charts (no risk labelling)',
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
    heading: 'Simple pricing for physiotherapy teams',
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
        { minProfile: 'partial', claimId: 'transcription', text: 'Dictation and transcription (no clinical inference)' },
        { minProfile: 'off', text: 'Manual rehabilitation programme builder' },
        { minProfile: 'off', text: 'Appointment scheduling and reminders' },
        { minProfile: 'off', text: 'Patient messaging' },
        { minProfile: 'off', text: 'Raw adherence and progress charts' },
      ],
      clinic: [
        { minProfile: 'off', text: 'Up to 200 active patients per consultant' },
        { minProfile: 'partial', claimId: 'plain_questionnaire', text: 'Pre-appointment questionnaires (no interpretation)' },
        { minProfile: 'partial', claimId: 'general_reference_search', text: 'Cited reference search (no patient context)' },
        { minProfile: 'partial', claimId: 'media_capture_manual', text: 'Movement media capture and manual annotation' },
        { minProfile: 'off', text: 'Invoicing, payments and insurance administration' },
        { minProfile: 'off', text: 'Shared records and handovers' },
      ],
      growth: [
        { minProfile: 'off', text: 'Up to 500 active patients per consultant' },
        { minProfile: 'partial', claimId: 'raw_measurements', text: 'Athletic testing records and factual comparisons' },
        { minProfile: 'off', text: 'Multi-location reporting' },
        { minProfile: 'off', text: 'White-label branding and custom domain' },
        { minProfile: 'off', text: 'API access' },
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
    // "readiness" is deliberately avoided here even in its regulatory sense: it is a gated clinical
    // claim term, and the content audit is right to keep it out of this profile's copy entirely.
    roadmapNote:
      'Regulated clinical decision-support modules — including diagnostic support, predicted recovery timelines and injury-risk monitoring — are not available on any plan and are not included in these prices. They remain subject to the necessary regulatory and clinical-governance work, and will only be offered once that work is complete.',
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
        minProfile: 'partial',
        category: 'Pricing',
        question: 'Am I paying for clinical AI features?',
        answer:
          'No. These prices cover practice management and the clinician-controlled tools listed on each plan. Diagnostic support, predictive recovery, injury-risk monitoring and return-to-play decisions are not available and are not part of any plan.',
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
   * whatever its caption says. Caption for reference: "Illustration of the clinician-controlled workspace. Not a product screenshot."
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
      minProfile: 'partial',
      value: '100%',
      label: 'of clinical judgements made by your clinicians',
      evidenceSource:
        'Product configuration: patient-specific clinical decision support is disabled in this offering.',
    },
  ],

  /**
   * Design goals — targets, not measured results. Rendered in their own labelled section and excluded
   * from structured data.
   *
   * Documentation speed is included here because transcription is a real capability in this profile
   * and the goal is about clinician time, not a clinical outcome. Adherence, recovery and injury-risk
   * goals are deliberately ABSENT: this profile does not interpret patient data, so it cannot promise
   * to move those numbers.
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
      minProfile: 'partial',
      claimId: 'transcription',
      metric: 'Time spent writing notes',
      target: 'Dictate in the session, review in under two minutes',
      description:
        'Transcription and formatting handle the typing so the clinician reviews and approves rather than composes.',
      basis:
        'Design target for the dictation workflow. The clinician still reads and approves every note, so real time saved depends on how much editing they choose to do.',
      horizon: 'per session note',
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
  ],

  faqs: [
    {
      minProfile: 'off',
      category: 'General',
      question: 'What is RehabSync?',
      answer:
        'RehabSync is software for physiotherapy and rehabilitation teams. It covers practice administration — scheduling, records, billing, messaging and team management — plus a set of restricted, clinician-controlled tools such as dictation-to-text and cited reference search.',
    },
    {
      minProfile: 'off',
      category: 'General',
      question: 'Who is RehabSync designed for?',
      answer:
        'Solo physiotherapists, private practices, sports and performance teams, growing clinics and multi-location organisations.',
    },
    {
      minProfile: 'partial',
      category: 'Clinical scope',
      question: 'Does RehabSync diagnose, predict recovery or recommend treatment?',
      answer:
        'No. RehabSync does not diagnose, predict recovery, determine urgency, assess injury risk, clear a patient to return to sport or recommend treatment. Those judgements are made and recorded by the treating physiotherapist.',
    },
    {
      minProfile: 'partial',
      category: 'Clinical scope',
      question: 'What does the transcription feature actually do?',
      answer:
        'It converts dictated speech into text and tidies punctuation, spelling, speaker separation and formatting. It does not add facts or clinical meaning, and the clinician must review and approve the text before it is saved to the record.',
    },
    {
      minProfile: 'partial',
      category: 'Clinical scope',
      question: 'What happens to pre-appointment questionnaire answers?',
      answer:
        'They are stored and shown to the clinician as the patient wrote them. RehabSync does not interpret them, score risk, assign an urgency, recommend a care destination or set a priority. Every patient receives the same standard notice to contact emergency services if they have urgent symptoms.',
    },
    {
      minProfile: 'partial',
      category: 'Clinical scope',
      question: 'Does the reference search know about my patient?',
      answer:
        'No. Reference searches carry no patient identifiers and no patient context. Answers are general reference material with citations, not advice about a specific patient.',
    },
    {
      minProfile: 'partial',
      category: 'Clinical scope',
      question: 'Does RehabSync analyse movement video?',
      answer:
        'No. Video is captured, stored securely and played back for the clinician, who adds their own annotations and measurements. RehabSync does not interpret movement, detect compensations, score quality or suggest corrections.',
    },
    {
      minProfile: 'partial',
      category: 'Regulatory',
      question: 'Is RehabSync a medical device?',
      answer:
        'Some tools operate in a restricted, clinician-controlled form. Intended purpose and real-world use may still create medical-device obligations. This website does not represent MHRA approval, certification, registration or a legal classification decision, and nothing here should be read as one.',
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
      answer: 'Yes. Practices can export their dataset in standard formats, so there is no lock-in.',
    },
  ],

  regulatoryNotice:
    'Some tools operate in a restricted, clinician-controlled form. Intended purpose and real-world use may still create medical-device obligations. This website does not represent MHRA approval, certification, registration or a legal classification decision.',
  footerNotice:
    'RehabSync supports physiotherapy teams with practice administration and clinician-controlled tools. It does not diagnose, predict recovery, assess injury risk, determine urgency or recommend treatment.',

  seo: {
    title: 'RehabSync — Physiotherapy Practice Software with Clinician-Controlled Tools',
    titleTemplate: '%s | RehabSync',
    description:
      'Software for physiotherapy and rehabilitation teams. Scheduling, records, billing and messaging, plus clinician-controlled tools including dictation-to-text, cited reference search and secure movement media with manual annotation.',
    openGraph: {
      title: 'RehabSync — Physiotherapy Software, Clinician in Control',
      description:
        'Practice administration plus restricted, clinician-controlled tools. Every clinical judgement stays with the physiotherapist.',
      imageAlt: 'RehabSync physiotherapy practice software',
    },
    routes: {
      '': {
        title: 'RehabSync — Physiotherapy Software, Clinician in Control',
        description:
          'Practice administration plus structured, clinician-controlled tools for physiotherapy teams. RehabSync does not diagnose, predict or recommend treatment.',
      },
      features: {
        title: 'Features',
        description:
          'Dictation and transcription, pre-appointment questionnaires, cited reference search, movement media with manual annotation, scheduling, billing and analytics.',
      },
      solutions: {
        title: 'Solutions',
        description:
          'Workflows for solo physiotherapists, small clinics, multi-location practices, sports teams and growing teams.',
      },
      pricing: {
        title: 'Pricing',
        description:
          'Transparent pricing per consultant per month, with a 14-day free trial on any plan. Clinical decision-support modules are not included.',
      },
      faq: {
        title: 'FAQ',
        description:
          'What RehabSync does and deliberately does not do, how transcription and reference search work, and how your data is handled.',
      },
      about: {
        title: 'About',
        description:
          'How RehabSync builds physiotherapy software that keeps clinical judgement with the clinician.',
      },
      security: {
        title: 'Security',
        description:
          'Encryption, access control, tenant isolation, audit trails and UK GDPR handling in RehabSync.',
      },
      demo: {
        title: 'Book a demo',
        description:
          'See RehabSync with your own workflow, team size and documentation process in mind.',
      },
    },
  },

  structuredData: {
    applicationCategory: 'BusinessApplication',
    featureList: [
      { minProfile: 'off', text: 'Appointment scheduling' },
      { minProfile: 'off', text: 'Patient records management' },
      { minProfile: 'off', text: 'Manual rehabilitation programme builder' },
      { minProfile: 'partial', claimId: 'transcription', text: 'Clinical dictation and transcription' },
      { minProfile: 'partial', claimId: 'general_reference_search', text: 'Cited clinical reference search' },
      { minProfile: 'off', text: 'Secure clinic messaging' },
      { minProfile: 'off', text: 'Invoicing and payments' },
      { minProfile: 'off', text: 'Clinic analytics' },
    ],
  },

  routes: [
    {
      path: '',
      heading: 'Structured workflows, clinician in control',
      intro:
        'Practice administration plus restricted, clinician-controlled tools for physiotherapy teams.',
      indexable: true,
    },
    {
      path: 'features',
      heading: 'Tools that speed up the work without making the call',
      intro:
        'Transcription, questionnaires, cited reference search and secure media — all clinician-controlled.',
      indexable: true,
    },
    {
      path: 'solutions',
      heading: 'RehabSync adapts to your practice',
      intro: 'The same clinician-controlled core, tailored to how your team works.',
      indexable: true,
    },
    {
      path: 'pricing',
      heading: 'Simple pricing for physiotherapy teams',
      intro: 'Per consultant, per month. 14-day free trial on any plan.',
      indexable: true,
    },
    {
      path: 'faq',
      heading: 'Questions before your first demo',
      intro:
        'What RehabSync does, what it deliberately does not do, and how the restricted tools work.',
      indexable: true,
    },
    {
      path: 'about',
      heading: 'Built for physiotherapy teams',
      intro: 'Practical software, built with clinicians, that keeps the judgement where it belongs.',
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
      intro: 'A guided walkthrough around your team, services and documentation process.',
      indexable: true,
    },
    { path: 'accessibility', heading: 'Accessibility', intro: 'Our accessibility commitments.', indexable: true },
    { path: 'privacy', heading: 'Privacy notice', intro: 'How we handle personal data.', indexable: true },
    { path: 'terms', heading: 'Terms of service', intro: 'The terms that govern use of RehabSync.', indexable: true },
    { path: 'cookies', heading: 'Cookie notice', intro: 'The cookies this website uses.', indexable: true },
    { path: 'eula', heading: 'End user licence agreement', intro: 'The RehabSync EULA.', indexable: true },
  ],
};
