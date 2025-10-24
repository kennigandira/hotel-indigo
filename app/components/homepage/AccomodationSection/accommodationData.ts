import { AccommodationCardItem, DiningCardSection } from '@/app/lib/types'

/**
 * Default accommodation cards for homepage
 * Following the guideline: "Always add to constant first before pass it to prop"
 */
export const DEFAULT_ACCOMMODATION_CARDS: AccommodationCardItem[] = [
  {
    id: 'rooms',
    title: 'Rooms',
    image: 'https://seminyak.hotelindigo.com/images/accommodation/rooms.webp',
    href: '/accommodation/rooms',
    alt: 'Accommodation - Hotel Indigo Seminyak Beach',
  },
  {
    id: 'suites',
    title: 'Suites',
    image: 'https://seminyak.hotelindigo.com/images/accommodation/suite.webp',
    href: '/accommodation/suites',
    alt: 'Accommodation - Hotel Indigo Seminyak Beach',
  },
  {
    id: 'one-bedroom-villa',
    title: 'One Bedroom Villa',
    image: 'https://seminyak.hotelindigo.com/images/accommodation/one-bedroom.webp',
    href: '/accommodation/one-bedroom-villa',
    alt: 'Accommodation - Hotel Indigo Seminyak Beach',
  },
  {
    id: 'two-bedroom-villa',
    title: 'Two Bedroom Villa',
    image: 'https://seminyak.hotelindigo.com/images/accommodation/two-bedroom.webp',
    href: '/accommodation/two-bedroom-villa',
    alt: 'Accommodation - Hotel Indigo Seminyak Beach',
  },
]

/**
 * Default dining section data for homepage
 */
export const DEFAULT_DINING_SECTION: DiningCardSection = {
  title: 'Dining',
  description:
    'Our unique food and beverage concept is inspired by the vibrant neighborhood we inhabit—a melting pot of flavors from around the world, while still strongly influenced by local culinary traditions.',
  image: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
  imageAlt: 'Dining - Hotel Indigo Seminyak',
  href: '/dining',
}
