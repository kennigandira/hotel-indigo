import Image, { StaticImageData } from 'next/image';
import styles from './Intro.module.css';

interface IntroProps {
  title: string;
  description: string;
  imageUrl: string | StaticImageData;
  imageAlt: string;
  appointmentLink?: string;
  menuLink?: string;
  appointmentButtonText?: string;
  menuButtonText?: string;
}

export function Intro({
  title,
  description,
  imageUrl,
  imageAlt,
  appointmentLink,
  menuLink,
  appointmentButtonText = 'Spa Appointment',
  menuButtonText = 'Sava Spa Menu',
}: IntroProps) {
  const paragraphs = description.split('\n\n').filter((p) => p.trim());

  return (
    <section className={styles.intro}>
      <Image
        src={imageUrl}
        alt={imageAlt}
        width={250}
        height={250}
        className={styles.intro__image}
      />

      <div className="container mx-auto font-primary font-light flex relative z-[2]">
        <div className={styles.intro__content}>
          <h1 className={styles.intro__title}>{title}</h1>

          <div className={styles.intro__description}>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {appointmentLink && menuLink && (
            <div className={styles.intro__actions}>
              <a
                href={appointmentLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles['intro__button--primary']}
              >
                {appointmentButtonText}
              </a>

              <a
                href={menuLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles['intro__button--secondary']}
              >
                {menuButtonText}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
