import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { routing, type Locale } from '@/i18n/routing';
import { nearbyCopy, nearbyPhoto, nearbyPlaces, placeMap } from '@/lib/nearby';
import { faqPageSchema, hreflangAlternates, localizedUrl } from '@/lib/site';

type Props = { params: Promise<{ locale: Locale }> };

function getPlace(locale: Locale, slug: string) {
  const entry = nearbyPlaces.find((place) => place.slug === slug);
  if (!entry || !routing.locales.includes(locale)) notFound();
  return entry;
}

async function placeMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const place = getPlace(locale, slug)[locale];
  const path = `/nearby/${slug}`;
  const canonical = localizedUrl(locale, path);
  const title = locale === 'zh' ? `${place.name}游览指南` : `${place.name} Visitor Guide`;
  const photo = nearbyPhoto(slug);
  return { title, description: place.feature,
    alternates: { canonical, languages: hreflangAlternates(path) },
    openGraph: { title, description: place.feature, url: canonical,
      ...(photo && { images: [{ url: photo.path, alt: place.name }] }) } };
}

function PlacePage({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = getPlace(locale, slug);
  setRequestLocale(locale);
  const place = entry[locale];
  const m = nearbyCopy(locale);
  const map = placeMap(entry.mapName, entry.en.place, entry.address);
  const mapLabel = locale === 'zh' ? `查看${place.name}地图` : `Find ${place.name} on Google Maps`;
  const aboutTitle = locale === 'zh' ? `关于${place.name}` : `About ${place.name}`;
  const photo = nearbyPhoto(slug);
  const path = `/nearby/${slug}`;
  const hours = place.hours || (entry.kind === 'ticket' ? m.paidHours : m.openHours);
  const fee = place.fee || (entry.kind === 'ticket' ? m.paidFee : m.openFee);
  const approach = place.route.match(locale === 'zh' ? /[^。]+。?/g : /[^.]+\.?/g) ?? [place.route];
  const steps = [...approach, place.routeEnd];
  const faq = [
    ...m.questions.map((q, i) => ({ q, a: [steps[0].trim(), place.feature, hours, fee, m.reviewLink][i] })),
    place.extraFaq,
  ];
  const address = locale === 'zh' ? `苏格兰 · ${place.place}` : `${place.place}, Scotland`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'TouristAttraction', name: place.name, description: place.feature,
      url: localizedUrl(locale, path), hasMap: map, address: entry.address || address,
      ...(photo && { image: new URL(photo.path, localizedUrl(locale)).href }),
    }, {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'John o’ Groats Signpost', item: localizedUrl(locale) },
        { '@type': 'ListItem', position: 2, name: m.index, item: localizedUrl(locale, '/nearby') },
        { '@type': 'ListItem', position: 3, name: place.name, item: localizedUrl(locale, path) },
      ],
    }, faqPageSchema(faq)],
  };
  return <NearbyLayout locale={locale}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <a href={`/${locale}/nearby`} className="hover:underline" style={{ color: 'var(--accent)' }}>← {m.index}</a>
    <article className="space-y-8 mt-5">
      <div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">{place.name}</h1>
        <p className="text-lg mb-3">{place.feature.split(locale === 'zh' ? '。' : '. ')[0]}{locale === 'zh' ? '。' : '.'}</p>
        <p className="mb-2">{address} · {hours}</p>
        <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{mapLabel}</a>
      </div>
      {photo && <figure>
        <img className="w-full max-h-[28rem] object-contain rounded-xl" style={{ background: 'var(--bg-secondary)' }} src={photo.path} alt={place.name} fetchPriority="high" />
        <figcaption className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
          <a href={photo.source} className="underline">{photo.credit || m.photo}</a>
          {photo.license && <> · {photo.licenseUrl ? <a href={photo.licenseUrl} className="underline">{photo.license}</a> : photo.license}</>}
        </figcaption>
      </figure>}
      <section aria-labelledby="about-place" className="rounded-xl p-5 sm:p-6 space-y-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h2 id="about-place" className="font-display text-2xl font-semibold">{aboutTitle}</h2>
        <p>{place.stewardship}</p>
        <p>{place.history}</p>
        {entry.stewardshipSource && <a href={entry.stewardshipSource} className="inline-block underline" style={{ color: 'var(--accent)' }}>
          {locale === 'zh' ? '查看管理与遗产资料' : 'Management and heritage information'}
        </a>}
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold mb-3">{m.info}</h2>
        <dl className="rounded-xl p-5 grid gap-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          {[[m.location, entry.address || address], [m.manager, place.operator], [m.hours, hours], [m.fee, fee]].filter(([, value]) => value).map(([label, value]) =>
            <div className="grid gap-1 sm:grid-cols-[12rem_1fr]" key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
        </dl>
        {entry.source && <a className="inline-block mt-3 underline" href={entry.source} style={{ color: 'var(--accent)' }}>{m.source}</a>}
        {entry.priceSource && <a className="inline-block mt-3 ms-4 underline" href={entry.priceSource} style={{ color: 'var(--accent)' }}>{m.fee}</a>}
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.features}</h2><p>{place.feature}</p>
        <h3 className="font-semibold mt-4 mb-1">{locale === 'zh' ? '拍摄机位' : 'Where to take photos'}</h3>
        <p>{place.photoTip}</p>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.route}</h2>
        <ol className="list-decimal pl-5 space-y-2">{steps.map((step) => <li key={step}>{step.trim()}</li>)}</ol>
        <p className="mt-3">{entry.kind === 'coast' ? m.coastCare : m.otherCare}</p>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.transport}</h2>
        <p>{place.access || m.arrive}</p><a href={map} className="underline" style={{ color: 'var(--accent)' }}>{mapLabel}</a>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.reviews}</h2>
        <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{m.reviewLink}</a>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.faq}</h2>
        <div className="space-y-4">{faq.map(({ q, a }) => <div key={q}><h3 className="font-semibold">{q}</h3>
          <p>{a === m.reviewLink ? <a href={map} className="underline">{a}</a> : a}</p></div>)}</div>
      </section>
      <a href={`/${locale}/nearby`} className="underline" style={{ color: 'var(--accent)' }}>{m.index}</a>
    </article>
  </NearbyLayout>;
}

export function nearbyPlaceRoute(slug: string) {
  return {
    async generateMetadata({ params }: Props): Promise<Metadata> {
      return placeMetadata((await params).locale, slug);
    },
    async Page({ params }: Props) {
      return <PlacePage locale={(await params).locale} slug={slug} />;
    },
  };
}
