import Image from 'next/image';
import styles from './ResortActivities.module.css';

interface Activity {
  name: string;
  price?: number;
  isFree: boolean;
  venue?: string;
}

interface ResortActivitiesProps {
  activities: Activity[];
}

const ACTIVITY_IMAGES: Record<string, string> = {
  'ICE BATH':
    'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
  'QI GONG':
    'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
  'MOCKTAIL CLASS':
    'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp',
};

const DEFAULT_IMAGE =
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/add/0c3/684add0c3ad3a863091926.webp';

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

export function ResortActivities({ activities }: ResortActivitiesProps) {
  return (
    <section className={styles.resortActivities}>
      <div className="container mx-auto px-4">
        <h2 className={styles.resortActivities__title}>RESORT ACTIVITIES</h2>

        <div className={styles.resortActivities__grid}>
          {activities.map((activity, index) => (
            <div key={index} className={styles.resortActivities__card}>
              <div className={styles.resortActivities__imageWrapper}>
                <Image
                  src={ACTIVITY_IMAGES[activity.name.toUpperCase()] || DEFAULT_IMAGE}
                  alt={activity.name}
                  width={400}
                  height={300}
                  className={styles.resortActivities__image}
                />
                <div className={styles.resortActivities__overlay}>
                  <h3 className={styles.resortActivities__name}>{activity.name}</h3>
                  {activity.venue && (
                    <p className={styles.resortActivities__venue}>{activity.venue}</p>
                  )}
                  <p className={styles.resortActivities__price}>
                    {activity.isFree ? 'Free of Charge' : formatPrice(activity.price || 0)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
