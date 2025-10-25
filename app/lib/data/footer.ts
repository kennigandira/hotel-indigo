import type { Award, SocialLink, FooterLink, BrandLogo } from '@/app/lib/types';

/**
 * Awards - displayed in carousel
 */
export const AWARDS: Award[] = [
  {
    id: 'award-1',
    name: 'Award 1',
    organization: 'Organization',
    year: 2025,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/68e/72d/307/68e72d307e4c3704910780.png',
    link: '#',
  },
  {
    id: 'award-2',
    name: 'Coastal Collection 2025',
    organization: 'National Geographic',
    year: 2025,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/7cc/688/6827cc6887513591278065.png',
    link: 'https://www.nationalgeographic.com/travel/topic/coastal-collection-2025',
  },
  {
    id: 'award-3',
    name: 'Luxury Collection 2024',
    organization: 'National Geographic',
    year: 2024,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/7cc/683/6827cc6830425891066093.png',
    link: 'https://www.nationalgeographic.com/travel/article/luxury-collection-2024',
  },
  {
    id: 'award-4',
    name: 'Award 4',
    organization: 'Organization',
    year: 2024,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/7ce/8ec/6827ce8ecd798742393227.png',
    link: '#',
  },
  {
    id: 'award-5',
    name: 'Award 5',
    organization: 'Organization',
    year: 2024,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/943/9ed/6849439ed071d110950510.png',
    link: '#',
  },
  {
    id: 'award-6',
    name: 'Award 6',
    organization: 'LinkedIn',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/d11/6822c9d119f6d025575909.png',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:6587225648757121024',
  },
  {
    id: 'award-7',
    name: 'Award 7',
    organization: 'Exquisite Media',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/b88/6822c9b8854f0945111418.png',
    link: 'https://awards.exquisite-media.co.id/',
  },
  {
    id: 'award-8',
    name: 'Award 8',
    organization: 'LinkedIn',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/bd1/6822c9bd1a76a157898715.png',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:6577373552826245120',
  },
  {
    id: 'award-9',
    name: 'Award 9',
    organization: 'Organization',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/ac0/6822c9ac0d26e820328220.png',
    link: '#',
  },
  {
    id: 'award-10',
    name: 'Award 10',
    organization: 'LinkedIn',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/b48/6822c9b48b19d622450903.png',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:6564313739208863744/',
  },
  {
    id: 'award-11',
    name: 'TripAdvisor Review',
    organization: 'TripAdvisor',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/c19/6822c9c19fb13552132079.png',
    link: 'https://www.tripadvisor.co.id/Hotel_Review-g469404-d9595791-Reviews-Hotel_Indigo_Bali_Seminyak_Beach-Seminyak_Kuta_District_Bali.html',
  },
  {
    id: 'award-12',
    name: 'Destinasian Award',
    organization: 'Destinasian',
    year: 2023,
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/2c9/cab/6822c9cabceec488737627.png',
    link: 'https://www.destinasian.com/blog/news-briefs/rca2023',
  },
];

/**
 * Social Media Links
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'social-1',
    platform: 'facebook',
    url: 'https://www.facebook.com/HotelIndigoBali/',
    ariaLabel: 'Facebook',
  },
  {
    id: 'social-2',
    platform: 'instagram',
    url: 'https://www.instagram.com/hotelindigobali/',
    ariaLabel: 'Instagram',
  },
  {
    id: 'social-3',
    platform: 'twitter',
    url: 'https://twitter.com/hotelindigobali',
    ariaLabel: 'Twitter',
  },
  {
    id: 'social-4',
    platform: 'tripadvisor',
    url: 'https://www.tripadvisor.com/Hotel_Review-g469404-d9595791-Reviews-Hotel_Indigo_Bali_Seminyak_Beach-Seminyak_Kuta_District_Bali.html',
    ariaLabel: 'Tripadvisor',
  },
  {
    id: 'social-5',
    platform: 'youtube',
    url: 'https://www.youtube.com/channel/UCO7rAw9av92AWsTFyZSjbaQ',
    ariaLabel: 'Youtube',
  },
  {
    id: 'social-6',
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@hotelindigobaliseminyak',
    ariaLabel: 'Tiktok',
  },
  {
    id: 'social-7',
    platform: 'linkedin',
    url: 'https://www.linkedin.com/company/hotel-indigo-bali-seminyak-beach/',
    ariaLabel: 'Linkedin',
  },
];

/**
 * About IHG Links
 */
