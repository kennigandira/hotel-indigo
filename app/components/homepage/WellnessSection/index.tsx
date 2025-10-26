'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { WellnessSectionProps } from '@/app/lib/types';
import { DEFAULT_WELLNESS_ITEMS } from './wellnessData';
import styles from './WellnessSection.module.css';
/**
 * WellnessSection Component
 *
 * Displays a carousel of wellness facilities (spa, gym, activities) using Swiper.
 * Features responsive image carousel with navigation buttons and overlay content.
 *
 * @component
 * @example
 * ```tsx
 * <WellnessSection locale="en" />
 * ```
 */

export function WellnessSection({ locale, items = DEFAULT_WELLNESS_ITEMS }: WellnessSectionProps) {
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <section id="wellness" className="pt-20 relative hidden sm:block">
      <div className="relative">
        <Swiper
          slidesPerView="auto"
          centeredSlides={true}
          spaceBetween={15}
          loop={true}
          pagination={{
            clickable: true,
          }}
          navigation={{
            prevEl: prevButtonRef.current,
            nextEl: nextButtonRef.current,
          }}
          initialSlide={1}
          modules={[Navigation]}
        >
          {items.map((item) => (
            <SwiperSlide key={item.href} className="aspect-square sm:aspect-16/10">
              <div className={styles.slideContainer}>
                <img
                  alt={item.alt || item.title}
                  className={styles.slideImage}
                  src={item.image}
                  loading="lazy"
                />

                <div className={styles.overlay}>
                  <div className="relative sm:absolute bottom-0 left-0 w-full py-[30px] sm:px-[50px] font-primary font-light sm:bg-gradient-bottom md:h-[90%] lg:h-[50%] sm:flex flex-col justify-end">
                    <p className="uppercase text-body sm:text-white text-[1.2rem] sm:text-3xl pb-5">
                      {item.title}
                    </p>
                    <p className={styles.description}>{item.description}</p>

                    <div className={styles.buttonWrapper}>
                      <Link href={`/${locale}${item.href}`} className={styles.exploreButton}>
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          ref={prevButtonRef}
          className={`${styles.navButton} ${styles.prevButton}`}
          aria-label="Previous wellness slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.navIcon}
            fill="none"
            viewBox="0 0 256 256"
            width="100%"
            height="100%"
          >
            <path
              d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"
              fill="white"
            />
          </svg>
        </button>

        <button
          ref={nextButtonRef}
          className={`${styles.navButton} ${styles.nextButton}`}
          aria-label="Next wellness slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.navIcon}
            fill="none"
            viewBox="0 0 256 256"
          >
            <path
              d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"
              fill="white"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
