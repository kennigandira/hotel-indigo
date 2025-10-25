'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './ImageGallery.module.css';

interface ImageGalleryProps {
  images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <section className={styles.gallery}>
      <div className={styles.gallery__container}>
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          navigation={{
            prevEl: prevButtonRef.current,
            nextEl: nextButtonRef.current,
          }}
          onBeforeInit={(swiper: any) => {
            if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
              swiper.params.navigation.prevEl = prevButtonRef.current;
              swiper.params.navigation.nextEl = nextButtonRef.current;
            }
          }}
          modules={[Navigation]}
          className={styles.gallery__swiper}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className={styles.gallery__imageWrapper}>
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  width={1200}
                  height={600}
                  className={styles.gallery__image}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          ref={prevButtonRef}
          className={`${styles.gallery__button} ${styles.gallery__buttonPrev}`}
          aria-label="Previous image"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 256 256"
            fill="none"
          >
            <path
              d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"
              fill="white"
            />
          </svg>
        </button>

        <button
          ref={nextButtonRef}
          className={`${styles.gallery__button} ${styles.gallery__buttonNext}`}
          aria-label="Next image"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 256 256"
            fill="none"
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
