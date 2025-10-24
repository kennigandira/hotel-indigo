'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { Swiper as SwiperClass } from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { WellnessSectionProps } from '@/app/lib/types';
import { DEFAULT_WELLNESS_ITEMS } from './wellnessData';
import styles from './WellnessSection.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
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
  const swiperRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const swiperInstance = useRef<SwiperClass | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new SwiperClass(swiperRef.current, {
      modules: [Navigation],
      spaceBetween: 40,
      slidesPerView: 1,
      navigation: {
        prevEl: prevButtonRef.current,
        nextEl: nextButtonRef.current,
      },
      breakpoints: {
        320: {
          spaceBetween: 20,
          slidesPerView: 1,
        },
        768: {
          spaceBetween: 30,
          slidesPerView: 1,
        },
        1024: {
          spaceBetween: 40,
          slidesPerView: 1,
        },
      },
    });

    swiperInstance.current = swiper;
    setIsInitialized(true);

    return () => {
      swiper.destroy();
    };
  }, []);

  const handlePrevClick = () => {
    swiperInstance.current?.slidePrev();
  };

  const handleNextClick = () => {
    swiperInstance.current?.slideNext();
  };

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
            <SwiperSlide className="md:aspect-16/11 lg:aspect-video w-[67vw]!">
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
        {/* <div ref={swiperRef} className={`swiper ${styles.swiper}`}>
          <div className="swiper-wrapper">
            {items.map((item) => (
              <div
                key={item.id}
                className={`swiper-slide ${styles.swiperSlide} md:aspect-[16/11] lg:aspect-[16/9]`}
              >
                <div className={styles.slideContainer}>
                  <img
                    alt={item.alt || item.title}
                    className={styles.slideImage}
                    src={item.image}
                    loading="lazy"
                  />

                  <div className={styles.overlay}>
                    <div className={styles.content}>
                      <p className={styles.title}>{item.title}</p>
                      <p className={styles.description}>{item.description}</p>

                      <div className={styles.buttonWrapper}>
                        <Link href={`/${locale}${item.href}`} className={styles.exploreButton}>
                          Explore
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Navigation Buttons */}
        <button
          ref={prevButtonRef}
          onClick={handlePrevClick}
          className={`${styles.navButton} ${styles.prevButton}`}
          aria-label="Previous wellness slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.navIcon}
            fill="none"
            viewBox="0 0 256 256"
          >
            <path
              d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"
              fill="white"
            />
          </svg>
        </button>

        <button
          ref={nextButtonRef}
          onClick={handleNextClick}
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
