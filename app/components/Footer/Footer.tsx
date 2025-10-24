import type { Locale } from '@/app/lib/types';
import {
  AWARDS,
  SOCIAL_LINKS,
  IHG_LINKS,
  LEGAL_LINKS,
  BRAND_LOGOS,
  HOTEL_CONTACT,
  IHG_REWARDS,
  IHG_LOGO,
  RECAPTCHA_SITE_KEY,
} from '@/app/lib/data/footer';
import { AwardsCarousel } from './components/AwardsCarousel';
import { NewsletterForm } from './components/NewsletterForm';
import { SocialLinks } from './components/SocialLinks';
import { FooterNav } from './components/FooterNav';
import { BrandLogos } from './components/BrandLogos';
import styles from './Footer.module.css';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const legalLinksWithLocale = LEGAL_LINKS.map((link) => ({
    ...link,
    href: link.href.replace('[locale]', locale),
  }));

  const ihgLinksWithLocale = IHG_LINKS.map((link) => ({
    ...link,
    href: link.href.replace('[locale]', locale),
  }));

  return (
    <footer className={styles.footer}>
      <AwardsCarousel awards={AWARDS} />

      <section className={styles.primarySection}>
        <div className="container mx-auto">
          <NewsletterForm recaptchaSiteKey={RECAPTCHA_SITE_KEY} />

          <div className="flex sm:flex-row flex-col gap-10 sm:gap-16 justify-between">
            <div className="sm:w-60">
              <picture>
                <img
                  alt="Hotel Indigo Bali Logo"
                  className={styles.logo}
                  src={HOTEL_CONTACT.logo}
                />
              </picture>
            </div>
            <SocialLinks links={SOCIAL_LINKS} />

            <div className="sm:w-[25%] flex flex-col sm:flex-row sm:gap-[30px]">
              <FooterNav links={ihgLinksWithLocale} rewardsImage={IHG_REWARDS.one} />
              <FooterNav links={legalLinksWithLocale} rewardsImage={IHG_REWARDS.business} />
            </div>

            <div className={styles.mobileRewardsContainer}>
              <div className={styles.mobileRewardsItem}>
                <img alt="IHG Rewards" src={IHG_REWARDS.one} />
              </div>
              <div className={styles.mobileRewardsItem}>
                <img alt="IHG Business Rewards" src={IHG_REWARDS.business} />
              </div>
            </div>

            <div className={styles.infoSection}>
              <div>
                <a
                  href="https://www.ihg.com/content/us/en/customer-care/bwc-lp?cm_mmc=IMMerch-_-6C2_US_en-_-bestprice-_-vanity_6Cbpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.bestPriceLink}
                >
                  <span className={styles.bestPriceTitle}>
                    Best Price
                    <br />
                    Guarantee
                  </span>
                </a>
                <p className={styles.bestPriceSubtitle}>When you book with us</p>
              </div>

              <div className="mt-8 sm:mt-10">
                <p className={styles.phoneLabel}>Book Online / Call</p>
                <a href={HOTEL_CONTACT.phoneHref} className={styles.phoneLink}>
                  {HOTEL_CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrandLogos logos={BRAND_LOGOS} ihgLogo={IHG_LOGO} ihgRewardsLogo={IHG_REWARDS.black} />

      <section className={styles.copyrightSection}>
        <div className={styles.container}>
          <p className={styles.copyrightText}>
            © 2025 Hotel Indigo Bali Seminyak Beach. All rights reserved. This hotel is owned by
            PT. Bali Perkasasukses and managed by{' '}
            <a
              href="https://www.ihg.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.copyrightLink}
            >
              InterContinental Hotels Group.
            </a>
          </p>
        </div>
      </section>
    </footer>
  );
}
