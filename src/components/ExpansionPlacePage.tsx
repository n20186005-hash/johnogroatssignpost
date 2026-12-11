import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from './NearbyLayout';
import { expansionPlaces } from '@/lib/nearby-expansion';
import { routing, type Locale } from '@/i18n/routing';
import { ORIGIN, faqPageSchema, hreflangAlternates, localizedUrl } from '@/lib/site';

type Props = { params: Promise<{ locale: Locale }> };
function findPlace(locale: Locale, slug: string) {
  if (!routing.locales.includes(locale)) notFound();
  const place = expansionPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}
export function expansionPlaceRoute(slug: string) {
  return {
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const { locale } = await params;
      const place = findPlace(locale, slug);
      const c = place[locale];
      const path = `/nearby/${slug}`;
      const title = locale === 'zh' ? `${c.name}游览指南` : `${c.name} Visitor Guide`;
      return { title, description: c.description,
        alternates: { canonical: localizedUrl(locale, path), languages: hreflangAlternates(path) },
        openGraph: { title, description: c.description, url: localizedUrl(locale, path),
          images: [{ url: `${ORIGIN}${place.photo.path}`, alt: locale === 'zh' ? place.photo.captionZh : place.photo.captionEn }] } };
    },
    async Page({ params }: Props) {
      const { locale } = await params;
      const place = findPlace(locale, slug);
      setRequestLocale(locale);
      const c = place[locale];
      const zh = locale === 'zh';
      const path = `/nearby/${slug}`;
      const faq = c.faq.map(([q, a]) => ({ q, a }));
      const schema = { '@context': 'https://schema.org', '@graph': [
        { '@type': 'TouristAttraction', name: c.name, description: c.description,
          url: localizedUrl(locale, path), hasMap: place.mapUrl, image: `${ORIGIN}${place.photo.path}` },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'John o’ Groats Signpost', item: localizedUrl(locale) },
          { '@type': 'ListItem', position: 2, name: zh ? '周边景点' : 'Nearby attractions', item: localizedUrl(locale, '/nearby') },
          { '@type': 'ListItem', position: 3, name: c.name, item: localizedUrl(locale, path) },
        ] }, faqPageSchema(faq),
      ] };
      return <NearbyLayout locale={locale}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <a className="underline" href={`/${locale}/nearby`}>← {zh ? '周边景点' : 'Nearby attractions'}</a>
        <article className="space-y-8 mt-5">
          <div className="space-y-4"><h1 className="font-display text-4xl sm:text-5xl font-bold">{c.name}</h1><p className="text-lg">{c.intro}</p></div>
          <p><a className="underline" href={place.mapUrl}>{zh ? `${c.name} Google Maps 地图` : `Find ${c.name} on Google Maps`}</a></p>
          <figure><img src={place.photo.path} alt={zh ? place.photo.captionZh : place.photo.captionEn}
            width={place.photo.width} height={place.photo.height} fetchPriority="high" className="w-full max-h-[28rem] object-contain rounded-xl" />
            <figcaption className="text-sm mt-2">{zh ? place.photo.captionZh : place.photo.captionEn}{' '}
              <a className="underline" href={place.photo.source}>{place.photo.credit}</a> · <a className="underline" href={place.photo.licenseUrl}>{place.photo.license}</a>
            </figcaption>
          </figure>
          {c.sections.map(([title, body]) => <section key={title} className="space-y-3"><h2 className="font-display text-2xl font-semibold">{title}</h2><p>{body}</p></section>)}
          <section className="space-y-4" aria-labelledby="place-faq"><h2 id="place-faq" className="font-display text-2xl font-semibold">{zh ? '常见问题' : 'Frequently asked questions'}</h2>
            {faq.map(({ q, a }) => <div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
          </section>
          <section className="space-y-3"><h2 className="font-display text-2xl font-semibold">{zh ? '资料与行前核对' : 'Sources and planning'}</h2>
            <p>{zh ? `资料核对：${place.checkedAt}。出发前请再查看管理方最新公告。` : `Sources checked ${place.checkedAt}. Recheck the operator’s notices before travelling.`}</p>
            <ul className="list-disc pl-5 space-y-2">{place.sources.map((source) => <li key={source.url}><a className="underline" href={source.url}>{zh ? source.labelZh : source.labelEn}</a></li>)}</ul>
          </section>
          <a className="underline" href={`/${locale}/nearby`}>{zh ? '返回全部周边景点' : 'Return to all nearby attractions'}</a>
        </article>
      </NearbyLayout>;
    },
  };
}
