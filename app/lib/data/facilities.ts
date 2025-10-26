import { Facility } from '@/app/lib/types';

const SPA_APPOINTMENT_URL = 'https://ap.spatime.com/hibsb361/34467369/home';
const SPA_MENU_URL =
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/aca/c44/684acac44aca5330742726.pdf';
const ACTIVITIES_SCHEDULE_PDF_URL =
  'https://seminyak.hotelindigo.com/cms/storage/app/media/Wellness-Activities/Resort-Activities-September-2025_A4.webp';

export const facilities: Facility[] = [
  {
    id: 'facility-1',
    slug: 'sava-spa',
    name: 'Sava Spa',
    type: 'spa',
    description:
      'Crowned as The Best Spa in 5 star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of head to toe experience.',
    longDescription: `Crowned as the Best Spa in a 5-star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of a head-to-toe experience. We provide a complete menu of pampering treatments designed for deep relaxation, combining modern holistic natural healing with traditional local wisdom. Our exquisite body care collection, local herbs, Balinese rice, and fresh sea salt offer therapeutic benefits that make a trip to Sava Spa a transformational experience.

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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8f2/d89/6848f2d8923c2488561179.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8f2/ec0/6848f2ec0612f596839345.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8f2/ffd/6848f2ffdf492790813120.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/ac2/682bfaac21152550826911.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/d35/682bfad35d9d4278646212.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/ae3/682bfaae3d136923301018.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/af5/682bfaaf5cd8d649272296.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/af4/682bfaaf40725076199022.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/afc/682bfaafcc56e559567265.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/afd/682bfaafd2185341223517.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b16/682bfab16ad9b882868200.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b1b/682bfab1bae8d201827255.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b36/682bfab362e48677608524.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b26/682bfab2644c5466050271.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b2c/682bfab2c9103278054685.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b4e/682bfab4e1740947582616.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b45/682bfab45e332541526788.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b53/682bfab536c2a889616135.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b5b/682bfab5bfada452024781.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b5c/682bfab5c9aa6163055937.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b66/682bfab66c285360786849.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/b67/682bfab6725a2193135440.webp',
    ],
    features: [
      {
        id: 'sf1',
        name: '6 couples massage rooms (with showers; one includes bath)',
        icon: 'room',
      },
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
      {
        id: 'sf10',
        name: 'Treatment menu with pricing (10% service charge + 16.5% tax)',
        icon: 'menu',
      },
    ],
    bookingUrl: SPA_APPOINTMENT_URL,
    menuUrl: SPA_MENU_URL,
    heroImage: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8ed/205/6848ed2056c66246799458.webp',
      alt: 'Hotel Indigo - Bali Seminyak Beach',
      title: 'RESTORE YOUR NATURAL BALANCE',
      subtitle: 'HEALTH & WELLNESS',
    },
  },
  {
    id: 'facility-2',
    slug: 'gym',
    name: '24/7 Gym',
    type: 'gym',
    description:
      'Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It’s always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.',
    longDescription: `Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It's always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.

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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1a9/682c221a9b5a8333062723.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1b0/682c221b04c4d300385295.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1bd/682c221bd408d626972561.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1bf/682c221bf1803224055374.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1ee/682c221eeed45786345095.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1f2/682c221f2a351101928977.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/282/682c222822634229770329.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/282/682c222825fdf100672191.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/291/682c2229115bd295505911.webp',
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
    heroImage: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
      alt: 'Hotel Indigo - Bali Seminyak Beach',
      title: 'GET YOUR SWEAT ON!',
      subtitle: 'HEALTH & WELLNESS',
    },
  },
  {
    id: 'facility-3',
    slug: 'activities',
    name: 'Activities',
    type: 'activities',
    description:
      'Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak, we invite you to join the series of activities available daily within our resort and around the neighborhood.',
    longDescription: `Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak, we invite you to join the series of activities available daily within our resort and around the neighborhood.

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
    images: [],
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
      {
        name: 'Ice Bath',
        isFree: true,
        venue: 'Sava Spa',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Qi Gong',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Mocktail Class',
        isFree: true,
        venue: 'Tree Bar',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Muay Thai Class',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Aqua Pilates',
        isFree: true,
        venue: 'Main Pool',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Balinese Dress Up',
        isFree: true,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Croquet Games',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Cookies & Cupcake Decoration',
        isFree: true,
        venue: 'Tree Bar',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Dart Play',
        isFree: true,
        venue: 'Tree Bar',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Endek Painting',
        isFree: true,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Mandala & Art Creation',
        isFree: true,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Mat Pilates',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Neighborhood Bicycle',
        isFree: true,
        venue: 'Main Entrance',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Paper Mask Coloring',
        isFree: true,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Pizza Making Class',
        isFree: true,
        venue: 'Me Space',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Strength & Conditioning',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Stretching Class',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Tai Chi',
        isFree: true,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },

      // Paid Activities
      {
        name: 'Breathwork & Sound Healing',
        price: 100000,
        isFree: false,
        venue: 'Sava Spa',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a4d/ecc/685a4decccd6d419890415.webp',
      },
      {
        name: 'Prana Yoga Healing',
        price: 125000,
        isFree: false,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Surya Hatta Yoga',
        price: 125000,
        isFree: false,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Vinyasa Yoga',
        price: 125000,
        isFree: false,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Yin Yoga & Meditation',
        price: 125000,
        isFree: false,
        venue: 'Main Grass Area',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Cooking Class',
        price: 725000,
        isFree: false,
        venue: 'Me Space',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'DIY Cocktail',
        price: 175000,
        isFree: false,
        venue: 'Tree Bar',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Latte Art',
        price: 250000,
        isFree: false,
        venue: 'Tree Bar',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Balinese Dance',
        price: 250000,
        isFree: false,
        venue: 'Villa Garden',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Pottery Play',
        price: 480000,
        isFree: false,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Sculpture Air Dry Clay',
        price: 425000,
        isFree: false,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Tarot Reading',
        price: 425000,
        isFree: false,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Palm Lines Mystery',
        price: 480000,
        isFree: false,
        venue: 'Neighborhood Gallery',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
      {
        name: 'Crystal Quantum Healing',
        price: 960000,
        isFree: false,
        venue: 'Sava Spa',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
      },
    ],
    heroImage: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c3c/a66/682c3ca66d923300545049.webp',
      alt: 'Hotel Indigo - Bali Seminyak Beach',
      title: 'Vibrant Neighborhood Activities',
      subtitle: 'HEALTH & WELLNESS',
    },
  },
];

export { ACTIVITIES_SCHEDULE_PDF_URL };
