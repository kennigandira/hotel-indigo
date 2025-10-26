import { WellnessItem } from '@/app/lib/types'

// Wellness image URLs
const WELLNESS_ACTIVITIES_IMAGE_URL = 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c3c/a66/682c3ca66d923300545049.webp';
const WELLNESS_SAVA_SPA_IMAGE_URL = 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8ed/205/6848ed2056c66246799458.webp';
const WELLNESS_GYM_IMAGE_URL = 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp';

// Wellness descriptions
const WELLNESS_ACTIVITIES_DESCRIPTION = 'Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak, we invite you to join the series of activities available daily within our resort and around the neighborhood.';
const WELLNESS_SAVA_SPA_DESCRIPTION = 'Crowned as The Best Spa in 5 star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of head to toe experience.';
const WELLNESS_GYM_DESCRIPTION = 'Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It\'s always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.';

export const DEFAULT_WELLNESS_ITEMS: WellnessItem[] = [
  {
    id: 'wellness-1',
    title: 'Activities',
    description: WELLNESS_ACTIVITIES_DESCRIPTION,
    image: WELLNESS_ACTIVITIES_IMAGE_URL,
    href: '/wellness/activities',
    alt: 'Activities',
  },
  {
    id: 'wellness-2',
    title: 'Sava Spa',
    description: WELLNESS_SAVA_SPA_DESCRIPTION,
    image: WELLNESS_SAVA_SPA_IMAGE_URL,
    href: '/wellness/sava-spa',
    alt: 'Sava Spa',
  },
  {
    id: 'wellness-3',
    title: '24/7 Gym',
    description: WELLNESS_GYM_DESCRIPTION,
    image: WELLNESS_GYM_IMAGE_URL,
    href: '/wellness/gym',
    alt: '24/7 Gym',
  },
]
