'use client';

import { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { LocalAttraction } from '@/app/lib/types';
import styles from './AroundSeminyak.module.css';

import 'swiper/css';
import 'swiper/css/pagination';

export interface AroundSeminyakProps {
  /** Array of local attractions to display */
  attractions: LocalAttraction[];
  /** Locale for generating PDF link */
  locale?: string;
  /** Optional custom title */
  title?: string;
  /** Optional custom subtitle */
  subtitle?: string;
}

/**
 * AroundSeminyak Component
 *
 * Displays local attractions and things to do around Seminyak area.
 * Features a hero section with description and a carousel of attractions.
 *
 * @component
 * @example
 * ```tsx
 * <AroundSeminyak attractions={attractions} locale="en" />
 * ```
 */
export function AroundSeminyak({
  attractions,
  locale = 'en',
  title = 'EMBRACE THE ART OF DISCOVERY',
  subtitle = 'SEE, HEAR AND TASTE IN SEMINYAK',
}: AroundSeminyakProps) {
  const [activePaginationIndex, setActivePaginationIndex] = useState(0);
  const paginationRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.aroundSeminyakSection}>
        <div className="container mx-auto px-[30px] lg:px-0">
          <div className={styles.heroContent}>
            <p className={styles.heroSubtitle}>{subtitle}</p>
            <h1 className={styles.heroTitle}>{title}</h1>
            <p className={styles.heroDescription}>
              Embrace the art of discovery and explore the vibrant colors of Seminyak, where
              fashionable boutiques, a fusion of flavors, and buzzing beach vibes are intertwined in
              the rich culture of Bali. Spend your days learning the local wisdom through the
              astonishing details of the Hindu temples dotting the neighborhood, strolling down the
              long stretch of Seminyak's shorelines, or simply updating your wardrobe.
            </p>
            <p className={styles.heroDescription}>
              Here is a quick guide to a few of our local favourites near Seminyak Beach.
            </p>

            <div className={styles.guideLinkContainer}>
              <a
                href="/pdf/localguide_17july_web.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.guideLink}
              >
                Neighborhood Guide
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.guideLinkIcon}
                  viewBox="0 0 256 256"
                >
                  <path d="M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section id="nearby" className={`${styles.carouselSection} relative`}>
        <div className={`${styles.sectionContainer} container mx-auto`}>
          <Swiper
            modules={[Pagination]}
            spaceBetween={40}
            slidesPerView={3}
            pagination={{
              enabled: true,
              clickable: true,
              el: `custom-pagination ${styles.paginationWrapper}`,
              horizontalClass: `swiper-pagination-horizontal`,
              bulletClass: `swiper-pagination-bullet ${styles.customBullet}`,
            }}
            onSlideChange={(swiper) => setActivePaginationIndex(swiper.activeIndex)}
            className={styles.swiper}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 1.5,
                spaceBetween: 40,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
          >
            {attractions.map((attraction) => (
              <SwiperSlide key={attraction.id} className={styles.swiperSlide}>
                <div className={styles.slideCard}>
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className={styles.slideImage}
                    loading="lazy"
                  />
                  <div className={styles.slideContent}>
                    <h3 className={styles.slideTitle}>{attraction.name}</h3>
                    <p className={styles.slideDescription}>{attraction.description}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            ref={paginationRef}
            className="custom-pagination"
            role="group"
            aria-label="Carousel pagination"
          />
        </div>
      </section>
    </>
  );
}
