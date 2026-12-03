import { useTranslations, useLocale } from 'next-intl';
import { nearbyCopy } from '@/lib/nearby';
import type { Locale } from '@/i18n/routing';
import { TOPIC_ORDER, TOPIC_SLUGS } from './TopicPage';

export default function RelatedGuides() {
  const t = useTranslations('topics');
  const locale = useLocale();
  const prefix = `/${locale}`;
  const nearby = nearbyCopy(locale as Locale);

  return (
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
          <a href={`${prefix}/nearby`} className="rounded-xl p-5 transition-shadow hover:shadow-md" style={{ background: 'var(--card-bg)', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{nearby.index}</span>
            <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{nearby.description}</p>
          </a>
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
  );
}
