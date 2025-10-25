import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';
import { PageParams } from '@/app/lib/types';

const HERO_IMAGE = [
  {
    src: '	https://seminyak.hotelindigo.com/images/accommodation/hero-rooms.webp',
    alt: 'Hotel Indigo - Bali Seminyak Beach',
  },
];

export default async function HomePage({ params }: PageParams) {
  return (
    <>
      <HeroImage images={HERO_IMAGE} isAnimated />
      <PageTitle
        title="Wellness"
        subtitle="Hotel Indigo Bali Seminyak Beach offers an array of world-class facilities to ensure an unforgettable experience in the heart of Seminyak. From wellness and recreation to culinary indulgence, every detail is designed to create a seamless blend of luxury, comfort, and Balinese charm."
      />
    </>
  );
}
