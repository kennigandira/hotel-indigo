'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { AccomodationSectionProps } from '@/app/lib/types';
import { DEFAULT_ACCOMMODATION_CARDS, DEFAULT_DINING_SECTION } from './accommodationData';
import styles from './AccomodationSection.module.css';
import { useState } from 'react';
import { ImageAndContent } from '../../ImageAndContent';

/**
 * AccomodationSection Component
 *
 * Displays accommodation options and dining section on the homepage.
 * Features a responsive gallery of accommodation types with hover effects
 * and a separate dining section with image and description.
 *
 * @component
 * @example
 * ```tsx
 * <AccomodationSection />
 * ```
 */

const OBJECT_POSITIONS = ['0%', '32%', '64%', '96%'];
export function AccomodationSection({
  accommodations = DEFAULT_ACCOMMODATION_CARDS,
  dining = DEFAULT_DINING_SECTION,
}: AccomodationSectionProps) {
  const locale = useLocale();
  const t = useTranslations('common');
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  return (
    <section id="homeAccommodation" className="relative py-4 sm:py-4 md:py-0 lg:py-24 ">
      {/* Background accent box */}
      <div
        className={`${styles.accoBox} absolute left-0 sm:top-[30%] bottom-0 h-[100px] sm:h-[unset] sm:w-[15vw] hidden sm:block`}
        style={{ width: '234.141px' }}
        aria-hidden="true"
      />

      <div className="container mx-auto">
        <p
          className={`${styles.title} text-[1.4rem] md:text-[2rem] lg:text-[2.2rem] text-center lg:text-left`}
        >
          Accommodation
        </p>
      </div>

      {/* Accommodation cards gallery */}
      <div className="container mx-auto mt-[50px] relative z-2 hidden sm:block">
        <div
          className={`${styles.imageContainer} md:gap-5 lg:gap-10 hover:gap-[5px] h-[400px] md:h-[300px] lg:h-[400px] xl:h-[560px] `}
        >
          {accommodations.map((accommodation, index) => (
            <Link
              key={accommodation.id}
              href={accommodation.href}
              className={`${styles.imageBox} group`}
              onMouseEnter={() => setHoveredImage(accommodation.image)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              <div className={styles.imageWrapper}>
                <img
                  loading="lazy"
                  width="100%"
                  height="100%"
                  alt={accommodation.alt || accommodation.title}
                  className={`${styles.image} ${hoveredImage ? `object-[${OBJECT_POSITIONS[index]}]` : ''} md:h-[400px] lg:h-[460px] xl:h-full 2xl:h-full`}
                  src={hoveredImage ?? accommodation.image}
                />
                <div className={styles.overlay}>
                  <p className={`${styles.description} md:text-base lg:text-lg`}>
                    {accommodation.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container mx-auto mt-12 sm:mt-28 pb-10 sm:pb-0 relative hidden sm:block">
        <ImageAndContent
          images={[
            {
              src: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
              alt: 'Dining - Hotel Indigo Seminyak',
            },
          ]}
          imagePosition="left"
          roundedCorner="bottom-left"
          imageWidth={1280}
          imageHeight={720}
          imageSources={[
            {
              type: 'avif',
              sizes: '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
              srcset:
                'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.BAnSYLR_.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.DdOHfGPv.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.B4CWxJfz.avif 400w',
            },
            {
              type: 'webp',
              sizes: '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
              srcset:
                'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.M_5EUiWo.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.0juboGru.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Cyh-f_Iw.webp 400w',
            },
          ]}
        >
          <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
            Dining
          </h2>
          <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
            Our unique food and beverage concept is inspired by the vibrant neighborhood we
            inhabit—a melting pot of flavors from around the world, while still strongly influenced
            by local culinary traditions.
          </div>
          <div className="flex justify-center lg:block mt-[0.9375rem]">
            <Link
              href="/dining"
              className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              Explore
            </Link>
          </div>
        </ImageAndContent>
      </div>
    </section>
  );
}
