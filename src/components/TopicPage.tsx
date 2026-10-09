import { useTranslations, useLocale } from 'next-intl';
import { faqPageSchema, localizedUrl } from '@/lib/site';

export type TopicKey = 'visitJohnOGroats' | 'parking' | 'restaurants' | 'shops';

export const TOPIC_SLUGS: Record<TopicKey, string> = {
  visitJohnOGroats: 'visit-john-o-groats',
  parking: 'john-o-groats-parking',
  restaurants: 'john-o-groats-restaurants',
  shops: 'john-o-groats-shops',
};

export const TOPIC_ORDER: TopicKey[] = [
  'visitJohnOGroats',
  'parking',
  'restaurants',
  'shops',
];

export default function TopicPage({ topicKey }: { topicKey: TopicKey }) {
  const t = useTranslations(`topics.${topicKey}`);
  const locale = useLocale();
  const prefix = `/${locale}`;

  const sections = (t.raw('sections') as Array<{ id: string; title: string; content: string }>) ?? [];
  const faq = (t.raw('faq') as Array<{ q: string; a: string }>) ?? [];
  const related = TOPIC_ORDER.filter((k) => k !== topicKey);

  const homeUrl = localizedUrl(locale);
  const selfUrl = localizedUrl(locale, `/${TOPIC_SLUGS[topicKey]}`);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: t('title'), item: selfUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faq)) }}
        />
      )}

      <article className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="text-sm mb-6" style={{ color: 'var(--text-muted)' }} aria-label="Breadcrumb">
            <a href={prefix} className="hover:underline" style={{ color: 'var(--accent)' }}>
              {t('breadcrumb.0')}
            </a>
            <span className="mx-2">/</span>
            <span>{t('breadcrumb.1')}</span>
          </nav>

          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h1>
          <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
            {t('intro')}
          </p>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((s) => (
              <section key={s.id}>
                <h2
                  className="font-display text-xl sm:text-2xl font-semibold mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {s.title}
                </h2>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {s.content}
                </p>
              </section>
            ))}
          </div>

          {/* FAQ */}
          {faq.length > 0 && (
            <section className="mt-14">
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-6"
                style={{ color: 'var(--text-primary)' }}
              >
                FAQ
              </h2>
              <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />
              <div className="space-y-6">
                {faq.map((item, i) => (
                  <div key={i}>
                    <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {item.q}
                    </h3>
                    <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related guides */}
          <section className="mt-14">
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold mb-2"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('relatedTitle')}
            </h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
              {t('relatedNote')}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((k) => (
                <a
                  key={k}
                  href={`${prefix}/${TOPIC_SLUGS[k]}`}
                  className="rounded-xl p-5 transition-shadow hover:shadow-md"
                  style={{
                    background: 'var(--card-bg)',
                    boxShadow: 'var(--card-shadow)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {t(`${k}.title`)}
                  </span>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {t(`${k}.intro`)}
                  </p>
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
