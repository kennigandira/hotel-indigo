'use client';

import Link from 'next/link';
import { eventVenues } from '@/app/lib/data/events';
import { WeddingAndEventsSectionProps } from '@/app/lib/types';
import styles from './WeddingAndEventsSection.module.css';

export function WeddingAndEventsSection({ locale }: WeddingAndEventsSectionProps) {
  // Get wedding and meeting data
  const weddingData = eventVenues.find((v) => v.slug === 'wedding');
  const meetingData = eventVenues.find((v) => v.slug === 'meeting');

  if (!weddingData || !meetingData) {
    return null;
  }

  return (
    <section className="relative hidden sm:block">
      <div className="container mx-auto relative z-2">
        <div className="flex gap-[15px]">
          {/* Mobile and Tablet Content Sidebar */}
          <div className={styles.contentSidebar}>
            {/* Wedding Section */}
            <div className={styles.contentItem}>
              <picture className={styles.imageMobileTablet}>
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/avif"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BRS0R5CI.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.CGMc7v55.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.CHTFp_ER.avif 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/webp"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.DUWILBnz.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.2LGMfDQT.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BwZBSOxt.webp 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/png"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.Bzni59le.png 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BxxqFdTm.png 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.iyeHrBAF.png 400w"
                />
                <img
                  loading="lazy"
                  alt="Wedding venues at Hotel Indigo Bali"
                  className={styles.imageImg}
                  width="1280"
                  height="720"
                  src="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.Bzni59le.png"
                />
              </picture>
              <div className={styles.textContent}>
                <h2 className={styles.title}>Wedding</h2>
                <p className={styles.description}>
                  Celebrate your love in the heart of Bali&apos;s most vibrant beachside spot at
                  Hotel Indigo Bali Seminyak Beach.
                </p>
                <div className={styles.buttonContainer}>
                  <Link href={`/${locale}/wedding`} className={styles.button}>
                    Explore
                  </Link>
                </div>
              </div>
            </div>

            {/* Events/Meeting Section */}
            <div className={styles.contentItem}>
              <picture className={styles.imageMobileTablet}>
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/avif"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.zTRjjupa.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.CxgXnh68.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.AsKlPTeO.avif 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/webp"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.DsIGUIcM.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.7byTZIE9.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.DkQ2DkVX.webp 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/png"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BWqmO2Bf.png 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BsJXEX_h.png 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.gR8ws7L4.png 400w"
                />
                <img
                  loading="lazy"
                  alt="Events and meetings at Hotel Indigo Bali"
                  className={styles.imageImg}
                  width="1280"
                  height="720"
                  src="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BWqmO2Bf.png"
                />
              </picture>
              <div className={styles.textContent}>
                <h2 className={styles.title}>Events</h2>
                <p className={styles.description}>
                  Leave it to us to keep your guests refreshed with themed break selections served
                  in our unique breakout room or under the Balinese skies on our pre-function lawn.
                </p>
                <div className={styles.buttonContainer}>
                  <Link href={`/${locale}/meeting`} className={styles.button}>
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Image Gallery */}
          <div className={styles.imageGallery}>
            <div className={styles.imageWrapper}>
              <picture>
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/avif"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BRS0R5CI.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.CGMc7v55.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.CHTFp_ER.avif 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/webp"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.DUWILBnz.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.2LGMfDQT.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BwZBSOxt.webp 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/png"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.Bzni59le.png 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.BxxqFdTm.png 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.iyeHrBAF.png 400w"
                />
                <img
                  loading="lazy"
                  alt="Wedding venue"
                  className={styles.imageImg}
                  width="1280"
                  height="720"
                  src="https://seminyak.hotelindigo.com/_app/immutable/assets/main-wedding.Bzni59le.png"
                />
              </picture>
            </div>
            <div className={`${styles.imageWrapper} ${styles.imageWrapperRounded}`}>
              <picture>
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/avif"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.zTRjjupa.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.CxgXnh68.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.AsKlPTeO.avif 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/webp"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.DsIGUIcM.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.7byTZIE9.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.DkQ2DkVX.webp 400w"
                />
                <source
                  sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                  type="image/png"
                  srcSet="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BWqmO2Bf.png 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BsJXEX_h.png 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.gR8ws7L4.png 400w"
                />
                <img
                  loading="lazy"
                  alt="Events venue"
                  className={styles.imageImg}
                  width="1280"
                  height="720"
                  src="https://seminyak.hotelindigo.com/_app/immutable/assets/main-events.BWqmO2Bf.png"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute right-0 top-[40%] lg:h-[750px] xl:h-[900px] w-[15vw] block bg-primary z-[-1]"
        style={{ width: '18.4798vw' }}
        aria-hidden="true"
      ></div>
    </section>
  );
}
