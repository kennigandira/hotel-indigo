'use client';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Offer, Locale } from '@/app/lib/types';
import styles from './Offers.module.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export interface OffersProps {
  offers: Offer[];
  locale: Locale;
}
export function Offers({ offers, locale }: OffersProps) {
  return (
    <section className="py-[50px]">
      <div className="container mx-auto">
        <p className="text-primary font-primary text-[1.8rem] sm:text-[2.2rem] uppercase mb-10 sm:mb-[70px] font-light text-center">
          Offers
        </p>
      </div>
      <div className="container mx-auto relative">
        <Swiper
          slidesPerView="auto"
          centeredSlides={true}
          modules={[Navigation]}
          navigation={{
            prevEl: `.${styles.prevButton}`,
            nextEl: `.${styles.nextButton}`,
          }}
          spaceBetween={40}
          loop={true}
        >
          {offers.map((offer) => (
            <SwiperSlide key={offer.id} className={styles.slide}>
              <Link
                href={`/${locale}/offers/${offer.slug}`}
                className="aspect-square sm:aspect-video overflow-hidden relative group block"
              >
                <img
                  src={offer.image}
                  className="w-full h-full object-cover object-center"
                  alt={offer.title}
                />
                <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-bottom flex justify-center items-end">
                  <p className={styles.offerTitle}>{offer.title}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          className={`${styles.navigationButton} ${styles.prevButton}`}
          aria-label="Previous offer"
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
          className={`${styles.navigationButton} ${styles.nextButton}`}
          aria-label="Next offer"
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
      </div>
    </section>
  );
}
