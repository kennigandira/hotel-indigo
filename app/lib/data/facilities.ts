import { Facility } from '@/app/lib/types'

export const facilities: Facility[] = [
  {
    id: 'facility-1',
    slug: 'sava-spa',
    name: 'Sava Spa',
    type: 'spa',
    description: 'Crowned as The Best Spa in 5 star Resort in Indonesia',
    longDescription:
      'Sava Spa offers head-to-toe wellness experiences featuring both traditional and modern treatments. Our expert therapists provide personalized spa services in a serene setting.',
    operating24_7: false,
    operatingHours: {
      open: '09:00',
      close: '22:00',
    },
    services: [
      'Traditional Balinese Massage',
      'Swedish Massage',
      'Hot Stone Therapy',
      'Facial Treatments',
      'Body Scrubs',
      'Hair Salon Services',
    ],
    images: [
      '/images/wellness/sava-spa-1.jpg',
      '/images/wellness/sava-spa-2.jpg',
      '/images/wellness/sava-spa-3.jpg',
    ],
    features: [
      { id: 'f1', name: 'Private Treatment Rooms', icon: 'room' },
      { id: 'f2', name: 'Aromatherapy', icon: 'aroma' },
      { id: 'f3', name: 'Wellness Consultation', icon: 'consultation' },
      { id: 'f4', name: 'Couple Treatments', icon: 'couple' },
    ],
  },
  {
    id: 'facility-2',
    slug: 'health-club',
    name: '24/7 Gym',
    type: 'gym',
    description: 'State-of-the-art fitness facilities available around the clock',
    longDescription:
      'Our 24/7 Gym features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone.',
    operating24_7: true,
    services: ['Personal Training', 'Group Classes', 'Yoga', 'Martial Arts'],
    equipment: [
      'TRX Suspension Training',
      'Free Weights',
      'Cardio Equipment',
      'Strength Training Machines',
      'Martial Arts Equipment',
    ],
    images: ['/images/wellness/gym-1.jpg', '/images/wellness/gym-2.jpg'],
    features: [
      { id: 'f1', name: 'Personal Training', icon: 'trainer' },
      { id: 'f2', name: 'Locker Facilities', icon: 'locker' },
      { id: 'f3', name: 'Towel Service', icon: 'towel' },
      { id: 'f4', name: 'Showers', icon: 'shower' },
    ],
  },
  {
    id: 'facility-3',
    slug: 'secret-garden-pool',
    name: 'Secret Garden Pool',
    type: 'pool',
    description: 'Intimate pool surrounded by lush greenery',
    longDescription:
      'The Secret Garden Pool offers a serene swimming experience surrounded by verdant landscapes and tropical ambiance.',
    operating24_7: false,
    operatingHours: {
      open: '06:00',
      close: '22:00',
    },
    services: ['Swimming', 'Relaxation', 'Sunbathing'],
    images: ['/images/wellness/pool-1.jpg'],
    features: [
      { id: 'f1', name: 'Heated Pool', icon: 'pool' },
      { id: 'f2', name: 'Cabanas', icon: 'cabana' },
      { id: 'f3', name: 'Poolside Bar', icon: 'bar' },
      { id: 'f4', name: 'Loungers', icon: 'lounger' },
    ],
  },
]
