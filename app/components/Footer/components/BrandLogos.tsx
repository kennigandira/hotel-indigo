import type { BrandLogo } from '@/app/lib/types'
import styles from './BrandLogos.module.css'

interface BrandLogosProps {
  logos: BrandLogo[]
  ihgLogo: string
  ihgRewardsLogo: string
}

export function BrandLogos({ logos, ihgLogo, ihgRewardsLogo }: BrandLogosProps) {
  return (
    <section className={styles.brandLogosSection}>
      <div className={styles.container}>
        <a href="https://www.ihg.com/hotels/gb/en/reservation" target="_blank" rel="noopener noreferrer" className={styles.topLogoWrapper}>
          <img alt="IHG" className={styles.topLogo} src={ihgLogo} />
        </a>

        {logos.map((logo) => (
          <a
            key={logo.id}
            target="_blank"
            rel="noopener noreferrer"
            href={logo.link}
            className={styles.brandLink}
          >
            <img
              alt={logo.alt}
              height="100%"
              width="100%"
              className={styles.brandLogo}
              src={logo.url}
            />
          </a>
        ))}

        <a href="https://www.ihg.com/onerewards/content/gb/en/home" target="_blank" rel="noopener noreferrer" className={styles.bottomLogoWrapper}>
          <img alt="IHG Rewards" className={styles.bottomLogo} src={ihgRewardsLogo} />
        </a>
      </div>
    </section>
  )
}
