import { useTranslations, useLocale } from 'next-intl';
import Footer from './Footer';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { nearbyCopy } from '@/lib/nearby';
import type { Locale } from '@/i18n/routing';
import { faqPageSchema, localizedUrl, MAPS_SHARE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/site';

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
  const topics = useTranslations('topics');
  const locale = useLocale();
  const prefix = `/${locale}`;
  const zh = locale === 'zh';
  const nearby = nearbyCopy(locale as Locale);
  const details = {
    visitJohnOGroats: zh ? '从 A99 公路抵达约翰奥格罗茨后，按 John o’ Groats Harbour 路标走到港口广场，再沿海滨步行至路标。' : 'From the A99, follow signs for John o’ Groats Harbour to the waterfront square, then walk along the shore to the signpost.',
    parking: zh ? '驾车到港口广场前，按滨水区公共停车标识转入停车场。按场内标牌确认当日收费，在泊位内停妥后步行往路标。' : 'Follow the waterfront public parking signs before the harbour square. Check the tariff board after parking in a marked bay and continue on foot towards the signpost.',
    restaurants: zh ? '步行从路标回到港口广场一带找餐饮。各店分别营业，乘船当天可以先确认厨房供餐时段，再安排往返。' : 'Walk back from the signpost to the harbour square for food. Businesses set their own hours, so check kitchen service times before fitting a meal around a ferry departure.',
    shops: zh ? '从路标沿滨水步行区回到村内店铺集中处。各店分别营业，返程前购物可提前看店门口的营业时间。' : 'Walk back from the signpost along the waterfront towards the village shops. Each shop sets its own hours, so check the door signs if you plan to shop before leaving.',
  }[topicKey];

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

      <header style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <a href={prefix} className="font-display text-lg font-semibold">{zh ? '约翰奥格罗茨路标' : 'John o’ Groats Signpost'}</a>
          <div className="flex items-center gap-2"><LanguageToggle /><ThemeToggle /></div>
        </div>
      </header>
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

          <section className="mb-10 rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-xl font-semibold mb-3">{nearby.info}</h2>
            <p>{zh ? '约翰奥格罗茨港口一带，苏格兰威克 KW1 4YR' : 'John o’ Groats harbour area, Wick KW1 4YR, Scotland'}</p>
            <p className="mt-2">{details}</p>
            <p className="mt-2">{zh ? '场地管理由各设施负责，停车按停车场标牌，餐饮与商店按店家公告，乘船按渡轮运营方安排。' : 'Visitor arrangements are set by each facility. Follow car park signage, individual business notices and the ferry operator’s instructions.'}</p>
            <a className="inline-block mt-2 underline" href={MAPS_SHARE_URL} style={{ color: 'var(--accent)' }}>
              {zh ? '路标 Google 评分' : 'Signpost Google rating'} {GOOGLE_RATING} ({GOOGLE_REVIEW_COUNT.toLocaleString(zh ? 'zh-CN' : 'en-GB')}) · {nearby.map}
            </a>
          </section>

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

          <a href={`${prefix}/nearby`} className="inline-block mt-10 underline" style={{ color: 'var(--accent)' }}>{nearby.index}</a>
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
                    {topics(`${k}.title`)}
                  </span>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {topics(`${k}.intro`)}
                  </p>
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
      <Footer />
    </>
  );
}
