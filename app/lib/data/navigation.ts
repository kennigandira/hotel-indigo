import type { Locale } from '@/app/lib/types'

export interface NavLink {
  label: string
  href: string
}

export interface NavDropdown {
  label: string
  href: string
  items: NavLink[]
}

export interface NavItem {
  label: string
  href?: string
  items?: NavLink[]
}

export const MAIN_NAV_ITEMS = [
  {
    label: 'About Us',
    href: '/about-us',
  },
  {
    label: 'Accommodations',
    href: '/accommodation/rooms',
    items: [
      { label: 'Rooms', href: '/accommodation/rooms' },
      { label: 'Suites', href: '/accommodation/suites' },
      { label: 'One Bedroom Villa', href: '/accommodation/one-bedroom-villa' },
      { label: 'Two Bedroom Villa', href: '/accommodation/two-bedroom-villa' },
    ],
  },
  {
    label: 'Wellness',
    href: '/wellness',
    items: [
      { label: 'Sava Spa', href: '/wellness/sava-spa' },
      { label: '24/7 Gym', href: '/wellness/gym' },
      { label: 'Activities', href: '/wellness/activities' },
    ],
  },
  {
    label: 'Dining',
    href: '/dining',
    items: [
      { label: 'Sugarsand', href: '/dining/sugarsand' },
      { label: 'Breakfast Club Seminyak', href: '/dining/breakfast-club' },
      { label: 'Makase', href: '/dining/makase' },
      { label: 'Pottery Cafe', href: '/dining/pottery-cafe' },
      { label: 'Cave Pool Lounge', href: '/dining/cave-pool-lounge' },
      { label: 'Home Delivery', href: '/dining/home-delivery' },
      { label: 'Tree Bar', href: '/dining/tree-bar' },
      { label: 'KIOSK', href: '/dining/kiosk' },
    ],
  },
  {
    label: 'Event',
    href: '/meeting',
    items: [
      { label: 'Meeting', href: '/meeting' },
      { label: 'Wedding', href: '/wedding' },
    ],
  },
  {
    label: 'Offers',
    href: '/offers',
  },
  {
    label: 'Press Release',
    href: '/press-release',
  },
  {
    label: 'Gallery',
    href: '/gallery',
  },
  {
    label: 'Awards',
    href: '/awards',
  },
  {
    label: 'FAQ & Contact',
    href: '/contact',
  },
]

export const LANGUAGE_OPTIONS: Array<{ locale: Locale; label: string }> = [
  { locale: 'en', label: 'English' },
  { locale: 'id', label: 'Indonesia' },
  { locale: 'ru', label: 'Russia' },
  { locale: 'ko', label: 'Korea' },
  { locale: 'zh', label: 'Simplified Chinese' },
  { locale: 'ar', label: 'Arabic' },
]

export const BOOK_NOW_URL = 'https://www.hotelindigo.com/redirect?path=asearch&brandCode=IN&localeCode=en&regionCode=1&hotelCode=DPSIN'
