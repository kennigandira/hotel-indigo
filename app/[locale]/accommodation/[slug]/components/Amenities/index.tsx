'use client';

import { Icon, type IconName } from '@/app/components/Icon';
import styles from './Amenities.module.css';
import { AmenityCategory } from '@/app/lib/types';

interface AmenitiesProps {
  maxOccupancyPolicy?: string;
  amenities: AmenityCategory[];
}

// Removed ICON_MAP - now using Icon component instead

export default function Amenities({ maxOccupancyPolicy, amenities }: AmenitiesProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto font-primary font-light">
        <p className={styles.title}>Amenities</p>

        {maxOccupancyPolicy && <div className={styles.policyText}>{maxOccupancyPolicy}</div>}

        <div className={styles.categoriesGrid}>
          {amenities.map((category) => (
            <div key={category.id} className={styles.category}>
              <p className={styles.categoryTitle}>{category.title}</p>
              <ul className={styles.amenitiesList}>
                {category.items.map((item) => (
                  <li key={item.id} className={styles.amenityItem}>
                    {item.icon && (
                      <div className={styles.iconWrapper}>
                        <Icon name={item.icon as IconName} size="sm" color="primary" />
                      </div>
                    )}
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
