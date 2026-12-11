import type { MetadataRoute } from 'next';
import { nearbyPlaces } from '@/lib/nearby';
import { hreflangAlternates, localizedUrl } from '@/lib/site';
import { routing } from '@/i18n/routing';
import { expansionPlaces } from '@/lib/nearby-expansion';

const paths = [
  '', '/visit-john-o-groats', '/john-o-groats-parking', '/john-o-groats-restaurants',
  '/john-o-groats-shops', '/nearby', '/privacy-policy', '/terms-of-service', '/cookie-settings',
  ...nearbyPlaces.map(({ slug }) => `/nearby/${slug}`),
  '/nearby/dunnet-forest',
  ...expansionPlaces.map(({ slug }) => `/nearby/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => routing.locales.map((locale) => ({
    url: localizedUrl(locale, path),
    alternates: { languages: hreflangAlternates(path) },
  })));
}