export const IHG_LINKS: FooterLink[] = [
  {
    id: 'ihg-1',
    label: 'About IHG',
    href: 'https://www.ihg.com/content/gb/en/about/brands',
    isExternal: true,
    target: '_blank',
  },
  {
    id: 'ihg-2',
    label: 'IHG Global Brands',
    href: 'https://www.ihg.com/content/us/en/about/brands',
    isExternal: true,
    target: '_blank',
  },
  {
    id: 'ihg-3',
    label: 'Explore Hotels',
    href: 'https://www.ihg.com/hotelindigo/destinations/us/en/explore',
    isExternal: true,
    target: '_blank',
  },
  {
    id: 'sitemap',
    label: 'Site Map',
    href: '/[locale]/sitemap',
  },
];

/**
 * Legal/Policy Links
 */
export const LEGAL_LINKS: FooterLink[] = [
  {
    id: 'legal-1',
    label: 'Term of Use',
    href: '/[locale]/term-of-use',
  },
  {
    id: 'legal-2',
    label: 'Privacy Statement',
    href: '/[locale]/privacy-statement',
  },
  {
    id: 'legal-3',
    label: 'Privacy Policy',
    href: '/[locale]/privacy-policy',
  },
  {
    id: 'legal-4',
    label: 'Cookie Usage',
    href: '/[locale]/cookie-usage',
  },
];

/**
 * Brand/Partner Logos
 */
