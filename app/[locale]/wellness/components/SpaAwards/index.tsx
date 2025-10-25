import Image from 'next/image';
import styles from './SpaAwards.module.css';

const AWARD_BADGES = [
  {
    id: 1,
    src: 'https://seminyak.hotelindigo.com/images/awards/award-1.png',
    alt: 'Best Spa in 5-Star Resort Indonesia',
  },
  {
    id: 2,
    src: 'https://seminyak.hotelindigo.com/images/awards/award-2.png',
    alt: 'Best Junior Spa Therapist Indonesia',
  },
  {
    id: 3,
    src: 'https://seminyak.hotelindigo.com/images/awards/award-3.png',
    alt: 'Best Spa Receptionist Indonesia',
  },
];

export function SpaAwards() {
  return (
    <section className={styles.awards}>
      <div className="container mx-auto px-4">
        <div className={styles.awards__grid}>
          {AWARD_BADGES.map((award) => (
            <div key={award.id} className={styles.awards__badge}>
              <img
                src={award.src}
                alt={award.alt}
                className={styles.awards__image}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
