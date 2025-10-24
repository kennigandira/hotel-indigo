import { ReactNode } from 'react';
import Link from 'next/link';
import styles from './ImageAndContent.module.css';

export interface ImageSource {
  type: 'avif' | 'webp' | 'png';
  sizes: string;
  srcset: string;
}

export interface ImageAndContentProps {
  /** Optional label text displayed above heading */
  label?: string;
  /** Main heading text */
  heading: string;
  /** Description text or HTML content */
  description: string | ReactNode;
  /** Button configuration */
  button: {
    /** Button text */
    text: string;
    /** Button link href */
    href: string;
  };
  /** Image configuration */
  image: {
    /** Image source URL */
    src: string;
    /** Image alt text */
    alt: string;
    /** Image width for optimization */
    width?: number;
    /** Image height for optimization */
    height?: number;
    /** Optional image sources for picture element (avif, webp, png) */
    sources?: ImageSource[];
  };
  /** Rounded corner variant */
  roundedCorner: 'top-right' | 'bottom-left';
  /** Optional variant for additional styling */
  variant?: 'offers' | 'dining';
}

/**
 * ImageAndContent Component
 *
 * A flexible, responsive component for displaying an image alongside text content.
 * Supports two rounded corner variants (top-right or bottom-left) and optional label.
 *
 * Usage:
 * ```tsx
 * <ImageAndContent
 *   label="Exclusive Offer"
 *   heading="MONOPOLY: Bali Edition"
 *   description="The world's most famous board game..."
 *   button={{ text: "View All", href: "/en/offers/monopoly" }}
 *   image={{ src: "https://example.com/image.webp", alt: "Monopoly Board" }}
 *   roundedCorner="top-right"
 * />
 * ```
 */
export function ImageAndContent({
  label,
  heading,
  description,
  button,
  image,
  roundedCorner,
}: ImageAndContentProps) {
  const { width: imageWidth = 1280, height: imageHeight = 720, ...imageRest } = image;
  const containerClass = `flex lg:grid grid-cols-2 items-center h-full`;
  const imageWrapperClass = `${styles.imageAndContent__imageWrapper} ${styles[`imageAndContent__imageWrapper--rounded${roundedCorner === 'top-right' ? 'TopRight' : 'BottomLeft'}`]} `;

  return (
    <div className={containerClass}>
      {/* Image Section */}
      <div className={imageWrapperClass}>
        {imageRest.sources && imageRest.sources.length > 0 ? (
          <picture>
            {imageRest.sources.map((source) => (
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
              alt={imageRest.alt}
              width={imageWidth}
              height={imageHeight}
              src={imageRest.src}
            />
          </picture>
        ) : (
          <img
            loading="lazy"
            className={styles.imageAndContent__image}
            alt={imageRest.alt}
            width={imageWidth}
            height={imageHeight}
            src={imageRest.src}
          />
        )}
      </div>

      {/* Content Section */}
      <div className="font-light sm:px-[50px] mt-5 sm:mt-0">
        {label && <span className={styles.imageAndContent__label}>{label}</span>}

        <h2 className={styles.imageAndContent__heading}>{heading}</h2>

        <div className={styles.imageAndContent__description}>
          {typeof description === 'string' ? <p>{description}</p> : description}
        </div>

        <div className={styles.imageAndContent__buttonWrapper}>
          <Link href={button.href} className={styles.imageAndContent__button}>
            {button.text}
          </Link>
        </div>
      </div>
    </div>
  );
}
