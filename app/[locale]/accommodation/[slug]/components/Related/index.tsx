'use client';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Accommodation, Locale } from '@/app/lib/types';
import { accommodations as allAccommodations } from '@/app/lib/data/accommodations';
import styles from './RelatedAccommodations.module.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

interface RelatedAccommodationsProps {
  locale: Locale;
  currentAccommodationId?: string;
  accommodations?: Accommodation[];
  title?: string;
}

const DEFAULT_TITLE = 'Other Rooms';

/**
 * RelatedAccommodations Component
 *
 * Displays a carousel of related accommodation options.
 * Automatically excludes the current accommodation from the list.
 *
 * @component
 * @example
 * ```tsx
 * <RelatedAccommodations locale="en" currentAccommodationId="room-1" />
 * ```
 */
export function RelatedAccommodations({
  locale,
  currentAccommodationId,
  accommodations = allAccommodations,
  title = DEFAULT_TITLE,
}: RelatedAccommodationsProps) {
  const filteredAccommodations = currentAccommodationId
    ? accommodations.filter((acc) => acc.id !== currentAccommodationId)
    : accommodations;

  return (
    <section className="py-10 sm:py-20 bg-[#f4f4f1]">
      <div className="container mx-auto">
        <p className="text-primary font-primary text-[1.8rem] sm:text-[2.2rem] uppercase mb-10 sm:mb-[70px] font-light text-center">
          {title}
        </p>
      </div>

      <div className="container mx-auto">
        <Swiper
          modules={[Navigation]}
          spaceBetween={40}
          slidesPerView={1}
          navigation={{
            nextEl: `.${styles.buttonNext}`,
            prevEl: `.${styles.buttonPrev}`,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
          }}
          className={styles.swiper}
        >
          {filteredAccommodations.map((accommodation) => (
            <SwiperSlide key={accommodation.id} className={styles.slide}>
              <Link
                href={`/${locale}/accommodation/${accommodation.slug}`}
                className={styles.card}
              >
                <img
                  className={styles.image}
                  alt={accommodation.name}
                  src={accommodation.images[0] || ''}
                  loading="lazy"
                />
                <div className={styles.overlay}>
                  <p className={styles.title}>{accommodation.name}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}

          {/* Navigation Buttons */}
          <button
            className={`${styles.buttonPrev} ${styles.navButton}`}
            aria-label="Previous slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="fill-white"
              width="100%"
              height="100%"
              fill="none"
              viewBox="0 0 256 256"
            >
              <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
            </svg>
          </button>

          <button
            className={`${styles.buttonNext} ${styles.navButton}`}
            aria-label="Next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="fill-white"
              width="100%"
              height="100%"
              fill="none"
              viewBox="0 0 256 256"
            >
              <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
            </svg>
          </button>
        </Swiper>
      </div>
    </section>
  );
}
