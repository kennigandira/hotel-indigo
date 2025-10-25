import Link from 'next/link';
import styles from './SpecialActivities.module.css';

interface SpecialActivitiesProps {
  locale: string;
}

const SPECIAL_ACTIVITIES = [
  {
    title: 'Neighborhood Art & Culture',
    link: '#',
  },
  {
    title: 'Mind & Body Private Session',
    link: '#',
  },
  {
    title: 'Daily Resort Activities',
    link: '#',
  },
];

export function SpecialActivities({ locale }: SpecialActivitiesProps) {
  return (
    <section className={styles.specialActivities}>
      <div className="container mx-auto px-4">
        <h2 className={styles.specialActivities__title}>SPECIAL ACTIVITIES</h2>

        <div className={styles.specialActivities__list}>
          {SPECIAL_ACTIVITIES.map((activity, index) => (
            <Link key={index} href={activity.link} className={styles.specialActivities__item}>
              <span className={styles.specialActivities__itemText}>{activity.title}</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={styles.specialActivities__arrow}
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
