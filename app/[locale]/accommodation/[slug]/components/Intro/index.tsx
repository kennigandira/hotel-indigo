import { ReactNode } from 'react';
import parse from 'html-react-parser';
import styles from './Intro.module.css';

export interface AccommodationIntroProps {
  name: string;
  size: string;
  bedConfiguration: string;
  viewType: string;
  description: string;
}

export function AccommodationIntro({
  name,
  size,
  bedConfiguration,
  viewType,
  description,
}: AccommodationIntroProps) {
  const features = [size, bedConfiguration, viewType];

  return (
    <section className={styles.intro}>
      <div className="container mx-auto font-primary font-light">
        <p className={styles.intro__title}>{name}</p>

        <ul className={styles.intro__features}>
          {features.map((feature, index) => (
            <li key={index} className={styles['intro__features-item']}>
              {feature}
            </li>
          ))}
        </ul>

        <div className={styles.intro__description}>{parse(description)}</div>
      </div>
    </section>
  );
}
