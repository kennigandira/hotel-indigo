import Image from 'next/image';
import styles from './SpaAwards.module.css';

const AWARD_BADGES = [
  {
    id: 1,
    src: 'https://seminyak.hotelindigo.com/images/facilities/spa-awards.png',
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
    <section className="pb-20">
      <div className="container mx-auto px-4">
        <div className={styles.awards__grid}>
          <img
            src="https://seminyak.hotelindigo.com/images/facilities/spa-awards.png"
            alt="Best Spa in 5-Star Resort Indonesia"
            width={640}
          />
        </div>
      </div>
    </section>
  );
}
