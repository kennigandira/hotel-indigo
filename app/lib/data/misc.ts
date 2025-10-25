import { Award, LocalAttraction, FAQ, ContactInfo, MapSectionData, SocialLink, BrandLogo } from '@/app/lib/types';

export const awards: Award[] = [
  {
    id: 'award-1',
    name: 'Best Spa in 5 Star Resort',
    organization: 'Indonesia Spa Association',
    year: 2024,
    image: '/images/awards/spa-award.png',
    category: 'Wellness',
  },
  {
    id: 'award-2',
    name: 'Top 10 Beachfront Hotels',
    organization: 'TravelAdvisor',
    year: 2024,
    image: '/images/awards/travel-award.png',
    category: 'Hospitality',
  },
  {
    id: 'award-3',
    name: 'Best Wedding Venue',
    organization: 'Bali Weddings Association',
    year: 2023,
    image: '/images/awards/wedding-award.png',
    category: 'Events',
  },
];

export const localAttractions: LocalAttraction[] = [
  {
    id: 'attraction-1',
    name: 'Seminyak Street',
    description: 'Boutiques and galleries showcasing local artistry',
    category: 'shopping',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/675/a4e/d55/675a4ed555faa152827532.webp',
    distance: '0.5 km',
    walkingTime: '10 minutes',
  },
  {
    id: 'attraction-2',
    name: 'Mesari Beach',
    description: 'Beautiful sandy beach perfect for swimming and relaxation',
    category: 'beach',
    image: '/images/attractions/mesari-beach.jpg',
    distance: '0.2 km',
    walkingTime: '5 minutes',
  },
  {
    id: 'attraction-3',
    name: 'Petitenget Temple',
    description: 'Historic temple showcasing Balinese spiritual culture',
    category: 'culture',
    image: '/images/attractions/petitenget-temple.jpg',
    distance: '1 km',
    walkingTime: '20 minutes',
  },
  {
    id: 'attraction-4',
    name: 'Seminyak Beach Club',
    description: 'Vibrant beach club with dining, music, and entertainment',
    category: 'entertainment',
    image: '/images/attractions/beach-club.jpg',
    distance: '0.3 km',
    walkingTime: '7 minutes',
  },
  {
    id: 'attraction-5',
    name: 'Waterbom Bali',
    description: 'Water park with slides and tropical gardens',
    category: 'recreation',
    image: '/images/attractions/waterbom.jpg',
    distance: '5 km',
    walkingTime: '15 minutes by car',
  },
];

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How much is parking at Hotel Indigo Bali Seminyak Beach?',
    answer: 'Complimentary parking is available at Hotel Indigo Bali Seminyak Beach for hotel guests.',
    category: 'facilities',
  },
  {
    id: 'faq-2',
    question: 'Can I cancel my booking at Hotel Indigo Bali Seminyak Beach for a full refund?',
    answer:
      'Cancellation policies vary by rate and booking platform. Please review your booking confirmation or contact our reservations team for specific details about your reservation.',
    category: 'booking',
  },
  {
    id: 'faq-3',
    question: 'Does Hotel Indigo Bali Seminyak Beach have a restaurant on site?',
    answer:
      'Yes, Hotel Indigo Bali Seminyak Beach features multiple dining venues including restaurants, cafes, and bars offering a variety of international and local cuisines.',
    category: 'dining',
  },
  {
    id: 'faq-4',
    question: 'What are the check-in and check-out times for Hotel Indigo Bali Seminyak Beach?',
    answer:
      'Check-in time is 3:00 PM and check-out time is 12:00 PM. Early check-in and late check-out may be available upon request and subject to availability.',
    category: 'booking',
  },
  {
    id: 'faq-5',
    question: 'Does Hotel Indigo Bali Seminyak Beach have a pool?',
    answer: 'Yes, Hotel Indigo Bali Seminyak Beach features beautiful pool facilities for guests to enjoy during their stay.',
    category: 'facilities',
  },
  {
    id: 'faq-6',
    question: 'Is there a fitness center at Hotel Indigo Bali Seminyak Beach?',
    answer:
      'Yes, the hotel offers a fully-equipped fitness center available 24/7 for guests to maintain their wellness routine.',
    category: 'facilities',
  },
  {
    id: 'faq-7',
    question: 'Does Hotel Indigo Bali Seminyak Beach offer free Wi-Fi?',
    answer: 'Yes, complimentary high-speed Wi-Fi is available throughout the hotel for all guests.',
    category: 'facilities',
  },
  {
    id: 'faq-8',
    question: 'Can I bring my pet to Hotel Indigo Bali Seminyak Beach?',
    answer: 'Please contact the hotel directly to inquire about our pet policy and any applicable fees or restrictions.',
    category: 'policies',
  },
  {
    id: 'faq-9',
    question: 'What is the Hotel Indigo Bali Seminyak Beach policy for children?',
    answer:
      'Children are welcome at Hotel Indigo Bali Seminyak Beach. For specific policies regarding age requirements, additional charges, or child-friendly amenities, please contact our reservations team.',
    category: 'children',
  },
];

