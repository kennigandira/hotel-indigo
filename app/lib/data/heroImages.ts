import type { HeroImageSlide } from '@/app/lib/types';

/**
 * Hero Image Slides for Hotel Indigo Bali
 * Seminyak Beach Front collection
 */
export const HERO_SLIDES_SEMINYAK: HeroImageSlide[] = [
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/675/951/99b/67595199b1c89946097207.webp',
    alt: 'Hotel Indigo Bali - Seminyak Beach Front View',
    subtitle: 'Boutique Hotel Steps From',
    title: 'Seminyak Beach Front',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/675/951/abe/675951abe3617059385323.webp',
    alt: 'Hotel Indigo Bali - Boutique Hotel Seminyak',
    subtitle: 'Boutique Hotel Steps From',
    title: 'Seminyak Beach Front',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/675/951/985/6759519854840212676307.webp',
    alt: 'Hotel Indigo Bali - Luxury Beachfront Resort',
    subtitle: 'Boutique Hotel Steps From',
    title: 'Seminyak Beach Front',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/67c/fa1/6f0/67cfa16f0e700616124296.webp',
    alt: 'Hotel Indigo Bali - Seminyak Beach Accommodation',
    subtitle: 'Boutique Hotel Steps From',
    title: 'Seminyak Beach Front',
  },
];

/**
 * Default hero image fallback
 */
export const DEFAULT_HERO_SLIDE: HeroImageSlide = {
  src: '/images/default-hero-image.webp',
  alt: 'Hotel Indigo Bali',
};

/**
 * Hero video - Intro video for Hotel Indigo Bali Seminyak
 */
export const HERO_VIDEO_SEMINYAK = 'https://seminyak.hotelindigo.com/videos/intro-video-hd.webm';

/**
 * Video poster/thumbnail image
 */
export const HERO_VIDEO_POSTER_SEMINYAK =
  'https://seminyak.hotelindigo.com/images/thumbnail-vid.webp';

/**
 * Get hero slides by collection name
 */
export function getHeroSlides(collection: 'seminyak' = 'seminyak'): HeroImageSlide[] {
  switch (collection) {
    case 'seminyak':
      return HERO_SLIDES_SEMINYAK;
    default:
      return HERO_SLIDES_SEMINYAK;
  }
}
