import React from 'react';

/** Bump this when the EULA text materially changes; acceptance is recorded against the version. */
export const EULA_VERSION = '2026-06-v1';
export const EULA_EFFECTIVE_DATE = '25 June 2026';

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h3 className="text-[15px] font-bold mb-1.5" style={{ color: '#0f172a' }}>
        {n}. {title}
      </h3>
      <div className="text-sm leading-relaxed space-y-2" style={{ color: '#334155' }}>{children}</div>
    </section>
  );
}

/**
 * RehabSync End User Licence Agreement (UK). This is a plain-language template covering the parties'
 * roles, third-party sub-processors, IP protection and liability. It is NOT a substitute for legal
 * advice — have it reviewed by a qualified solicitor before relying on it commercially.
 */
export function EulaDocument() {
  return (
    <div>
      <div className="mb-5">
        <h2 className="text-xl font-extrabold" style={{ color: '#0f172a' }}>RehabSync End User Licence Agreement</h2>
        <p className="text-xs mt-1" style={{ color: '#64748b' }}>
          Version {EULA_VERSION} · Effective {EULA_EFFECTIVE_DATE} · Governed by the laws of England &amp; Wales
        </p>
      </div>

      <div
        className="mb-5 rounded-lg p-3 text-xs leading-relaxed"
        style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', color: '#92400e' }}
      >
        This agreement is provided as a template and does not constitute legal advice. You should have it
        reviewed by a qualified solicitor before commercial reliance.
      </div>

      <Section n="1" title="Agreement and acceptance">
        <p>
          This End User Licence Agreement (&ldquo;Agreement&rdquo;) is between IntAillium Ltd, the operator of the
          RehabSync platform (&ldquo;RehabSync&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), and the clinic or organisation accepting it
          (&ldquo;you&rdquo;, &ldquo;the Clinic&rdquo;). By creating an account, accepting this Agreement during onboarding, or
          using the platform, you confirm you are authorised to bind the Clinic and agree to these terms.
        </p>
      </Section>

      <Section n="2" title="Definitions">
        <p>
          &ldquo;Platform&rdquo; means the RehabSync software, websites, APIs, mobile experiences and related services.
          &ldquo;Clinic Data&rdquo; means the data you and your staff and patients submit to or generate on the Platform.
          &ldquo;Sub-processor&rdquo; means a third party we engage to help provide the Platform. UK GDPR terms
          (&ldquo;controller&rdquo;, &ldquo;processor&rdquo;, &ldquo;personal data&rdquo;) have the meanings given in UK data protection law.
        </p>
      </Section>

      <Section n="3" title="Licence and permitted use">
        <p>
          We grant you a limited, non-exclusive, non-transferable, non-sublicensable, revocable licence to
          access and use the Platform for your clinic&apos;s internal business of providing rehabilitation and
          related care, for the duration of your subscription and subject to this Agreement.
        </p>
      </Section>

      <Section n="4" title="Restrictions">
        <p>You must not, and must not permit any third party to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>copy, modify, translate, or create derivative works of the Platform except as expressly permitted;</li>
          <li>reverse engineer, decompile, disassemble, or attempt to derive the source code, models, or underlying ideas of the Platform, except to the limited extent this restriction is prohibited by law;</li>
          <li>sell, resell, rent, lease, sublicense, distribute, or otherwise make the Platform available to any third party, in particular any competitor of RehabSync or IntAillium;</li>
          <li>use the Platform to build, train, or benchmark a competing product or service, or scrape or extract its data or content for such purposes;</li>
          <li>remove, obscure, or alter any proprietary notices; or circumvent usage limits, access controls, or security features.</li>
        </ul>
      </Section>

      <Section n="5" title="Your data and data-protection roles">
        <p>
          <strong>You are the data controller</strong> for Clinic Data and your patients&apos; personal data, and we
          act as your <strong>data processor</strong>, processing it on your documented instructions to provide the
          Platform. You are responsible and liable for your data, including: establishing a lawful basis and any
          patient consent; the accuracy, content, and lawfulness of the data you provide; meeting patients&apos; rights
          requests; and retaining and disposing of records in line with your statutory obligations (including the
          NHS Records Management Code of Practice). You remain responsible for the clinical care you deliver.
        </p>
        <p>
          We will implement appropriate technical and organisational measures, keep Clinic Data isolated to your
          tenancy, and only use it to provide and maintain the Platform. Where a separate Data Processing Agreement
          applies, it supplements this section.
        </p>
      </Section>

      <Section n="6" title="Third-party services and sub-processors">
        <p>
          To deliver the Platform we use trusted third-party providers as sub-processors, and{' '}
          <strong>by accepting this Agreement you authorise and consent to their use</strong>. These currently
          include, for example: Google Cloud Platform (hosting and AI/ML services), Supabase (authentication and
          database), Vercel (application delivery), Stripe (payments), and email delivery and large-language-model
          providers used to power assistant features. Each processes data only as needed to provide their part of
          the service. We remain responsible for our sub-processors&apos; performance of data-protection obligations
          and will give reasonable notice of material changes to the list.
        </p>
      </Section>

      <Section n="7" title="Acceptable use and clinical responsibility">
        <p>
          Platform outputs, including AI-assisted suggestions, are decision <em>support</em> only and are not a
          substitute for professional clinical judgement, diagnosis, or treatment, and (unless expressly cleared in
          writing) are not a medical device. You are responsible for reviewing outputs and for all clinical
          decisions. You must use the Platform lawfully and not upload unlawful, infringing, or harmful content.
        </p>
      </Section>

      <Section n="8" title="Intellectual property">
        <p>
          The Platform, and all intellectual property rights in it, are and remain owned by IntAillium Ltd and its
          licensors. Except for the limited licence in section 3, no rights are granted to you. You retain ownership
          of your Clinic Data.
        </p>
      </Section>

      <Section n="9" title="Confidentiality">
        <p>
          Each party will keep the other&apos;s confidential information confidential and use it only to perform this
          Agreement. The Platform&apos;s non-public features, pricing, and performance are our confidential information.
        </p>
      </Section>

      <Section n="10" title="Warranties and disclaimers">
        <p>
          The Platform is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent permitted by law, we
          disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose,
          and non-infringement. We do not warrant the Platform will be uninterrupted, error-free, or that outputs
          will be accurate or complete.
        </p>
      </Section>

      <Section n="11" title="Limitation of liability">
        <p>
          Nothing in this Agreement limits liability that cannot be limited by law (including for death or personal
          injury caused by negligence, or for fraud). Subject to that, we are not liable for indirect, incidental,
          special, or consequential loss, or for loss of profits, revenue, goodwill, or data; and our total
          aggregate liability arising out of or in connection with this Agreement is limited to the fees you paid to
          us in the 12 months before the event giving rise to the claim.
        </p>
      </Section>

      <Section n="12" title="Indemnity">
        <p>
          You will indemnify and hold harmless RehabSync and IntAillium against claims, losses, and costs arising
          from your Clinic Data, your use of the Platform, your clinical decisions, or your breach of this
          Agreement or of applicable law.
        </p>
      </Section>

      <Section n="13" title="Term and termination">
        <p>
          This Agreement applies while you use the Platform. Either party may terminate in line with the
          subscription terms or for material breach. On termination you may export your Clinic Data via the
          platform&apos;s data-export tools, after which we may delete it in accordance with our retention and
          offboarding processes.
        </p>
      </Section>

      <Section n="14" title="Governing law and jurisdiction">
        <p>
          This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have
          exclusive jurisdiction, without prejudice to mandatory consumer or data-protection rights.
        </p>
      </Section>

      <Section n="15" title="Contact">
        <p>
          Questions about this Agreement can be raised through in-app support or with IntAillium Ltd, the operator
          of RehabSync.
        </p>
      </Section>
    </div>
  );
}
