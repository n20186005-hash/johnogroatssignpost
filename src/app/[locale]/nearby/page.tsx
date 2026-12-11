import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NearbyLayout from '@/components/NearbyLayout';
import { nearbyCopy, nearbyPhoto, nearbyPlaces } from '@/lib/nearby';
import { hreflangAlternates, localizedUrl } from '@/lib/site';
import { routing, type Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = nearbyCopy(locale);
  const canonical = localizedUrl(locale, '/nearby');
  return { title: m.index, description: m.description,
    alternates: { canonical, languages: hreflangAlternates('/nearby') },
    openGraph: { title: m.index, description: m.description, url: canonical } };
}

export default async function Nearby({ params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const m = nearbyCopy(locale);
  return <NearbyLayout locale={locale}>
    <h1 className="font-display text-4xl font-bold mb-4">{m.index}</h1>
    <p className="mb-8 text-lg">{m.description}</p>
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <li className="rounded-xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <a href={`/${locale}/nearby/dunnet-forest`} className="block hover:underline">
          <img className="w-full aspect-video object-cover" src="/nearby/dunnet-forest.jpg" alt={locale === 'zh' ? '邓尼特森林边界，2008 年' : 'Dunnet Forest boundary, 2008'} loading="lazy" />
          <div className="p-4"><h2 className="font-display text-xl font-semibold">{locale === 'zh' ? '邓尼特社区森林' : 'Dunnet Community Forest'}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{locale === 'zh' ? '邓尼特 · 凯斯内斯' : 'Dunnet, Caithness'}</p></div>
        </a>
      </li>
      {nearbyPlaces.map((entry) => {
        const photo = nearbyPhoto(entry.slug);
        const place = entry[locale];
        return <li key={entry.slug} className="rounded-xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <a href={`/${locale}/nearby/${entry.slug}`} className="block hover:underline">
            {photo && <img className="w-full aspect-video object-cover" src={photo.path} alt={place.name} loading="lazy" />}
            <div className="p-4">
              <h2 className="font-display text-xl font-semibold">{place.name}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{place.place}</p>
            </div>
          </a>
        </li>;
      })}
    </ul>
  </NearbyLayout>;
}
