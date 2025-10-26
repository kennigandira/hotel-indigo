import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'id', 'ru', 'ko', 'zh', 'ar'],

  // Used when no locale matches
  defaultLocale: 'en',

  // Locale detection configuration
  localeDetection: true,

  // The locale prefix will be shown in the URL (e.g., /en, /id, /ru)
  localePrefix: 'always',

  // Alternative pathnames per locale (if needed for SEO)
  // pathnames: {
  //   '/': '/',
  //   '/about-us': {
  //     en: '/about-us',
  //     id: '/tentang-kami',
  //   },
  // }
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
