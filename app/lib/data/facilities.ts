import { Facility } from '@/app/lib/types'

const SPA_APPOINTMENT_URL = 'https://ap.spatime.com/hibsb361/34467369/home'
const SPA_MENU_URL = 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/aca/c44/684acac44aca5330742726.pdf'

export const facilities: Facility[] = [
  {
    id: 'facility-1',
    slug: 'sava-spa',
    name: 'Sava Spa',
    type: 'spa',
    description: 'Crowned as the Best Spa in a 5-star Resort in Indonesia',
    longDescription:
      `Crowned as the Best Spa in a 5-star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of a head-to-toe experience. We provide a complete menu of pampering treatments designed for deep relaxation, combining modern holistic natural healing with traditional local wisdom. Our exquisite body care collection, local herbs, Balinese rice, and fresh sea salt offer therapeutic benefits that make a trip to Sava Spa a transformational experience.

Situated under a Zen pool inspired by Balinese age-old subak irrigation systems, Sava Spa features six couples' massage rooms—each with a shower facility and one with a bath—along with four treatment rooms for singles and a dedicated reflexology room. Our manicure and pedicure parlor has four pedicure stations, two manicure tables, and features designs resembling a vintage apothecary. We only use natural nail treatment products with top-of-the-line O.P.I nail lacquers. Sava Spa also includes two lounge areas, one for pre-treatment and one for post-treatment.

Well-trained in various methods, from traditional Balinese massage to Thai massage, acupressure, and more, our spa team's holistic approach includes meditation and chakra application in their treatments, along with developing their own massage oils and scrubs incorporating all-natural and locally-sourced ingredients. All our spa services are performed by our magnificent award-winning spa team, which has been recognized as the Best Junior Spa Therapist and Best Spa Receptionist in Indonesia, undoubtedly making it the best spa in Seminyak.`,
    operating24_7: false,
    operatingHours: {
      open: '09:00',
      close: '21:00',
    },
    services: [
      'Traditional Balinese Massage',
      'Thai Massage',
      'Acupressure',
      'Body Scrubs with Local Herbs and Balinese Rice',
      'Aromatherapy Treatments',
      'Reflexology Services',
      'Manicure & Pedicure (O.P.I Products)',
      'Hair Salon Services',
      'Custom Massage Oils and Scrubs',
      'Festive Bliss Ritual (30-min body scrub, 60-min massage, 30-min facial)',
      'Meditation & Chakra Application',
    ],
    equipment: [],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad0/b47/684ad0b47cc24145629362.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad1/065/684ad1065c2e8422968738.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad1/4a1/684ad14a12a82453936698.webp',
    ],
    features: [
      { id: 'sf1', name: '6 couples massage rooms (with showers; one includes bath)', icon: 'room' },
      { id: 'sf2', name: '4 single treatment rooms', icon: 'room' },
      { id: 'sf3', name: 'Dedicated reflexology room', icon: 'room' },
      {
        id: 'sf4',
        name: 'Manicure/pedicure parlor (4 pedicure stations, 2 manicure tables)',
        icon: 'nails',
      },
      { id: 'sf5', name: 'Hair Salon', icon: 'salon' },
      { id: 'sf6', name: 'Pre- and post-treatment lounge areas', icon: 'lounge' },
      {
        id: 'sf7',
        name: 'Located beneath Zen pool inspired by Balinese subak irrigation systems',
        icon: 'location',
      },
      {
        id: 'sf8',
        name: 'Award-winning: Best Spa in 5-Star Resort, Best Junior Spa Therapist, Best Spa Receptionist in Indonesia',
        icon: 'award',
      },
      { id: 'sf9', name: 'SpaTime online booking system', icon: 'booking' },
      { id: 'sf10', name: 'Treatment menu with pricing (10% service charge + 16.5% tax)', icon: 'menu' },
    ],
    bookingUrl: SPA_APPOINTMENT_URL,
    menuUrl: SPA_MENU_URL,
  },
  {
    id: 'facility-2',
    slug: 'gym',
    name: '24/7 Gym',
    type: 'gym',
    description: 'State-of-the-art fitness center open around the clock',
    longDescription:
      `Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It's always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.

We also provide dedicated space for yoga or balance activities, feel free to consult with our fitness attendants for space availability.

Check out daily resort activities and mind & body private session for guided wellness activities.`,
    operating24_7: true,
    services: [
      'TRX Suspension Training',
      'Cardio Equipment',
      'Strength Training',
      'Free Weights',
      'Martial Arts Training',
      'Yoga and Balance Activities',
      'Fitness Attendant Consultations',
      'Private Mind and Body Sessions',
      'Daily Resort-wide Wellness Activities',
    ],
    equipment: [
      'TRX Suspension Training Apparatus',
      'Treadmills',
      'Elliptical Machines',
      'Stationary Bikes',
      'Weight Machines',
      'Free Weights & Dumbbells',
      'Martial Arts Bag',
      'Yoga Mats',
      'Resistance Bands',
      'Balance Equipment',
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad6/0ae/684ad60aea0eb056825732.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad6/520/684ad65206fe0064959686.webp',
    ],
    features: [
      { id: 'gf1', name: '24-hour access', icon: 'clock' },
      { id: 'gf2', name: 'State-of-the-art cardio equipment', icon: 'cardio' },
      { id: 'gf3', name: 'TRX suspension training system', icon: 'trx' },
      { id: 'gf4', name: 'Free weights area', icon: 'weights' },
      { id: 'gf5', name: 'Martial arts bag and dedicated floor zone', icon: 'martial-arts' },
      { id: 'gf6', name: 'Dedicated yoga and balance space', icon: 'yoga' },
      { id: 'gf7', name: 'Spacious personal workout areas', icon: 'space' },
      { id: 'gf8', name: 'Complimentary towels and water', icon: 'amenities' },
      { id: 'gf9', name: 'Air-conditioned facility', icon: 'ac' },
      { id: 'gf10', name: 'Fitness attendant consultations available', icon: 'consultation' },
    ],
  },
  {
    id: 'facility-3',
    slug: 'activities',
    name: 'Activities',
    type: 'activities',
    description: 'Curated wellness and vibrant activities inspired by Seminyak',
    longDescription:
      `Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak, we invite you to join the series of activities available daily within our resort and around the neighborhood.

From a Balinese inspired cultural art activities, a private mind and body session guided by professional practitioners, to the fun and engaging daily resort activities, we have you covered be it for an adult, kids or family.

Find out more information on the activities, schedule and venues on the below link.`,
    operating24_7: false,
    operatingHours: {
      open: '07:00',
      close: '23:00',
    },
    services: [
      'Mind & Body Private Sessions',
      'Daily Resort Activities',
      'Neighborhood Art & Culture Experiences',
      'Yoga and Wellness Classes',
      'Culinary Experiences',
      'Creative Workshops',
      'Cultural Immersion Programs',
    ],
    equipment: [],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
    ],
    features: [
      { id: 'af1', name: 'Professional-led wellness sessions', icon: 'wellness' },
      { id: 'af2', name: 'Balinese cultural experiences', icon: 'culture' },
      { id: 'af3', name: 'Daily resort-wide activities', icon: 'activities' },
      { id: 'af4', name: 'Family-friendly programming', icon: 'family' },
      { id: 'af5', name: 'Adult-only wellness classes', icon: 'adult' },
      { id: 'af6', name: 'Culinary workshops and classes', icon: 'cooking' },
      { id: 'af7', name: 'Creative arts and crafts', icon: 'art' },
      { id: 'af8', name: 'Mind-body healing sessions', icon: 'healing' },
    ],
    activities: [
      // Free Activities
      { name: 'Ice Bath', isFree: true, venue: 'Sava Spa' },
      { name: 'Qi Gong', isFree: true, venue: 'Main Grass Area' },
      { name: 'Mocktail Class', isFree: true, venue: 'Tree Bar' },
      { name: 'Muay Thai Class', isFree: true, venue: 'Main Grass Area' },
      { name: 'Aqua Pilates', isFree: true, venue: 'Main Pool' },
      { name: 'Balinese Dress Up', isFree: true, venue: 'Neighborhood Gallery' },
      { name: 'Croquet Games', isFree: true, venue: 'Main Grass Area' },
      { name: 'Cookies & Cupcake Decoration', isFree: true, venue: 'Tree Bar' },
      { name: 'Dart Play', isFree: true, venue: 'Tree Bar' },
      { name: 'Endek Painting', isFree: true, venue: 'Neighborhood Gallery' },
      { name: 'Mandala & Art Creation', isFree: true, venue: 'Neighborhood Gallery' },
      { name: 'Mat Pilates', isFree: true, venue: 'Main Grass Area' },
      { name: 'Neighborhood Bicycle', isFree: true, venue: 'Main Entrance' },
      { name: 'Paper Mask Coloring', isFree: true, venue: 'Neighborhood Gallery' },
      { name: 'Pizza Making Class', isFree: true, venue: 'Me Space' },
      { name: 'Strength & Conditioning', isFree: true, venue: 'Main Grass Area' },
      { name: 'Stretching Class', isFree: true, venue: 'Main Grass Area' },
      { name: 'Tai Chi', isFree: true, venue: 'Main Grass Area' },

      // Paid Activities
      { name: 'Breathwork & Sound Healing', price: 100000, isFree: false, venue: 'Main Grass Area' },
      { name: 'Prana Yoga Healing', price: 125000, isFree: false, venue: 'Main Grass Area' },
      { name: 'Surya Hatta Yoga', price: 125000, isFree: false, venue: 'Main Grass Area' },
      { name: 'Vinyasa Yoga', price: 125000, isFree: false, venue: 'Main Grass Area' },
      { name: 'Yin Yoga & Meditation', price: 125000, isFree: false, venue: 'Main Grass Area' },
      { name: 'Cooking Class', price: 725000, isFree: false, venue: 'Me Space' },
      { name: 'DIY Cocktail', price: 175000, isFree: false, venue: 'Tree Bar' },
      { name: 'Latte Art', price: 250000, isFree: false, venue: 'Tree Bar' },
      { name: 'Balinese Dance', price: 250000, isFree: false, venue: 'Villa Garden' },
      { name: 'Pottery Play', price: 480000, isFree: false, venue: 'Neighborhood Gallery' },
      { name: 'Sculpture Air Dry Clay', price: 425000, isFree: false, venue: 'Neighborhood Gallery' },
      { name: 'Tarot Reading', price: 425000, isFree: false, venue: 'Neighborhood Gallery' },
      { name: 'Palm Lines Mystery', price: 480000, isFree: false, venue: 'Neighborhood Gallery' },
      { name: 'Crystal Quantum Healing', price: 960000, isFree: false, venue: 'Sava Spa' },
    ],
  },
]
