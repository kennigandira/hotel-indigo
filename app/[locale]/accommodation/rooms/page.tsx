import Link from 'next/link';
import { PageParams } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';
import { ImageAndContent } from '@/app/components/ImageAndContent';
import Button from '@/app/components/Button';
import { parseBedConfigToString, parseRoomSize } from '../utils';
import { Offers } from './components/Offers';
import { offers } from '@/app/lib/data/offers';

export default async function RoomsListingPage({ params }: PageParams) {
  const { locale } = await params;
  const rooms = accommodations.filter((acc) => acc.type === 'room');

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

      <div className="container mx-auto px-4 py-12">
        {rooms.map((room, index) => {
          const size = parseRoomSize(room.size);
          const bedConfigString = parseBedConfigToString(room.bedConfiguration);

          const features = [size, bedConfigString];

          return (
            <div
              key={room.id}
              className="flex flex-col gap-0 md:gap-[30px] lg:gap-0 sm:flex-row items-center py-0 sm:py-12 sm:border-b border-[#eee]"
            >
              <ImageAndContent
                images={room.images.map((img, idx) => ({
                  src: img,
                  alt: `${room.name} - Image ${idx + 1}`,
                }))}
                imagePosition={index % 2 === 0 ? 'left' : 'right'}
                roundedCorner={index % 2 === 0 ? 'top-right' : 'top-left'}
                galleryTitle={room.name}
              >
                <a
                  href={`/${locale}/accommodation/${room.slug}`}
                  className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0"
                >
                  {room.name}
                </a>
                <ul className="my-5 text-secondary">
                  {features.map((feature, index) => (
                    <li key={index} className="text-center sm:text-left">
                      {feature}
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-5 text-[0.9rem] lg:text-[0.9rem] text-center lg:text-left"
                  dangerouslySetInnerHTML={{ __html: room.description }}
                />
                <div className="flex justify-center lg:justify-start mt-3.75 gap-2.5">
                  <Button>Video</Button>
                  <Button variant="outline">Amenities</Button>
                </div>
              </ImageAndContent>
            </div>
          );
        })}
      </div>
      <section className="py-[50px] bg-ivory">
        <div className="container mx-auto text-center font-primary font-light">
          <p className="text-body text-[.9rem]">
            The maximum capacity for the Standard room is two (2) adults with one (1) kid below 12
            years old using an existing bed or with an extra bed. A maximum of three (3) adults may
            be accommodated with an additional extra bed. The Standard room may accommodate only one
            (1) extra bed or one (1) baby cot. Baby cots are complimentary for kids below two (2)
            years old. The extra bed is chargeable.
          </p>
        </div>
      </section>
      <Offers offers={offers} locale={locale} />
    </div>
  );
}
