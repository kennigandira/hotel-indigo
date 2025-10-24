import { Award, LocalAttraction, FAQ, ContactInfo, MapSectionData } from '@/app/lib/types';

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
    question: 'Is parking available at the hotel?',
    answer: 'Yes, complimentary parking is provided for all hotel guests.',
    category: 'facilities',
  },
  {
    id: 'faq-2',
    question: 'What is the cancellation policy?',
    answer:
      'Cancellations made 48 hours before check-in are eligible for a full refund. Cancellations within 48 hours may incur charges.',
    category: 'booking',
  },
  {
    id: 'faq-3',
    question: 'Does the hotel have on-site dining options?',
    answer:
      'Yes, we offer 8 dining venues including restaurants, cafes, and bars catering to various cuisines and preferences.',
    category: 'dining',
  },
  {
    id: 'faq-4',
    question: 'What are the check-in and check-out times?',
    answer:
      'Standard check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out can be arranged based on availability.',
    category: 'booking',
  },
  {
    id: 'faq-5',
    question: 'Is the pool available for all guests?',
    answer: 'Yes, our pools are available for all hotel guests during designated operating hours.',
    category: 'facilities',
  },
  {
    id: 'faq-6',
    question: 'Does the hotel have fitness facilities?',
    answer:
      'Yes, we operate a 24/7 gym with state-of-the-art equipment and personal training services.',
    category: 'facilities',
  },
  {
    id: 'faq-7',
    question: 'Is WiFi available throughout the property?',
    answer: 'Yes, high-speed WiFi is complimentary for all guests throughout the hotel.',
    category: 'facilities',
  },
  {
    id: 'faq-8',
    question: 'Are pets allowed at the hotel?',
    answer: 'We welcome well-behaved pets with prior notification. Additional fees may apply.',
    category: 'policies',
  },
  {
    id: 'faq-9',
    question: 'Is there a special program for children?',
    answer:
      'Yes, we offer kid-friendly amenities and special activities. Please inquire at the front desk for details.',
    category: 'children',
  },
  {
    id: 'faq-10',
    question: 'How do I book spa services?',
    answer:
      'Spa services can be booked through the front desk, our website, or by calling Sava Spa directly.',
    category: 'wellness',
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
