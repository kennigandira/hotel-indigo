'use client';

import { ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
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
  roundedCorner: 'top-right' | 'bottom-left';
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
  const containerClass = `${styles.imageAndContent} ${styles[`imageAndContent--image${imagePosition === 'left' ? 'Left' : 'Right'}`]} flex lg:grid grid-cols-2 items-center h-full`;
  const imageWrapperClass = `${styles.imageAndContent__imageWrapper} ${styles[`imageAndContent__imageWrapper--rounded${roundedCorner === 'top-right' ? 'TopRight' : 'BottomLeft'}`]} `;
  const isSingleImage = images.length === 1;

  return (
    <div className={containerClass}>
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
                <div className={styles.imageAndContent__slideImageContainer}>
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
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      viewBox="0 0 256 256"
                    >
                      <path d="M212,48V96a4,4,0,0,1-8,0V57.66l-57.17,57.17a4,4,0,0,1-5.66-5.66L198.34,52H160a4,4,0,0,1,0-8h48A4,4,0,0,1,212,48ZM109.17,141.17,52,198.34V160a4,4,0,0,0-8,0v48a4,4,0,0,0,4,4H96a4,4,0,0,0,0-8H57.66l57.17-57.17a4,4,0,0,0-5.66-5.66Z" />
                    </svg>
                  </a>
                </div>
              </SwiperSlide>
            ))}

            <button className={styles.imageAndContent__carouselNext} aria-label="Next slide">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                fill="none"
                viewBox="0 0 256 256"
              >
                <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
              </svg>
            </button>

            <button className={styles.imageAndContent__carouselPrev} aria-label="Previous slide">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="100%"
                fill="none"
                viewBox="0 0 256 256"
              >
                <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
              </svg>
            </button>
          </Swiper>
        )}
      </div>

      {/* Content Section */}
      <div className={`${styles.imageAndContent__contentWrapper} font-light sm:px-[50px] mt-5 sm:mt-0`}>
        {children}
      </div>
    </div>
  );
}
