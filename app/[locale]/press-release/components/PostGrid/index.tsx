import { PressRelease, Locale } from '@/app/lib/types';
import styles from './PostGrid.module.css';

export interface PostGridProps {
  /** Array of press releases to display */
  pressReleases: PressRelease[];
  /** Current locale for routing */
  locale: Locale;
}

const CALENDAR_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" fill="#000000" viewBox="0 0 256 256">
    <path d="M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"></path>
  </svg>
);

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * PostGrid Component
 *
 * Displays press releases in a responsive grid layout.
 * Grid adapts from 1 column (mobile) to 2 columns (tablet) to 3 columns (desktop).
 *
 * Usage:
 * ```tsx
 * <PostGrid pressReleases={pressReleases} locale="en" />
 * ```
 */
export function PostGrid({ pressReleases, locale }: PostGridProps) {
  return (
    <section className={styles.postGrid}>
      <div className={styles.postGrid__container}>
        <div className={styles.postGrid__grid}>
          {pressReleases.map((pr) => (
            <div key={pr.id} className={styles.postGrid__card}>
              <img
                src={pr.image}
                alt={pr.title}
                className={styles.postGrid__image}
              />
              <div className={styles.postGrid__content}>
                <div>
                  <h2 className={styles.postGrid__title}>{pr.title}</h2>
                  <p className={styles.postGrid__date}>
                    {CALENDAR_ICON}
                    {formatDate(pr.publishedDate)}
                  </p>
                </div>
                <div className={styles.postGrid__description}>
                  <p>{pr.description}</p>
                </div>
                <div className={styles.postGrid__buttonWrapper}>
                  <a
                    href={`/${locale}/press-release/${pr.slug}`}
                    className={styles.postGrid__button}
                  >
                    Explore
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
