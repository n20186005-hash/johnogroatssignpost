import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zh', 'en'],
  defaultLocale: 'en',
  localePrefix: {
    mode: 'always',
  },
  pathnames: {
    '/': '/',
    '/nearby': '/nearby',
    '/nearby/[slug]': '/nearby/[slug]',
    '/visit-john-o-groats': '/visit-john-o-groats',
    '/john-o-groats-parking': '/john-o-groats-parking',
    '/john-o-groats-restaurants': '/john-o-groats-restaurants',
    '/john-o-groats-shops': '/john-o-groats-shops',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
  },
});

export type Locale = (typeof routing.locales)[number];
