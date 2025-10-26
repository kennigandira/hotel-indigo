import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';
import { ImageAndContent } from '@/app/components/ImageAndContent';
import { facilities } from '@/app/lib/data/facilities';
import { PageParams } from '@/app/lib/types';
import Link from 'next/link';
import Button from '@/app/components/Button';

const HERO_IMAGE = [
  {
    src: 'https://seminyak.hotelindigo.com/images/facilities/sava-spa-2.webp',
    alt: 'Hotel Indigo - Bali Seminyak Beach',
  },
];

const IMAGE_POSITIONS = ['left', 'right', 'left'] as const;
const ROUNDED_CORNERS = ['top-right', 'top-left', 'top-right'] as const;

const FACILITY_IMAGES = [
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/bfa/af5/682bfaaf5cd8d649272296.webp',
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/1a9/682c221a9b5a8333062723.webp',
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c3c/bf8/682c3cbf821b8670392449.webp',
];

export default async function HomePage({ params }: PageParams) {
  const { locale } = await params;

  return (
    <>
      <HeroImage images={HERO_IMAGE} isAnimated />
      <PageTitle
        title="Wellness"
        subtitle="Hotel Indigo Bali Seminyak Beach offers an array of world-class facilities to ensure an unforgettable experience in the heart of Seminyak. From wellness and recreation to culinary indulgence, every detail is designed to create a seamless blend of luxury, comfort, and Balinese charm."
      />

      <section className="py-12">
        <div className="container mx-auto">
          {facilities.map((facility, index) => (
            <div
              key={facility.id}
              className="flex flex-col gap-0 md:gap-[30px] lg:gap-0 sm:flex-row items-center py-0 sm:py-12 sm:border-b border-[#eee]"
            >
              <ImageAndContent
                key={facility.id}
                images={[
                  {
                    src: FACILITY_IMAGES[index],
                    alt: facility.name,
                  },
                ]}
                imagePosition={IMAGE_POSITIONS[index]}
                roundedCorner={ROUNDED_CORNERS[index]}
              >
                <p className="uppercase text-primary text-[2.2rem] mb-5 leading-[120%]">
                  {facility.name}
                </p>
                <p className="text-body">{facility.description}</p>
                <div className="mt-[15px] text-center sm:text-left">
                  <Button
                    as="a"
                    href={`/${locale}/wellness/${facility.slug}`}
                    className="text-base!"
                  >
                    Explore
                  </Button>
                </div>
              </ImageAndContent>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
