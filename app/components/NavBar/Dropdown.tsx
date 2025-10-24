'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { NavLink } from '@/app/lib/data/navigation';
import styles from './Dropdown.module.css';

interface DropdownProps {
  trigger: React.ReactNode;
  items: NavLink[];
  locale: string;
  isButton?: boolean;
  menuPosition?: 'left' | 'right';
  defaultOpen?: boolean;
  isScrolled?: boolean;
}

export function Dropdown({
  trigger,
  items,
  locale,
  isButton = false,
  menuPosition = 'left',
  defaultOpen = false,
  isScrolled = false,
}: DropdownProps) {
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

  const triggerClassName = isScrolled ? `${styles.dropdown__trigger} ${styles['dropdown__trigger--dark']}` : styles.dropdown__trigger;
  const linkClassName = (baseClass: string) => isScrolled ? `${baseClass} ${styles['dropdown__link--dark']}` : baseClass;

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isButton ? (
        <button className={triggerClassName}>{trigger}</button>
      ) : (
        <div className={triggerClassName}>{trigger}</div>
      )}

      {isOpen && (
        <div className={`${styles.dropdown__menu} ${menuPositionClassname}`}>
          <ul className={styles.dropdown__list}>
            {items.map((item) => (
              <li key={item.label} className={styles.dropdown__item}>
                <Link
                  href={`/${locale}${item.href}`}
                  className={linkClassName(styles.dropdown__link)}
                  onClick={handleItemClick}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