export const contactInfo: ContactInfo = {
  email: 'hotelindigobali.reservations@ihg.com',
  phone: '+62-361-2099999',
  address: 'Jalan Camplung Tandung No. 10, Seminyak, Bali – 80361, Indonesia',
  mapEmbedUrl: 'https://maps.google.com/maps?q=hotel+indigo+seminyak&t=m&z=15',
  departments: [
    {
      name: 'Gathering & Events',
      contact: 'Levvin Winata',
      email: 'Levvin.Winata@ihg.com',
    },
    {
      name: 'Marketing & PR',
      contact: 'Ian Kusuma',
      email: 'Kusuma.Ian@ihg.com',
    },
    {
      name: 'Reservations',
      contact: 'Reservations Team',
      email: 'hotelindigobali.reservations@ihg.com',
    },
  ],
};

export const mapSectionData: MapSectionData = {
  mapImage: {
    avif: {
      src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.BUCVuAXu.avif',
      src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.CEPH4Xom.avif',
      src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.C3trn7C3.avif',
    },
    webp: {
      src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.BuZGuqbi.webp',
      src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.Ca6lbKSY.webp',
      src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.DALNV_W-.webp',
    },
    png: {
      src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.DEkNhJdb.png',
      src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.xnFk1Bsm.png',
      src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/map.DS9Bnebl.png',
    },
    alt: 'Hotel Indigo Bali Map Location',
  },
  address: 'Jl. Camplung Tanduk No. 10, Bali, 80361, Indonesia',
  phone: '+62-361-2099999',
  phoneHref: 'tel:623612099999',
  email: 'hotelindigobali.reservations@ihg.com',
  emailHref: 'mailto:hotelindigobali.reservations@ihg.com',
  checkInTime: '3PM',
  checkOutTime: '12PM',
  minimumAge: 18,
  shuttleService: {
    schedule: 'Daily at 11AM & 4PM',
    destination: 'Seminyak Village mall',
    times: ['11AM', '4PM'],
  },
  pdfLinks: [
    {
      label: 'Transportation / Airport Transfer Price List',
      url: '/pdf/transportation-price-2025-22-apr.pdf',
    },
    {
      label: 'International Airport Arrival Pick-up Information',
      url: '/images/arrival-flow.webp',
    },
  ],
  resortMapUrl: '/pdf/resort-map-2025.pdf',
};

