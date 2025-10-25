'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './Gallery.module.css';

export interface GalleryImage {
  /** Image URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
}

export interface GalleryProps {
  /** Array of images to display in the gallery */
  images: GalleryImage[];
}

/**
 * Gallery Component
 *
 * A responsive image carousel component using Swiper for accommodation pages.
 * Features custom navigation buttons and responsive aspect ratios.
 *
 * Features:
 * - Swiper carousel with loop mode
 * - Custom styled navigation arrows (50px � 50px, semi-transparent gray)
 * - Responsive aspect ratio (square on mobile, 16:10 on desktop)
 * - 40px spacing between slides
 * - Full-width images with object-cover
 *
 * Usage:
 * ```tsx
 * <Gallery
 *   images={[
 *     { src: 'https://example.com/image1.jpg', alt: 'Room view' },
 *     { src: 'https://example.com/image2.jpg', alt: 'Bathroom' }
 *   ]}
 * />
 * ```
 */
export function Gallery({ images }: GalleryProps) {
  const prevButtonRef = useRef<HTMLSpanElement>(null);
  const nextButtonRef = useRef<HTMLSpanElement>(null);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <section className={styles.gallery}>
      <div className={styles.gallery__container}>
        <Swiper
          slidesPerView={1}
          spaceBetween={40}
          loop={images.length > 1}
          navigation={{
            prevEl: '.prev-gallery',
            nextEl: '.next-gallery',
          }}
          modules={[Navigation]}
          className={styles.gallery__swiper}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className={styles.gallery__slide}>
              <img
                src={image.src}
                alt={image.alt}
                className={styles.gallery__image}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <span
          ref={prevButtonRef}
          className={`${styles.gallery__button} ${styles.gallery__buttonPrev} prev-gallery`}
          role="button"
          aria-label="Previous image"
          tabIndex={0}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.gallery__icon}
            width="100%"
            height="100%"
            fill="none"
            viewBox="0 0 256 256"
          >
            <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
          </svg>
        </span>

        <span
          ref={nextButtonRef}
          className={`${styles.gallery__button} ${styles.gallery__buttonNext} next-gallery`}
          role="button"
          aria-label="Next image"
          tabIndex={0}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.gallery__icon}
            width="100%"
            height="100%"
            fill="none"
            viewBox="0 0 256 256"
          >
            <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
          </svg>
        </span>
      </div>
    </section>
  );
}
