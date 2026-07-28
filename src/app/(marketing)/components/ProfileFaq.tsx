import { HelpCircle } from 'lucide-react';
import { GlassPanel, PageHero } from './Glass';
import { JsonLd, faqSchema } from '@/lib/structured-data';
import { getWebsiteConfig } from '@/lib/website-config';
import type { ResolvedWebsiteConfig } from '@/lib/website-config';
import { visibleIn } from '@/lib/profiles/types';

/**
 * The FAQ page.
 *
 * Questions come from the active profile, so the FAQ structured data emitted for search and AI answer
 * engines describes the same offering as the visible copy — a full-mode answer can never be left in
 * the JSON-LD after a switch to off or partial.
 */
export async function ProfileFaq({ config }: { config?: ResolvedWebsiteConfig } = {}) {
  // Resolve the active offering unless the caller injected one (the signed preview route does).
  const resolved = config ?? (await getWebsiteConfig());
  const content = resolved.content;
  const route = content.routes.find((r) => r.path === 'faq');
  const faqs = visibleIn(content.faqs, content.profile);

  // Preserve the manifest's category order rather than sorting alphabetically.
  const categories: string[] = [];
  for (const faq of faqs) {
    if (!categories.includes(faq.category)) categories.push(faq.category);
  }

  return (
    <>
      <JsonLd
        data={faqSchema(faqs.map((faq) => ({ question: faq.question, answer: faq.answer })))}
      />
      <PageHero label="FAQ" title={route?.heading ?? 'FAQ'} subtitle={route?.intro} />

      <section className="mkt-section-band is-tinted">
        <div className="mkt-container" style={{ maxWidth: 860 }}>
          <div style={{ display: 'grid', gap: 32 }}>
            {categories.map((category) => (
              <div key={category}>
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <HelpCircle size={22} color="var(--mkt-primary)" />
                  {category}
                </h2>
                <div style={{ display: 'grid', gap: 12 }}>
                  {faqs
                    .filter((faq) => faq.category === category)
                    .map((faq) => (
                      <GlassPanel key={faq.question} style={{ padding: 0 }}>
                        <details style={{ padding: '20px 22px' }}>
                          <summary
                            style={{
                              cursor: 'pointer',
                              listStyle: 'none',
                              fontWeight: 900,
                              color: 'var(--mkt-dark)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: 16,
                            }}
                          >
                            {faq.question}
                            <span style={{ color: 'var(--mkt-primary)' }}>+</span>
                          </summary>
                          <p
                            style={{
                              color: 'var(--mkt-gray-600)',
                              lineHeight: 1.7,
                              marginTop: 12,
                            }}
                          >
                            {faq.answer}
                          </p>
                        </details>
                      </GlassPanel>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
