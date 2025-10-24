'use client';

import Link from 'next/link';
import { AccomodationSectionProps } from '@/app/lib/types';
import { DEFAULT_ACCOMMODATION_CARDS, DEFAULT_DINING_SECTION } from './accommodationData';
import styles from './AccomodationSection.module.css';
import { useState } from 'react';
import { ImageAndContent } from '../ImageAndContent';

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
 * <AccomodationSection locale="en" />
 * ```
 */

const OBJECT_POSITIONS = ['0%', '32%', '64%', '96%'];
export function AccomodationSection({
  locale,
  accommodations = DEFAULT_ACCOMMODATION_CARDS,
  dining = DEFAULT_DINING_SECTION,
}: AccomodationSectionProps) {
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
              href={`/${locale}${accommodation.href}`}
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
          heading="Dining"
          description="Our unique food and beverage concept is inspired by the vibrant neighborhood we inhabit—a melting pot of flavors from around the world, while still strongly influenced by local culinary traditions."
          button={{
            text: 'Explore',
            href: '/en/dining',
          }}
          image={{
            src: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
            alt: 'Dining - Hotel Indigo Seminyak',
            width: 1280,
            height: 720,
            sources: [
              {
                type: 'avif',
                sizes:
                  '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
                srcset:
                  'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.BAnSYLR_.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.DdOHfGPv.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.B4CWxJfz.avif 400w',
              },
              {
                type: 'webp',
                sizes:
                  '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
                srcset:
                  'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.M_5EUiWo.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.0juboGru.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Cyh-f_Iw.webp 400w',
              },
            ],
          }}
          roundedCorner="bottom-left"
          variant="dining"
        />
      </div>
    </section>
  );
}
