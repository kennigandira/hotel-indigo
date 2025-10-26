import Link from 'next/link';
import { PageParams } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';
import { ImageAndContent } from '@/app/components/ImageAndContent';
import Button from '@/app/components/Button';
import { parseBedConfigToString, parseRoomSize } from '../utils';
import { Offers } from '../rooms/components/Offers';
import { offers } from '@/app/lib/data/offers';

export default async function SuitesListingPage({ params }: PageParams) {
  const { locale } = await params;
  const suites = accommodations.filter((acc) => acc.type === 'suite');

  return (
    <div>
      <HeroImage
        images={[
          {
            src: 'https://seminyak.hotelindigo.com/images/accommodation/hero-suite.webp',
            alt: 'Hotel Suites Hero Image',
          },
        ]}
        title=""
        subtitle=""
      />
      <PageTitle
        title="Suites"
        subtitle="Our luxurious suites offer elevated comfort with separate living areas, spa-inspired bathrooms with bathtubs, and exclusive amenities. Each suite is thoughtfully designed to reflect the vibrant culture of Seminyak, providing the perfect sanctuary for discerning travelers seeking enhanced space and privacy."
      />

      <div className="container mx-auto px-4 py-12">
        {suites.map((suite, index) => {
          const size = parseRoomSize(suite.size);
          const bedConfigString = parseBedConfigToString(suite.bedConfiguration);

          const features = [size, bedConfigString];

          return (
            <div
              key={suite.id}
              className="flex flex-col gap-0 md:gap-[30px] lg:gap-0 sm:flex-row items-center py-0 sm:py-12 sm:border-b border-[#eee]"
            >
              <ImageAndContent
                images={suite.images.map((img, idx) => ({
                  src: img,
                  alt: `${suite.name} - Image ${idx + 1}`,
                }))}
                imagePosition={index % 2 === 0 ? 'left' : 'right'}
                roundedCorner={index % 2 === 0 ? 'top-right' : 'top-left'}
                galleryTitle={suite.name}
              >
                <a
                  href={`/${locale}/accommodation/${suite.slug}`}
                  className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0"
                >
                  {suite.name}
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
                  dangerouslySetInnerHTML={{ __html: suite.description }}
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
            Suite accommodations feature enhanced space and amenities for ultimate comfort. The One
            King Bed Suite can accommodate up to two (2) adults with one (1) child below 12 years
            old using an existing bed or with an extra bed. A maximum of three (3) adults may be
            accommodated with an additional extra bed. Two-bedroom suites offer expanded capacity
            for families. Baby cots are complimentary for kids below two (2) years old. Extra beds
            are chargeable.
          </p>
        </div>
      </section>
      <Offers offers={offers} locale={locale} />
    </div>
  );
}
