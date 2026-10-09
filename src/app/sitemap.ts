import type { MetadataRoute } from 'next';
import { hreflangAlternates, localizedUrl } from '@/lib/site';

const TOPICS = [
  'visit-john-o-groats',
  'john-o-groats-parking',
  'john-o-groats-restaurants',
  'john-o-groats-shops',
];

const LEGAL = ['privacy-policy', 'terms-of-service', 'cookie-settings'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Homepage (en + zh expressed via hreflang alternates)
  entries.push({
    url: localizedUrl('en'),
    alternates: { languages: hreflangAlternates() },
  });

  // Topic / long-tail pages
  for (const slug of TOPICS) {
    entries.push({
      url: localizedUrl('en', `/${slug}`),
      alternates: { languages: hreflangAlternates(`/${slug}`) },
    });
  }

  // Legal pages
  for (const slug of LEGAL) {
    entries.push({
      url: localizedUrl('en', `/${slug}`),
      alternates: { languages: hreflangAlternates(`/${slug}`) },
    });
  }

  return entries;
}
