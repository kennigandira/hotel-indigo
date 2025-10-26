import { Link } from '@/i18n/routing';
import type { FooterLink } from '@/app/lib/types';
import styles from './FooterNav.module.css';

interface FooterNavProps {
  title?: string;
  links: FooterLink[];
  rewardsImage?: string;
}

const linkItemClassname =
  'font-light text-white text-[.9rem] lg:text-[.8rem] xl:text-[.9rem] inline-block leading-[140%] transition-all duration-300 hover:text-secondary';

export function FooterNav({ title, links, rewardsImage }: FooterNavProps) {
  return (
    <div className={styles.navColumn}>
      <ul className={styles.navList}>
        {links.map((link) => (
          <li key={link.id} className={styles.navListItem}>
            {link.isExternal ? (
              <a
                href={link.href}
                target={link.target || '_blank'}
                rel={link.target === '_blank' ? 'noopener noreferrer' : ''}
                className={linkItemClassname}
              >
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className={linkItemClassname}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      {rewardsImage && <img alt="IHG Rewards" className={styles.rewardsImage} src={rewardsImage} />}
    </div>
  );
}
