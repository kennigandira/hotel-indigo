import Image from 'next/image';
import Link from 'next/link';
import styles from './SpaOffers.module.css';

interface SpaOffer {
  title: string;
  image: string;
  link: string;
}

interface SpaOffersProps {
  locale: string;
}

const FESTIVE_BLISS_IMAGE =
  'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/ad1/4a1/684ad14a12a82453936698.webp';

export function SpaOffers({ locale }: SpaOffersProps) {
  const offers: SpaOffer[] = [
    {
      title: 'FESTIVE BLISS RITUAL',
      image: FESTIVE_BLISS_IMAGE,
      link: `/${locale}/offers/festive-bliss-ritual`,
    },
  ];

  return (
    <section className={styles.spaOffers}>
      <div className="container mx-auto px-4">
        <h2 className={styles.spaOffers__title}>SPA OFFERS</h2>

        <div className={styles.spaOffers__grid}>
          {offers.map((offer, index) => (
            <Link key={index} href={offer.link} className={styles.spaOffers__card}>
              <div className={styles.spaOffers__imageWrapper}>
                <Image
                  src={offer.image}
                  alt={offer.title}
                  width={400}
                  height={300}
                  className={styles.spaOffers__image}
                />
              </div>
              <h3 className={styles.spaOffers__cardTitle}>{offer.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
