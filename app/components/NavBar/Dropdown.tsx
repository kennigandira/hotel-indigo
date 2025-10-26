'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import type { NavLinkWithKey } from '@/app/lib/data/navigation';
import type { Locale } from '@/app/lib/types';
import styles from './Dropdown.module.css';

interface DropdownItem {
  labelKey: string;
  label?: string;
  href: string;
  locale?: Locale;
}

interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  href?: string;
  isButton?: boolean;
  menuPosition?: 'left' | 'right';
  defaultOpen?: boolean;
  isScrolled?: boolean;
}

export function Dropdown({
  trigger,
  items,
  href,
  isButton = false,
  menuPosition = 'left',
  defaultOpen = false,
  isScrolled = false,
}: DropdownProps) {
  const t = useTranslations('navigation');
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const handleItemClick = () => {
    setIsOpen(false);
  };

  const menuPositionClassname = menuPosition === 'right' ? styles['dropdown__menu--right'] : '';

  const triggerClassName = isScrolled
    ? `${styles.dropdown__trigger} ${styles['dropdown__trigger--dark']}`
    : styles.dropdown__trigger;
  const linkClassName = (baseClass: string) =>
    isScrolled ? `${baseClass} ${styles['dropdown__link--dark']}` : baseClass;

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {href ? (
        <Link href={href} className={triggerClassName}>
          {trigger}
        </Link>
      ) : isButton ? (
        <button className={triggerClassName}>{trigger}</button>
      ) : (
        <div className={triggerClassName}>{trigger}</div>
      )}

      {isOpen && (
        <div className={`${styles.dropdown__menu} ${menuPositionClassname}`}>
          <ul className={styles.dropdown__list}>
            {items.map((item) => (
              <li key={item.labelKey || item.label} className={styles.dropdown__item}>
                <Link
                  href={item.href}
                  locale={item.locale}
                  className={linkClassName(styles.dropdown__link)}
                  onClick={handleItemClick}
                >
                  {item.labelKey ? t(item.labelKey) : item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
