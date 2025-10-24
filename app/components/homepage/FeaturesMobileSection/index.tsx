'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Locale } from '@/app/lib/types';
import styles from './FeaturesMobileSection.module.css';

interface FeatureCard {
  id: string;
  label: string;
  image: string;
  alt: string;
  href: string;
  aspectRatio: 'square' | 'tall' | 'wide';
}

interface FeaturesMobileSectionProps {
  locale: Locale;
}

/**
 * FeaturesMobileSection Component
 *
 * Mobile-optimized grid layout showcasing hotel features (Dining, Wedding, Meeting, Wellness, Gallery).
 * Displays a 2-column grid with feature cards that link to different sections.
 *
 * @component
 * @example
 * ```tsx
 * <FeaturesMobileSection locale="en" />
 * ```
 */

const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'dining',
    label: 'Dining',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
    alt: 'Dining - Hotel Indigo Bali Seminyak Beach',
    href: '/dining',
    aspectRatio: 'square',
  },
  {
    id: 'wedding',
    label: 'Wedding',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8ed/205/6848ed2056c66246799458.webp',
    alt: 'Wedding - Hotel Indigo Bali Seminyak Beach',
    href: '/wedding',
    aspectRatio: 'tall',
  },
  {
    id: 'meeting',
    label: 'Meeting',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
    alt: 'Meeting - Hotel Indigo Bali Seminyak Beach',
    href: '/meeting',
    aspectRatio: 'tall',
  },
  {
    id: 'wellness',
    label: 'Wellness',
    image:
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
    alt: 'Wellness - Hotel Indigo Bali Seminyak Beach',
    href: '/wellness',
    aspectRatio: 'square',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    image: 'https://seminyak.hotelindigo.com/_app/immutable/assets/photo2.CYyw3Co4.png',
    alt: 'Gallery - Hotel Indigo Bali Seminyak Beach',
    href: '/gallery',
    aspectRatio: 'wide',
  },
];

export function FeaturesMobileSection({ locale }: FeaturesMobileSectionProps) {
  return (
    <section className={styles.section}>
      {/* Grid container for feature cards */}
      <div className={styles.grid}>
        {/* Left column */}
        <div className={styles.column}>
          {FEATURE_CARDS.slice(0, 2).map((card) => (
            <FeatureCard key={card.id} card={card} locale={locale} />
          ))}
        </div>

        {/* Right column */}
        <div className={styles.column}>
          {FEATURE_CARDS.slice(2, 4).map((card) => (
            <FeatureCard key={card.id} card={card} locale={locale} />
          ))}
        </div>
      </div>

      {/* Full-width gallery card below grid */}
      <div className={styles.fullWidthWrapper}>
        <FeatureCard card={FEATURE_CARDS[4]} locale={locale} />
      </div>
    </section>
  );
}

interface FeatureCardProps {
  card: FeatureCard;
  locale: Locale;
}

function FeatureCard({ card, locale }: FeatureCardProps) {
  const aspectClass = `${styles.imageContainer}--${card.aspectRatio}`;

  return (
    <Link href={`/${locale}${card.href}`} className={`${styles.imageContainer} ${aspectClass}`}>
      <Image
        src={card.image}
        alt={card.alt}
        fill
        className={styles.image}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
      />
      <div className={styles.overlay}>
        <p className={styles.label}>{card.label}</p>
      </div>
    </Link>
  );
}
