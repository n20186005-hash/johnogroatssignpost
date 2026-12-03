import { useTranslations, useLocale } from 'next-intl';
import { nearbyCopy, nearbyPlaces } from '@/lib/nearby';
import type { Locale } from '@/i18n/routing';
import { TOPIC_ORDER, TOPIC_SLUGS } from './TopicPage';

export default function RelatedGuides() {
  const t = useTranslations('topics');
  const locale = useLocale() as Locale;
  const prefix = `/${locale}`;
  const nearby = nearbyCopy(locale);

  const featured = nearbyPlaces.slice(0, 4);

  return <>
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          {locale === 'zh' ? '周边游览' : 'Explore nearby'}
        </h2>
        <p className="mb-5" style={{ color: 'var(--text-secondary)' }}>{nearby.description}</p>
        <ul className="grid gap-3 sm:grid-cols-2 mb-5">
          {featured.map((entry) => <li key={entry.slug}>
            <a href={`${prefix}/nearby/${entry.slug}`} className="block rounded-xl p-4 font-semibold hover:underline" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
              {entry[locale].name}
            </a>
          </li>)}
        </ul>
        <a href={`${prefix}/nearby`} className="font-semibold underline" style={{ color: 'var(--accent)' }}>{nearby.index} →</a>
      </div>
    </section>
    <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2
          className="font-display text-2xl sm:text-3xl font-bold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('parking.relatedTitle')}
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
          {t('parking.relatedNote')}
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {TOPIC_ORDER.map((k) => (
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
      </div>
    </section>
  </>;
}
