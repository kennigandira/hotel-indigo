import { GalleryCategory } from '@/app/lib/types'

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'gallery-overview',
    name: 'Overview',
    slug: 'overview',
    images: [
      {
        id: 'img-1',
        url: '/images/gallery/overview-1.jpg',
        alt: 'Hotel exterior view',
        category: 'overview',
        title: 'Beachfront View',
        description: 'Beautiful beachfront property of Hotel Indigo Bali Seminyak',
      },
      {
        id: 'img-2',
        url: '/images/gallery/overview-2.jpg',
        alt: 'Lobby area',
        category: 'overview',
        title: 'Elegant Lobby',
      },
      {
        id: 'img-3',
        url: '/images/gallery/overview-3.jpg',
        alt: 'Garden landscape',
        category: 'overview',
        title: 'Lush Gardens',
      },
    ],
  },
  {
    id: 'gallery-rooms',
    name: 'Room & Villa',
    slug: 'room-villa',
    images: [
      {
        id: 'img-4',
        url: '/images/gallery/room-1.jpg',
        alt: 'Standard room interior',
        category: 'room',
        title: 'Standard Room',
      },
      {
        id: 'img-5',
        url: '/images/gallery/room-2.jpg',
        alt: 'Suite living area',
        category: 'room',
        title: 'Suite Living Space',
      },
      {
        id: 'img-6',
        url: '/images/gallery/villa-1.jpg',
        alt: 'Villa with private pool',
        category: 'villa',
        title: 'Villa with Private Pool',
      },
    ],
  },
  {
    id: 'gallery-wedding',
    name: 'Wedding',
    slug: 'wedding',
    images: [
      {
        id: 'img-7',
        url: '/images/gallery/wedding-1.jpg',
        alt: 'Wedding ceremony setup',
        category: 'wedding',
        title: 'Beachfront Ceremony',
      },
      {
        id: 'img-8',
        url: '/images/gallery/wedding-2.jpg',
        alt: 'Reception area',
        category: 'wedding',
        title: 'Reception Setup',
      },
      {
        id: 'img-9',
        url: '/images/gallery/wedding-3.jpg',
        alt: 'Garden wedding setup',
        category: 'wedding',
        title: 'Garden Wedding',
      },
    ],
  },
  {
    id: 'gallery-spa',
    name: 'Sava Spa',
    slug: 'sava-spa',
    images: [
      {
        id: 'img-10',
        url: '/images/gallery/spa-1.jpg',
        alt: 'Spa treatment room',
        category: 'spa',
        title: 'Treatment Room',
      },
      {
        id: 'img-11',
        url: '/images/gallery/spa-2.jpg',
        alt: 'Spa relaxation area',
        category: 'spa',
        title: 'Relaxation Area',
      },
    ],
  },
  {
    id: 'gallery-pool',
    name: 'Secret Garden Pool',
    slug: 'secret-garden-pool',
    images: [
      {
        id: 'img-12',
        url: '/images/gallery/pool-1.jpg',
        alt: 'Pool with garden view',
        category: 'pool',
        title: 'Serene Pool Area',
      },
      {
        id: 'img-13',
        url: '/images/gallery/pool-2.jpg',
        alt: 'Pool lounge area',
        category: 'pool',
        title: 'Pool Lounging',
      },
    ],
  },
  {
    id: 'gallery-dining',
    name: 'Breakfast Club Seminyak',
    slug: 'breakfast-club',
    images: [
      {
        id: 'img-14',
        url: '/images/gallery/dining-1.jpg',
        alt: 'Restaurant interior',
        category: 'dining',
        title: 'Dining Area',
      },
      {
        id: 'img-15',
        url: '/images/gallery/dining-2.jpg',
        alt: 'Food presentation',
        category: 'dining',
        title: 'Gourmet Dishes',
      },
    ],
  },
]
