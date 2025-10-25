'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Offer, Locale } from '@/app/lib/types';
import styles from './OffersGrid.module.css';

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All', filter: '*' },
  { id: 'accommodation', label: 'Accommodation', filter: 'accommodation' },
  { id: 'dining', label: 'Dining', filter: 'dining' },
  { id: 'spa', label: 'SPA', filter: 'spa' },
  { id: 'health-club', label: 'Health Club', filter: 'health-club' },
  { id: 'event', label: 'Event', filter: 'event' },
] as const;

interface OffersGridProps {
  offers: Offer[];
  locale: Locale;
}

interface OfferCardProps {
  offer: Offer;
  locale: Locale;
}

const IMAGE_PLACEHOLDER = 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/847/328/6728473287ab4464102184.webp';

function OfferCard({ offer, locale }: OfferCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const displayImages = offer.images && offer.images.length > 0 ? offer.images : [offer.image];
  const hasMultipleImages = displayImages.length > 1;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`${styles.gridItem} ${styles[offer.category]}`}>
      <div className={styles.imageContainer}>
        <div className="relative w-full h-full">
          <Image
            src={displayImages[currentImageIndex] || IMAGE_PLACEHOLDER}
            alt={offer.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className={styles.overlay}>
        {hasMultipleImages && (
          <>
            <button
              onClick={handleNextImage}
              className={`${styles.navButton} ${styles.navButtonNext}`}
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="fill-white" width="100%" height="100%" fill="none" viewBox="0 0 256 256">
                <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"></path>
              </svg>
            </button>
            <button
              onClick={handlePrevImage}
              className={`${styles.navButton} ${styles.navButtonPrev}`}
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="fill-white" width="100%" height="100%" fill="none" viewBox="0 0 256 256">
                <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"></path>
              </svg>
            </button>
          </>
        )}

        <div className={styles.contentWrapper}>
          <div className={styles.content}>
            <p className={styles.title}>{offer.title}</p>
            <div className={styles.description}>
              <p>{offer.description}</p>
            </div>
            <div className="mt-0 flex justify-center sm:block">
              <Link
                href={`/${locale}/offers/${offer.slug}`}
                className={styles.exploreButton}
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OffersGrid({ offers, locale }: OffersGridProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredOffers = activeFilter === 'all'
    ? offers
    : offers.filter((offer) => offer.category === activeFilter);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <div className="flex items-center flex-wrap gap-0 sm:gap-2 justify-center md:justify-center lg:gap-5">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`${styles.filterButton} ${
                  activeFilter === category.id ? styles.filterButtonActive : ''
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {filteredOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
