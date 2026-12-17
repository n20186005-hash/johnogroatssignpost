import { useTranslations, useMessages, useLocale } from 'next-intl';

export default function Intro() {
  const locale = useLocale();
  const guide = (path: string) => (label: React.ReactNode) => (
    <a className="underline" href={`/${locale}/${path}`}>{label}</a>
  );
  const t = useTranslations('intro');
  const tOff = useTranslations('officialManagement');
  const messages = useMessages() as any;
  const items: string[] = messages?.intro?.visitGuide?.items || [];
  const alsoKnownAsItems: string[] = messages?.intro?.alsoKnownAs?.items || [];
  const breadcrumb: string[] = messages?.intro?.breadcrumb || [];

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        {/* Geographic breadcrumb / attribution hierarchy */}
        {breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-xs font-medium uppercase tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            {breadcrumb.map((item, i) => (
              <span key={i}>
                {i > 0 && <span className="mx-1.5" aria-hidden="true">›</span>}
                <span>{item}</span>
              </span>
            ))}
          </nav>
        )}

        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {/* Entity equivalence declaration (semantic binding paragraph) */}
        {t('equivalence') && (
          <p
            className="text-lg leading-relaxed font-medium mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('equivalence')}
          </p>
        )}

        <p
          className="text-lg leading-relaxed mb-12"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.rich('description', {
            parking: guide('john-o-groats-parking'),
            walk: guide('visit-john-o-groats'),
            north: guide('nearby/dunnet-head'),
            east: guide('nearby/duncansby-head'),
          })}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('visitGuide.title')}
            </h3>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('alsoKnownAs.title')}
            </h3>
            <ul className="space-y-3">
              {alsoKnownAsItems.map((keyword, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{keyword}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Semantic cluster: surrounding landmarks & points of interest */}
        {t('cluster') && (
          <div className="mt-8 p-6 sm:p-8 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('cluster')}
            </p>
          </div>
        )}

        <div className="mt-12 p-6 sm:p-8 rounded-xl border border-[var(--accent)]" style={{ background: 'var(--bg-tertiary)' }}>
          <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {tOff('title')}
          </h2>
          <div className="text-base leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
            {tOff('text')}
          </div>
        </div>
      </div>
    </section>
  );
}
