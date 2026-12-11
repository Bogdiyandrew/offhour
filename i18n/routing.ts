import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ro', 'en'],
  defaultLocale: 'ro',
  localePrefix: 'as-needed', // 'ro' rămâne pe offhour.ro, 'en' primește /en
  localeDetection: false     // Dezactivăm ghicirea după limba telefonului; folosim Geo-IP Vercel
});