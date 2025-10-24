'use client';

import Image from 'next/image';
import Link from 'next/link';
import styles from './GallerySection.module.css';

export function GallerySection() {
  return (
    <section className="container mx-auto hidden sm:flex items-center mt-10 sm:mt-32">
      {/* Left image */}
      <div className={styles.imageContainer}>
        <Image
          src="https://seminyak.hotelindigo.com/_app/immutable/assets/photo1.CvygVCoG.png"
          alt="Hotel Indigo Bali interior"
          width={1280}
          height={720}
          className={styles.image}
          priority={false}
        />
      </div>

      {/* Center content */}
      <div className={styles.content}>
        <h2 className={styles.title}>Take a Look Inside</h2>
        <div className={styles.buttonContainer}>
          <Link
            href="https://www.ihg.com/hotelindigo/redirect?path=hd-hotel-reviews&brandCode=in&hotelCode=dpsin&regionCode=1&localeCode=en&cm_mmc=iws_widget_DPSIN&icdv=99502222&dp=true"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.button}
          >
            View All
          </Link>
        </div>
      </div>

      {/* Right image */}
      <div className={styles.imageContainer}>
        <Image
          src="https://seminyak.hotelindigo.com/_app/immutable/assets/photo2.CYyw3Co4.png"
          alt="Hotel Indigo Bali pool view"
          width={1280}
          height={720}
          className={styles.image}
          priority={false}
        />
      </div>
    </section>
  );
}
