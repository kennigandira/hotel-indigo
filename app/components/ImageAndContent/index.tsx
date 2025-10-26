'use client';

import { ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useFancybox } from '@/app/hooks/useFancybox';
import { Icon } from '@/app/components/Icon';
import styles from './ImageAndContent.module.css';

import 'swiper/css';
import 'swiper/css/navigation';

export interface ImageSource {
  type: 'avif' | 'webp' | 'png';
  sizes: string;
  srcset: string;
}

export interface ImageAndContentImage {
  /** Image source URL */
  src: string;
  /** Image alt text */
  alt: string;
  /** Optional caption for gallery view */
  caption?: string;
}

export interface ImageAndContentProps {
  /** Content to display alongside the image(s) */
  children: ReactNode;
  /** Image configuration - supports single or multiple images */
  images: ImageAndContentImage[];
  /** Image position - left or right side of content */
  imagePosition?: 'left' | 'right';
  /** Rounded corner variant */
  roundedCorner: 'top-right' | 'bottom-left' | 'top-left';
  /** Image width for optimization (optional) */
  imageWidth?: number;
  /** Image height for optimization (optional) */
  imageHeight?: number;
  /** Optional image sources for picture element (avif, webp, png) - only for single image */
  imageSources?: ImageSource[];
  /** Optional gallery title for Fancybox grouping */
  galleryTitle?: string;
}

/**
 * ImageAndContent Component
 *
 * A flexible, responsive component for displaying images alongside custom content.
 * Supports carousel for multiple images, configurable image position, and rounded corners.
 *
 * Usage:
 * ```tsx
 * <ImageAndContent
 *   images={[{ src: "...", alt: "..." }]}
 *   imagePosition="left"
 *   roundedCorner="top-right"
 * >
 *   <h2>Your Custom Heading</h2>
 *   <p>Your custom description</p>
 *   <a href="/link">Custom Button</a>
 * </ImageAndContent>
 * ```
 */
export function ImageAndContent({
  children,
  images,
  imagePosition = 'left',
  roundedCorner,
  imageWidth = 1280,
  imageHeight = 720,
  imageSources,
  galleryTitle,
}: ImageAndContentProps) {
  const fancyboxRef = useFancybox({
    Carousel: {
      infinite: true,
    },
  });

  const containerClass = `${styles.imageAndContent} ${styles[`imageAndContent--image${imagePosition === 'left' ? 'Left' : 'Right'}`]} flex lg:grid grid-cols-2 items-center h-full`;

  const getRoundedCornerClass = () => {
    if (roundedCorner === 'top-right') return 'TopRight';
    if (roundedCorner === 'top-left') return 'TopLeft';
    return 'BottomLeft';
  };

  const imageWrapperClass = `${styles.imageAndContent__imageWrapper} ${styles[`imageAndContent__imageWrapper--rounded${getRoundedCornerClass()}`]} `;
  const isSingleImage = images.length === 1;

  return (
    <div className={containerClass} ref={fancyboxRef}>
      {/* Image Section */}
      <div className={imageWrapperClass}>
        {isSingleImage ? (
          <div className={styles.imageAndContent__singleImageContainer}>
            {imageSources && imageSources.length > 0 ? (
              <picture>
                {imageSources.map((source) => (
                  <source
                    key={source.type}
                    sizes={source.sizes}
                    type={`image/${source.type}`}
                    srcSet={source.srcset}
                  />
                ))}
                <img
                  loading="lazy"
                  className={styles.imageAndContent__image}
                  alt={images[0].alt}
                  width={imageWidth}
                  height={imageHeight}
                  src={images[0].src}
                />
              </picture>
            ) : (
              <img
                loading="lazy"
                className={styles.imageAndContent__image}
                alt={images[0].alt}
                width={imageWidth}
                height={imageHeight}
                src={images[0].src}
              />
            )}
          </div>
        ) : (
          <Swiper
            modules={[Navigation]}
            spaceBetween={0}
            slidesPerView={1}
            navigation={{
              nextEl: `.${styles.imageAndContent__carouselNext}`,
              prevEl: `.${styles.imageAndContent__carouselPrev}`,
            }}
            className={styles.imageAndContent__carousel}
          >
            {images.map((image, index) => (
              <SwiperSlide key={`${image.src}-${index}`}>
                <div
                  className={`${styles.imageAndContent__slideImageContainer} md:h-full lg:h-[unset] md:aspect-[unset] lg:aspect-16/10`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={styles.imageAndContent__image}
                    loading="lazy"
                  />
                  <a
                    className={styles.imageAndContent__galleryButton}
                    data-fancybox={galleryTitle || 'gallery'}
                    data-src={image.src}
                    data-caption={image.caption || image.alt}
                    href={image.src}
                    aria-label="View fullscreen"
                  >
                    <Icon name="expand" size="lg" color="white" aria-label="Expand" />
                  </a>
                </div>
              </SwiperSlide>
            ))}

            <button className={styles.imageAndContent__carouselNext} aria-label="Next slide">
              <Icon name="arrow-right-bold" aria-label="Next" />
            </button>

            <button className={styles.imageAndContent__carouselPrev} aria-label="Previous slide">
              <Icon name="arrow-left-bold" aria-label="Previous" />
            </button>
          </Swiper>
        )}
      </div>

      {/* Content Section */}
      <div className={`${styles.imageAndContent__contentWrapper} font-light mt-5 sm:mt-0`}>
        {children}
      </div>
    </div>
  );
}
