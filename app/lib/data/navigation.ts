import type { Locale } from '@/app/lib/types';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavLinkWithKey {
  labelKey: string;
  href: string;
  locale?: Locale;
}

export interface NavItemWithKey {
  labelKey: string;
  href: string;
  items?: NavLinkWithKey[];
}

export interface NavDropdown {
  label: string;
  href: string;
  items: NavLink[];
}

export interface NavItem {
  label: string;
  href?: string;
  items?: NavLink[];
}

// Navigation structure with translation keys
// The actual labels are translated in messages/{locale}.json under "navigation" namespace
export const MAIN_NAV_ITEMS = [
  {
    labelKey: 'aboutUs',
    href: '/about-us',
  },
  {
    labelKey: 'accommodations',
    href: '/accommodation/rooms',
    items: [
      { labelKey: 'rooms', href: '/accommodation/rooms' },
      { labelKey: 'suites', href: '/accommodation/suites' },
      { labelKey: 'oneBedroomVilla', href: '/accommodation/one-bedroom-villa' },
      { labelKey: 'twoBedroomVilla', href: '/accommodation/two-bedroom-villa' },
    ],
  },
  {
    labelKey: 'wellness',
    href: '/wellness',
    items: [
      { labelKey: 'savaSpa', href: '/wellness/sava-spa' },
      { labelKey: 'gym', href: '/wellness/gym' },
      { labelKey: 'activities', href: '/wellness/activities' },
    ],
  },
  {
    labelKey: 'dining',
    href: '/dining',
    items: [
      { labelKey: 'sugarsand', href: '/dining/sugarsand' },
      { labelKey: 'breakfastClub', href: '/dining/breakfast-club' },
      { labelKey: 'makase', href: '/dining/makase' },
      { labelKey: 'potteryCafe', href: '/dining/pottery-cafe' },
      { labelKey: 'cavePoolLounge', href: '/dining/cave-pool-lounge' },
      { labelKey: 'homeDelivery', href: '/dining/home-delivery' },
      { labelKey: 'treeBar', href: '/dining/tree-bar' },
      { labelKey: 'kiosk', href: '/dining/kiosk' },
    ],
  },
  {
    labelKey: 'event',
    href: '/meeting',
    items: [
      { labelKey: 'meeting', href: '/meeting' },
      { labelKey: 'wedding', href: '/wedding' },
    ],
  },
  {
    labelKey: 'offers',
    href: '/offers',
  },
  {
    labelKey: 'pressRelease',
    href: '/press-release',
  },
  {
    labelKey: 'gallery',
    href: '/gallery',
  },
  {
    labelKey: 'awards',
    href: '/awards',
  },
  {
    labelKey: 'faqContact',
    href: '/contact',
  },
];

export const LANGUAGE_OPTIONS: Array<{ locale: Locale; label: string }> = [
  { locale: 'en', label: 'English' },
  { locale: 'id', label: 'Indonesia' },
  { locale: 'ru', label: 'Russia' },
  { locale: 'ko', label: 'Korea' },
  { locale: 'zh', label: 'Simplified Chinese' },
  { locale: 'ar', label: 'Arabic' },
];

export const BOOK_NOW_URL =
  'https://www.hotelindigo.com/redirect?path=asearch&brandCode=IN&localeCode=en&regionCode=1&hotelCode=DPSIN';
