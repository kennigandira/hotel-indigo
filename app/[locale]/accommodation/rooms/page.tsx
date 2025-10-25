import Link from 'next/link';
import { PageParams } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';
import { ImageAndContent } from '@/app/components/ImageAndContent';

const STANDARD_ROOM_SLUG = 'standard-room';
const STANDARD_ROOM_GARDEN_VIEW_SLUG = 'standard-room-garden-view';
const STANDARD_ROOM_COURTYARD_ACCESS_SLUG = 'standard-room-courtyard-access';
const STANDARD_ROOM_PARTIAL_OCEAN_VIEW_SLUG = 'standard-room-partial-ocean-view';
const TWO_BEDROOMS_STANDARD_ROOM_SLUG = 'two-bedrooms-standard-room';

export default async function RoomsListingPage({ params }: PageParams) {
  const { locale } = await params;
  const rooms = accommodations.filter((acc) => acc.type === 'room');

  const standardRoom = rooms.find((room) => room.slug === STANDARD_ROOM_SLUG);
  const standardRoomGardenView = rooms.find((room) => room.slug === STANDARD_ROOM_GARDEN_VIEW_SLUG);
  const standardRoomCourtyardAccess = rooms.find(
    (room) => room.slug === STANDARD_ROOM_COURTYARD_ACCESS_SLUG
  );
  const standardRoomPartialOceanView = rooms.find(
    (room) => room.slug === STANDARD_ROOM_PARTIAL_OCEAN_VIEW_SLUG
  );
  const twoBedroomsStandardRoom = rooms.find((room) => room.slug === TWO_BEDROOMS_STANDARD_ROOM_SLUG);

  return (
    <div>
      <HeroImage
        images={[
          {
            src: 'https://seminyak.hotelindigo.com/images/accommodation/hero-rooms.webp',
            alt: 'Hotel Rooms Hero Image',
          },
        ]}
        title=""
        subtitle=""
      />
      <PageTitle
        title="Rooms"
        subtitle="Our design-led concept room is infused with local stories and reflects the evocative culture of our surroundings. Striking geometric patterns, carved into the wood, create distinctive traditional accents throughout the property, inspired by Balinese Songket."
      />

      <div className="container mx-auto px-4 py-12 space-y-16">
        {standardRoom && (
          <ImageAndContent
            images={standardRoom.images.map((img, idx) => ({
              src: img,
              alt: `${standardRoom.name} - Image ${idx + 1}`,
            }))}
            imagePosition="left"
            roundedCorner="top-right"
            galleryTitle={standardRoom.name}
          >
            <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
              {standardRoom.name}
            </h2>
            <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
              Quiet retreat featuring balcony with daybed, providing ample natural light and
              spa-inspired bathroom.
            </div>
            <div className="flex justify-center lg:block mt-[0.9375rem]">
              <Link
                href={`/${locale}/accommodation/${standardRoom.slug}`}
                className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                View Details
              </Link>
            </div>
          </ImageAndContent>
        )}

        {standardRoomGardenView && (
          <ImageAndContent
            images={standardRoomGardenView.images.map((img, idx) => ({
              src: img,
              alt: `${standardRoomGardenView.name} - Image ${idx + 1}`,
            }))}
            imagePosition="right"
            roundedCorner="bottom-left"
            galleryTitle={standardRoomGardenView.name}
          >
            <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
              {standardRoomGardenView.name}
            </h2>
            <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
              Upper-floor accommodation with garden vistas from private balcony, combining Seminyak
              style with comfort.
            </div>
            <div className="flex justify-center lg:block mt-[0.9375rem]">
              <Link
                href={`/${locale}/accommodation/${standardRoomGardenView.slug}`}
                className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                View Details
              </Link>
            </div>
          </ImageAndContent>
        )}

        {standardRoomCourtyardAccess && (
          <ImageAndContent
            images={standardRoomCourtyardAccess.images.map((img, idx) => ({
              src: img,
              alt: `${standardRoomCourtyardAccess.name} - Image ${idx + 1}`,
            }))}
            imagePosition="left"
            roundedCorner="top-right"
            galleryTitle={standardRoomCourtyardAccess.name}
          >
            <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
              {standardRoomCourtyardAccess.name}
            </h2>
            <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
              Ground-floor rooms providing direct pool access and lush tropical gardens visible from
              private terrace.
            </div>
            <div className="flex justify-center lg:block mt-[0.9375rem]">
              <Link
                href={`/${locale}/accommodation/${standardRoomCourtyardAccess.slug}`}
                className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                View Details
              </Link>
            </div>
          </ImageAndContent>
        )}

        {standardRoomPartialOceanView && (
          <ImageAndContent
            images={standardRoomPartialOceanView.images.map((img, idx) => ({
              src: img,
              alt: `${standardRoomPartialOceanView.name} - Image ${idx + 1}`,
            }))}
            imagePosition="right"
            roundedCorner="bottom-left"
            galleryTitle={standardRoomPartialOceanView.name}
          >
            <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
              {standardRoomPartialOceanView.name}
            </h2>
            <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
              Features partial ocean views alongside pools and gardens from private balcony with
              daybed and spa-inspired bath.
            </div>
            <div className="flex justify-center lg:block mt-[0.9375rem]">
              <Link
                href={`/${locale}/accommodation/${standardRoomPartialOceanView.slug}`}
                className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                View Details
              </Link>
            </div>
          </ImageAndContent>
        )}

        {twoBedroomsStandardRoom && (
          <ImageAndContent
            images={twoBedroomsStandardRoom.images.map((img, idx) => ({
              src: img,
              alt: `${twoBedroomsStandardRoom.name} - Image ${idx + 1}`,
            }))}
            imagePosition="left"
            roundedCorner="top-right"
            galleryTitle={twoBedroomsStandardRoom.name}
          >
            <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
              {twoBedroomsStandardRoom.name}
            </h2>
            <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
              Interconnected rooms combining one king and two single bedroom, offering dual private
              balconies, two bathrooms, and walk-in wardrobe.
            </div>
            <div className="flex justify-center lg:block mt-[0.9375rem]">
              <Link
                href={`/${locale}/accommodation/${twoBedroomsStandardRoom.slug}`}
                className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                View Details
              </Link>
            </div>
          </ImageAndContent>
        )}
      </div>
    </div>
  );
}