export const BRAND_LOGOS: BrandLogo[] = [
  {
    id: 'brand-1',
    name: 'Six Senses',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa6/f18/67cfa6f185481771014777.webp',
    link: 'https://www.sixsenses.com/en',
    alt: 'Six Senses Hotel Partner',
  },
  {
    id: 'brand-2',
    name: 'Regent',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa8/90d/67cfa890d765a427843739.webp',
    link: 'https://www.ihg.com/regent/hotels/gb/en/reservation',
    alt: 'Regent Hotel Partner',
  },
  {
    id: 'brand-3',
    name: 'InterContinental',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/686/2ab/607/6862ab6072fde323197028.svg',
    link: 'https://www.ihg.com/intercontinental/hotels/gb/en/reservation',
    alt: 'InterContinental Hotel Partner',
  },
  {
    id: 'brand-4',
    name: 'Vignette Collection',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa9/0b3/67cfa90b33a5c205139178.webp',
    link: 'https://www.ihg.com/vignettecollection/hotels/gb/en/reservation',
    alt: 'Vignette Collection Hotel Partner',
  },
  {
    id: 'brand-5',
    name: 'Kimpton',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/686/2ab/988/6862ab988dd4a282144120.svg',
    link: 'https://www.ihg.com/kimptonhotels/hotels/us/en/reservation',
    alt: 'Kimpton Hotels Hotel Partner',
  },
  {
    id: 'brand-6',
    name: 'Hotel Indigo',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/050/6a3/6720506a3a527458395735.png',
    link: 'https://www.ihg.com/hotelindigo/hotels/gb/en/reservation',
    alt: 'Hotel Indigo Hotel Partner',
  },
  {
    id: 'brand-7',
    name: 'voco',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa9/b74/67cfa9b74d340662884909.webp',
    link: 'https://www.ihg.com/voco/hotels/gb/en/reservation',
    alt: 'voco Hotel Partner',
  },
  {
    id: 'brand-8',
    name: 'Ruby Hotels',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/686/20c/f9a/68620cf9a672e549223359.svg',
    link: 'https://www.ihg.com/content/us/en/ruby-hotels',
    alt: 'Ruby Hotels Hotel Partner',
  },
  {
    id: 'brand-9',
    name: 'Hualuxe',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/686/2ab/dc2/6862abdc2ce43796200625.svg',
    link: 'https://www.ihg.com/hualuxe/hotels/gb/en/reservation',
    alt: 'Hualuxe Hotel Partner',
  },
  {
    id: 'brand-10',
    name: 'Crowne Plaza',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/686/2ac/0c0/6862ac0c067fc545171902.svg',
    link: 'https://www.ihg.com/crowneplaza/hotels/gb/en/reservation',
    alt: 'Crowne Plaza Hotel Partner',
  },
  {
    id: 'brand-11',
    name: 'Iberostar Beachfront',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/faa/ade/67cfaaade7ba7381460887.webp',
    link: 'https://www.ihg.com/content/us/en/iberostar-beachfront-resorts',
    alt: 'Iberostar Beachfront Resorts Hotel Partner',
  },
  {
    id: 'brand-12',
    name: 'Even Hotels',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/faa/dbc/67cfaadbc0ca7689179629.webp',
    link: 'https://www.ihg.com/evenhotels/hotels/us/en/reservation',
    alt: 'Even Hotels Hotel Partner',
  },
  {
    id: 'brand-13',
    name: 'Holiday Inn Express',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fab/f6d/67cfabf6d63e1754671730.webp',
    link: 'https://www.ihg.com/holidayinnexpress/hotels/gb/en/reservation',
    alt: 'Holiday Inn Express Hotel Partner',
  },
  {
    id: 'brand-14',
    name: 'Holiday Inn',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fac/118/67cfac118d9e8181201438.webp',
    link: 'https://www.ihg.com/holidayinn/hotels/gb/en/reservation',
    alt: 'Holiday Inn Hotel Partner',
  },
  {
    id: 'brand-15',
    name: 'Garner Hotels',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fac/2fa/67cfac2fa4fea018022726.webp',
    link: 'https://www.ihg.com/garnerhotels',
    alt: 'Garner Hotels Hotel Partner',
  },
  {
    id: 'brand-16',
    name: 'Avid Hotels',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fac/652/67cfac6522810485189782.webp',
    link: 'https://www.ihg.com/avidhotels/hotels/gb/en/reservation',
    alt: 'Avid Hotels Hotel Partner',
  },
  {
    id: 'brand-17',
    name: 'At Well Suites',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fac/9f0/67cfac9f0d730474614449.webp',
    link: 'https://www.ihg.com/atwellsuites/hotels/gb/en/reservation',
    alt: 'At Well Suites Hotel Partner',
  },
  {
    id: 'brand-18',
    name: 'Staybridge',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fac/dce/67cfacdce17d1483281084.webp',
    link: 'https://www.ihg.com/staybridge/hotels/gb/en/reservation',
    alt: 'Staybridge Hotel Partner',
  },
  {
    id: 'brand-19',
    name: 'Holiday Inn Club Vacations',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fad/464/67cfad4648a55518290668.webp',
    link: 'https://www.ihg.com/holidayinnclubvacations/hotels/us/en/reservation',
    alt: 'Holiday Inn Club Vacations Hotel Partner',
  },
  {
    id: 'brand-20',
    name: 'Candlewood',
    url: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa6/970/67cfa69703e09984927522.webp',
    link: 'https://www.ihg.com/candlewood/hotels/us/en/reservation',
    alt: 'Candlewood Hotel Partner',
  },
];

/**
 * Hotel Contact Info
 */
export const HOTEL_CONTACT = {
  phone: '001 803 016 0061',
  phoneHref: 'tel:0018030160061',
  logo: '/expanded-hig-logo.png',
};

/**
 * IHG Rewards Images
 */
export const IHG_REWARDS = {
  one: 'https://seminyak.hotelindigo.com/_app/immutable/assets/ihg-rewards.Bx1zIjND.png',
  black: 'https://seminyak.hotelindigo.com/_app/immutable/assets/ihg-logo.BUGE7650.png',
  business:
    'https://seminyak.hotelindigo.com/_app/immutable/assets/ihg-business-rewards.BjR0WZW9.png',
};

/**
 * IHG Logo
 */
export const IHG_LOGO =
  'https://seminyak.hotelindigo.com/_app/immutable/assets/ihg-logo.BUGE7650.png';

/**
 * Google reCAPTCHA Site Key
 */
export const RECAPTCHA_SITE_KEY = '6Ld657UqAAAAAAauzOsJ2q5FDNcec3erBzXuZLSc';
