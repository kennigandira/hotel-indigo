'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ACTIVITIES_SCHEDULE_PDF_URL } from '@/app/lib/data/facilities';
import styles from './ResortActivities.module.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

interface Activity {
  name: string;
  price?: number;
  isFree: boolean;
  venue?: string;
  image?: string;
}

interface ResortActivitiesProps {
  activities: Activity[];
}

const DEFAULT_IMAGE =
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp';

const formatPrice = (price: number): string => {
  return `IDR ${new Intl.NumberFormat('id-ID').format(price)} / person`;
};

export function ResortActivities({ activities }: ResortActivitiesProps) {
  return (
    <section className={styles.resortActivities}>
      <div className="container mx-auto px-4">
        <h2 className={styles.resortActivities__title}>RESORT ACTIVITIES</h2>

        <div className="relative">
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: `.${styles.navigationButton}--prev`,
              nextEl: `.${styles.navigationButton}--next`,
            }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            className={styles.swiper}
          >
            {activities.map((activity, index) => (
              <SwiperSlide key={index}>
                <a
                  href={ACTIVITIES_SCHEDULE_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.resortActivities__card}
                >
                  <div className={styles.resortActivities__imageWrapper}>
                    <Image
                      src={activity.image || DEFAULT_IMAGE}
                      alt={activity.name}
                      width={456}
                      height={456}
                      className={styles.resortActivities__image}
                    />
                  </div>
                  <div className={styles.resortActivities__content}>
                    <h3 className={styles.resortActivities__name}>{activity.name}</h3>
                    <div className={styles.resortActivities__details}>
                      {activity.venue && (
                        <p className={styles.resortActivities__venue}>{activity.venue}</p>
                      )}
                      <p className={styles.resortActivities__price}>
                        {activity.isFree ? 'Free of Charge' : formatPrice(activity.price || 0)}
                      </p>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <button
            className={`${styles.navigationButton} ${styles.navigationButton}--prev`}
            aria-label="Previous activity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 256 256"
              className={styles.navigationIcon}
            >
              <path d="M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" />
            </svg>
          </button>

          <button
            className={`${styles.navigationButton} ${styles.navigationButton}--next`}
            aria-label="Next activity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 256 256"
              className={styles.navigationIcon}
            >
              <path d="M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
