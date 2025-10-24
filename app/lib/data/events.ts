import { EventVenue } from '@/app/lib/types'

export const eventVenues: EventVenue[] = [
  {
    id: 'event-1',
    slug: 'wedding',
    name: 'Wedding Venues',
    type: 'wedding',
    capacity: 300,
    description: 'Make your weddings at Seminyak beachfront',
    longDescription:
      'Hotel Indigo Bali Seminyak offers picturesque wedding venues by the beach at our Pool Deck and an intimate atmosphere surrounded by lush greenery at our Secret Garden Pool.',
    features: [
      'Beachfront Ceremony',
      'Professional Event Team',
      'Customizable Packages',
      'Dedicated Wedding Coordinator',
    ],
    images: [
      '/images/events/wedding-1.jpg',
      '/images/events/wedding-2.jpg',
      '/images/events/wedding-3.jpg',
    ],
    subVenues: [
      {
        name: 'Pool Deck',
        capacity: 200,
        description: 'Picturesque sunset wedding by the beach',
      },
      {
        name: 'Secret Garden Pool',
        capacity: 150,
        description: 'Intimate atmosphere surrounded by lush greenery',
      },
    ],
    packages: [
      {
        id: 'wedding-pkg-1',
        name: 'Garden Wedding Package',
        description: 'Intimate garden setting for up to 100 guests',
        capacity: 100,
        price: 5000,
        features: [
          'Venue Rental',
          'Catering (50 pax)',
          'Decoration',
          'Photography (6 hours)',
        ],
      },
      {
        id: 'wedding-pkg-2',
        name: 'Beachfront Premium Package',
        description: 'Luxurious beachfront ceremony and reception',
        capacity: 200,
        price: 10000,
        features: [
          'Venue Rental',
          'Full Day Catering',
          'Professional Decoration',
          'Photography & Videography',
          'Wedding Coordinator',
        ],
      },
    ],
  },
  {
    id: 'event-2',
    slug: 'meeting',
    name: 'Meeting Rooms',
    type: 'meeting',
    capacity: 120,
    squareFeet: 5000,
    description: 'Professional meeting spaces for corporate events',
    longDescription: 'Hotel Indigo Bali Seminyak offers flexible meeting spaces suitable for conferences, seminars, and corporate gatherings with state-of-the-art facilities.',
    features: [
      'High-speed WiFi',
      'Audio-Visual Equipment',
      'Flexible Layouts',
      'Catering Services',
    ],
    images: [
      '/images/events/meeting-1.jpg',
      '/images/events/meeting-2.jpg',
    ],
    subVenues: [
      {
        name: 'Kama Veda',
        capacity: 100,
        description: 'Pillarless meeting room with neighborhood design',
      },
      {
        name: 'Naya',
        capacity: 50,
        description: 'Breakout and pre-function space',
      },
      {
        name: 'Saka',
        capacity: 12,
        description: 'Intimate boardroom for smaller groups',
      },
    ],
    packages: [
      {
        id: 'meeting-pkg-1',
        name: 'Half Day Meeting Package',
        description: 'Essential meeting room and coffee breaks',
        capacity: 50,
        price: 800,
        features: [
          'Venue Rental (4 hours)',
          'WiFi & Audio-Visual',
          'Coffee & Tea Service',
          'Basic Setup',
        ],
      },
      {
        id: 'meeting-pkg-2',
        name: 'Full Day Conference Package',
        description: 'Complete conference setup with catering',
        capacity: 120,
        price: 2500,
        features: [
          'Venue Rental (Full Day)',
          'WiFi & Full A/V',
          'Breakfast, Lunch & Coffee Breaks',
          'Dedicated Staff Support',
        ],
      },
    ],
  },
]
