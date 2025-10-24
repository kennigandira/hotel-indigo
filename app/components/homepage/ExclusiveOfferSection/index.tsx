'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Offer } from '@/app/lib/types';
import { ImageAndContent } from '../ImageAndContent';
import styles from './ExclusiveOfferSection.module.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export interface ExclusiveOfferSectionProps {
  /** Array of offers to display in carousel */
  offers: Offer[];
  /** Locale for generating links */
  locale: string;
}

/**
 * ExclusiveOfferSection Component
 *
 * A carousel component displaying exclusive offers using Swiper.
 * Each offer is rendered as an ImageAndContent card within the carousel.
 *
 * Features:
 * - Swiper carousel with navigation buttons
 * - 10px spacing between slides
 * - Custom styled navigation arrows
 * - Responsive design
 *
 * Usage:
 * ```tsx
 * <ExclusiveOfferSection
 *   offers={offers}
 *   locale="en"
 * />
 * ```
 */
export function ExclusiveOfferSection({ offers, locale }: ExclusiveOfferSectionProps) {
  return (
    <section className="relative hidden sm:block pt-[30px] sm:pt-32">
      <div className="container mx-auto relative sm:pb-20 z-2">
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: `.${styles.sectionExclusiveOfferPrev}`,
            nextEl: `.${styles.sectionExclusiveOfferNext}`,
          }}
          spaceBetween={10}
          slidesPerView={1}
          className={styles.swiper}
        >
          {offers.map((offer) => (
            <SwiperSlide key={offer.id} className={styles.swiperSlide}>
              <ImageAndContent
                label="EXCLUSIVE OFFER"
                heading={offer.title}
                description={offer.description}
                button={{
                  text: 'View All',
                  href: `/${locale}/offers/${offer.slug}`,
                }}
                image={{
                  src: offer.image,
                  alt: offer.title,
                  width: 300,
                  height: 150,
                }}
                roundedCorner="top-right"
                variant="offers"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          className={`${styles.navigationButton} ${styles.sectionExclusiveOfferPrev}`}
          aria-label="Previous offer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 256 256"
            className={styles.navigationIcon}
          >
            <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
          </svg>
        </button>

        <button
          className={`${styles.navigationButton} ${styles.sectionExclusiveOfferNext}`}
          aria-label="Next offer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 256 256"
            className={styles.navigationIcon}
          >
            <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
          </svg>
        </button>
      </div>
      <div
        className="accoBox3 absolute left-0 bottom-0 lg:h-[250px] xl:h-[400px] w-[15vw] block bg-primary z-[1]"
        style={{ width: '23.8289vw' }}
      ></div>
    </section>
  );
}
