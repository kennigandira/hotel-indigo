import { WellnessItem } from '@/app/lib/types'

export const DEFAULT_WELLNESS_ITEMS: WellnessItem[] = [
  {
    id: 'wellness-1',
    title: 'Activities',
    description:
      'Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak, we invite you to join the series of activities available daily within our resort and around the neighborhood.',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c3c/a66/682c3ca66d923300545049.webp',
    href: '/wellness/activities',
    alt: 'Activities',
  },
  {
    id: 'wellness-2',
    title: 'Sava Spa',
    description:
      'Crowned as The Best Spa in 5 star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of head to toe experience.',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8ed/205/6848ed2056c66246799458.webp',
    href: '/wellness/sava-spa',
    alt: 'Sava Spa',
  },
  {
    id: 'wellness-3',
    title: '24/7 Gym',
    description:
      'Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It\'s always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
    href: '/wellness/gym',
    alt: '24/7 Gym',
  },
]
