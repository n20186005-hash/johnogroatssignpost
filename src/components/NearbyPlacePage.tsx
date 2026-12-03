import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { routing, type Locale } from '@/i18n/routing';
import { nearbyCopy, nearbyPhoto, nearbyPlaces, nearbyStay, pentlandFerryStops, placeMap } from '@/lib/nearby';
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
  const zh = locale === 'zh';
  const stay = nearbyStay(entry.stayBase, locale);
  const labels = zh ? {
    intro: '探索', advice: '游览建议', highlights: '景区特色', discover: '发现魅力',
    notices: '游览须知', photos: '拍照机位', stay: '住宿建议', directions: '交通指南',
    rating: '查看 Google 评分', name: '景点名称', photoQuestion: '哪里适合停下来拍照？',
    stayQuestion: '如果过夜，住哪里方便？', related: '渡轮与南奥克尼周边专页',
  } : {
    intro: 'Explore', advice: 'Visiting tips', highlights: 'Highlights', discover: 'History and heritage',
    notices: 'Visitor information', photos: 'Photo viewpoints', stay: 'Where to stay', directions: 'Directions and map',
    rating: 'See Google ratings', name: 'Attraction', photoQuestion: 'Where is a good place to stop for photos?',
    stayQuestion: 'Where should I base myself overnight?', related: 'Pentland Firth ferries and South Orkney',
  };
  const faq = [
    ...m.questions.map((q, i) => ({ q, a: [steps[0].trim(), place.feature, hours, fee, m.reviewLink][i] })),
    place.extraFaq,
    { q: labels.photoQuestion, a: place.photoTip },
    { q: labels.stayQuestion, a: stay },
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
        <span className="mx-2" aria-hidden="true">·</span>
        <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{labels.rating}</a>
      </div>
      {photo && <figure>
        <img className="w-full max-h-[28rem] object-contain rounded-xl" style={{ background: 'var(--bg-secondary)' }} src={photo.path} alt={place.name} fetchPriority="high" />
        <figcaption className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
          <a href={photo.source} className="underline">{photo.credit || m.photo}</a>
          {photo.license && <> · {photo.licenseUrl ? <a href={photo.licenseUrl} className="underline">{photo.license}</a> : photo.license}</>}
        </figcaption>
      </figure>}
      <GuideSection id="explore" title={`${labels.intro} ${place.name}`}>
        <p>{zh ? `${place.place}的游览从下方交通指南所列的入口开始。` : `Start your visit in ${place.place} at the approach described in the directions below.`} {steps[0]}</p>
      </GuideSection>
      <GuideSection id="visit-tips" title={labels.advice}><p>{place.visitTip}</p></GuideSection>
      <GuideSection id="highlights" title={labels.highlights}><p>{place.feature}</p></GuideSection>
      <section aria-labelledby="about-place"  className="rounded-xl p-5 sm:p-6 space-y-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h2 id="about-place" className="font-display text-2xl font-semibold">{aboutTitle}</h2>
        <p>{place.stewardship}</p>
        {entry.stewardshipSource && <a href={entry.stewardshipSource} className="inline-block underline" style={{ color: 'var(--accent)' }}>
          {locale === 'zh' ? '查看管理与遗产资料' : 'Management and heritage information'}
        </a>}
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold mb-3">{m.info}</h2>
        <dl className="rounded-xl p-5 grid gap-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          {[[labels.name, place.name], [m.location, entry.address || address], [m.manager, place.operator], [m.hours, hours], [m.fee, fee]].filter(([, value]) => value).map(([label, value]) =>
            <div className="grid gap-1 sm:grid-cols-[12rem_1fr]" key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>
      <GuideSection id="opening-hours" title={m.hours}>
        <p>{hours}</p>
        {entry.source && <a className="underline" href={entry.source} style={{ color: 'var(--accent)' }}>{m.source}</a>}
      </GuideSection>
      <GuideSection id="admission" title={m.fee}>
        <p>{fee}</p>
        {entry.priceSource && <a className="underline" href={entry.priceSource} style={{ color: 'var(--accent)' }}>{m.fee}</a>}
      </GuideSection>
      <GuideSection id="transport" title={m.transport}><p>{place.access || m.arrive}</p></GuideSection>
      <GuideSection id="heritage" title={labels.discover}><p>{place.history}</p></GuideSection>
      <GuideSection id="walking-route" title={m.route}>
        <ol className="list-decimal pl-5 space-y-2">{steps.map((step) => <li key={step}>{step.trim()}</li>)}</ol>
      </GuideSection>
      <GuideSection id="visitor-information" title={labels.notices}>
        <p>{entry.kind === 'coast' ? m.coastCare : m.otherCare}</p>
      </GuideSection>
      <GuideSection id="photo-viewpoints" title={labels.photos}><p>{place.photoTip}</p></GuideSection>
      <GuideSection id="stay" title={labels.stay}><p>{stay}</p></GuideSection>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.reviews}</h2>
        <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{m.reviewLink}</a>
      </section>
      <section><h2 className="font-display text-2xl font-semibold mb-3">{m.faq}</h2>
        <div className="space-y-4">{faq.map(({ q, a }) => <div key={q}><h3 className="font-semibold">{q}</h3>
          <p>{a === m.reviewLink ? <a href={map} className="underline">{a}</a> : a}</p></div>)}</div>
      </section>
      <GuideSection id="directions" title={labels.directions}>
        <p>{entry.address || address}</p>
        <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{mapLabel}</a>
      </GuideSection>
      {pentlandFerryStops.includes(slug) && <GuideSection id="ferry-and-islands" title={labels.related}>
        <ul className="list-disc pl-5 space-y-2">
          {nearbyPlaces.filter((item) => item.slug !== slug && pentlandFerryStops.includes(item.slug)).map((item) =>
            <li key={item.slug}><a href={`/${locale}/nearby/${item.slug}`} className="underline" style={{ color: 'var(--accent)' }}>{item[locale].name}</a></li>,
          )}
        </ul>
      </GuideSection>}
      <a href={`/${locale}/nearby`} className="underline" style={{ color: 'var(--accent)' }}>{m.index}</a>
    </article>
  </NearbyLayout>;
}

function GuideSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section aria-labelledby={id} className="space-y-2">
    <h2 id={id} className="font-display text-2xl font-semibold">{title}</h2>
    {children}
  </section>;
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
