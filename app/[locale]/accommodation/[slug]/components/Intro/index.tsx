import { ReactNode } from 'react';
import parse from 'html-react-parser';
import styles from './Intro.module.css';

export interface AccommodationIntroProps {
  name: string;
  sizeInSqm: number;
  sizeInSqft: number;
  bedConfiguration: string;
  viewType: string;
  description: string;
}

export function AccommodationIntro({
  name,
  sizeInSqm,
  sizeInSqft,
  bedConfiguration,
  viewType,
  description,
}: AccommodationIntroProps) {
  const features = [`${sizeInSqm} SQM / ${sizeInSqft} SQFT`, bedConfiguration, viewType];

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
