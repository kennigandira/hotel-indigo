'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import Image from 'next/image';
import { Icon } from '@/app/components/Icon';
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
    <section className="py-20 bg-ivory">
      <div className="container mx-auto relative">
        <Swiper
          slidesPerView="auto"
          centeredSlides={true}
          spaceBetween={15}
          loop={true}
          navigation={{
            prevEl: prevButtonRef.current,
            nextEl: nextButtonRef.current,
          }}
          onBeforeInit={(swiper: SwiperType) => {
            if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
              swiper.params.navigation.prevEl = prevButtonRef.current;
              swiper.params.navigation.nextEl = nextButtonRef.current;
            }
          }}
          modules={[Navigation]}
        >
          {images.map((image, index) => (
            <SwiperSlide key={image} className=" md:aspect-16/11 lg:aspect-video w-[67vw]!">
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
          <Icon name="arrow-left-bold" size="md" color="white" aria-label="Previous" />
        </button>

        <button
          ref={nextButtonRef}
          className={`${styles.gallery__button} ${styles.gallery__buttonNext}`}
          aria-label="Next image"
        >
          <Icon name="arrow-right-bold" size="md" color="white" aria-label="Next" />
        </button>
      </div>
    </section>
  );
}
