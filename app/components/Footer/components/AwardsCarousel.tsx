'use client';

import { useRef, useEffect, useState } from 'react';
import { Swiper as SwiperClass } from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import type { Award } from '@/app/lib/types';
import styles from './AwardsCarousel.module.css';

interface AwardsCarouselProps {
  awards: Award[];
}

export function AwardsCarousel({ awards }: AwardsCarouselProps) {
  const swiperRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const swiperInstance = useRef<SwiperClass | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new SwiperClass(swiperRef.current, {
      modules: [Navigation],
      spaceBetween: 20,
      slidesPerView: 6,
      navigation: {
        prevEl: prevButtonRef.current,
        nextEl: nextButtonRef.current,
      },
      breakpoints: {
        320: {
          spaceBetween: 15,
          slidesPerView: 'auto',
        },
        640: {
          spaceBetween: 25,
          slidesPerView: 'auto',
        },
        1024: {
          spaceBetween: 30,
          slidesPerView: 6,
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
    <section id="awards" className={styles.awardsSection}>
      <div className="container mx-auto relative px-[30px] lg:px-0">
        <h2 className={styles.title}>Awards</h2>

        <div className={styles.carouselContainer}>
          <button
            ref={prevButtonRef}
            onClick={handlePrevClick}
            className={`${styles.navButton} ${styles.prevButton}`}
            aria-label="Previous awards"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
              fill="#fff"
              viewBox="0 0 256 256"
            >
              <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
            </svg>
          </button>

          <div ref={swiperRef} className={`swiper ${styles.swiper}`}>
            <div className="swiper-wrapper">
              {awards.map((award) => (
                <a
                  key={award.id}
                  href={award.link || '#'}
                  target={award.link && award.link.startsWith('http') ? '_blank' : '_self'}
                  rel={award.link && award.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className={`swiper-slide ${styles.swiperSlide}`}
                >
                  <div className="flex justify-center">
                    <img
                      loading="lazy"
                      alt={`${award.name} - Hotel Indigo Bali Seminyak Beach`}
                      className={styles.slideImage}
                      src={award.image}
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <button
            ref={nextButtonRef}
            onClick={handleNextClick}
            className={`${styles.navButton} ${styles.nextButton}`}
            aria-label="Next awards"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
              fill="#fff"
              viewBox="0 0 256 256"
            >
              <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