// Social Media Links
export const socialMediaLinks: SocialLink[] = [
  {
    id: 'social-1',
    platform: 'facebook',
    url: 'https://www.facebook.com/HotelIndigoBaliSeminyak',
    ariaLabel: 'Follow us on Facebook',
  },
  {
    id: 'social-2',
    platform: 'instagram',
    url: 'https://www.instagram.com/hotelindigobaliseminyak/',
    ariaLabel: 'Follow us on Instagram',
  },
  {
    id: 'social-3',
    platform: 'twitter',
    url: 'https://twitter.com/HotelIndigoBali',
    ariaLabel: 'Follow us on Twitter',
  },
  {
    id: 'social-4',
    platform: 'tripadvisor',
    url: 'https://www.tripadvisor.com/Hotel_Review-g469404-d7107653-Reviews-Hotel_Indigo_Bali_Seminyak_Beach-Seminyak_Kuta_District_Bali.html',
    ariaLabel: 'Read our reviews on TripAdvisor',
  },
  {
    id: 'social-5',
    platform: 'youtube',
    url: 'https://www.youtube.com/@HotelIndigoBaliSeminyak',
    ariaLabel: 'Watch us on YouTube',
  },
  {
    id: 'social-6',
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@hotelindigobaliseminyak',
    ariaLabel: 'Follow us on TikTok',
  },
  {
    id: 'social-7',
    platform: 'linkedin',
    url: 'https://www.linkedin.com/company/hotel-indigo-bali-seminyak-beach/',
    ariaLabel: 'Connect with us on LinkedIn',
  },
];

// Brand Partner Logos (IHG Family)
export const brandPartners: BrandLogo[] = [
  {
    id: 'brand-1',
    name: 'Six Senses',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Six%20Senses.png',
    link: 'https://www.ihg.com/sixsenses/',
    alt: 'Six Senses Hotels Resorts Spas',
  },
  {
    id: 'brand-2',
    name: 'Regent',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Regent.png',
    link: 'https://www.ihg.com/regent/',
    alt: 'Regent Hotels & Resorts',
  },
  {
    id: 'brand-3',
    name: 'InterContinental',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/InterContinental.png',
    link: 'https://www.ihg.com/intercontinental/',
    alt: 'InterContinental Hotels & Resorts',
  },
  {
    id: 'brand-4',
    name: 'Kimpton',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Kimpton.png',
    link: 'https://www.ihg.com/kimptonhotels/',
    alt: 'Kimpton Hotels & Restaurants',
  },
  {
    id: 'brand-5',
    name: 'Hotel Indigo',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Hotel%20Indigo.png',
    link: 'https://www.ihg.com/hotelindigo/',
    alt: 'Hotel Indigo',
  },
  {
    id: 'brand-6',
    name: 'voco',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/voco.png',
    link: 'https://www.ihg.com/voco/',
    alt: 'voco Hotels',
  },
  {
    id: 'brand-7',
    name: 'Crowne Plaza',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Crowne%20Plaza.png',
    link: 'https://www.ihg.com/crowneplaza/',
    alt: 'Crowne Plaza Hotels & Resorts',
  },
  {
    id: 'brand-8',
    name: 'EVEN Hotels',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/EVEN%20Hotels.png',
    link: 'https://www.ihg.com/evenhotels/',
    alt: 'EVEN Hotels',
  },
  {
    id: 'brand-9',
    name: 'Holiday Inn',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Holiday%20Inn.png',
    link: 'https://www.ihg.com/holidayinn/',
    alt: 'Holiday Inn',
  },
  {
    id: 'brand-10',
    name: 'Holiday Inn Express',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Holiday%20Inn%20Express.png',
    link: 'https://www.ihg.com/holidayinnexpress/',
    alt: 'Holiday Inn Express',
  },
  {
    id: 'brand-11',
    name: 'Garner',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Garner.png',
    link: 'https://www.ihg.com/garner/',
    alt: 'Garner',
  },
  {
    id: 'brand-12',
    name: 'avid hotels',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/avid%20hotels.png',
    link: 'https://www.ihg.com/avidhotels/',
    alt: 'avid hotels',
  },
  {
    id: 'brand-13',
    name: 'Staybridge Suites',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Staybridge%20Suites.png',
    link: 'https://www.ihg.com/staybridge/',
    alt: 'Staybridge Suites',
  },
  {
    id: 'brand-14',
    name: 'Atwell Suites',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Atwell%20Suites.png',
    link: 'https://www.ihg.com/atwellsuites/',
    alt: 'Atwell Suites',
  },
  {
    id: 'brand-15',
    name: 'Candlewood Suites',
    url: 'https://www.ihg.com/content/dam/ibc/images/Brand/Logos/Candlewood%20Suites.png',
    link: 'https://www.ihg.com/candlewood/',
    alt: 'Candlewood Suites',
  },
];

// Import the types at the top if not already imported
