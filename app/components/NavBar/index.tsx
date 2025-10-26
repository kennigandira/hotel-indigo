'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/app/lib/types';
import {
  MAIN_NAV_ITEMS,
  LANGUAGE_OPTIONS,
  BOOK_NOW_URL,
  type NavItemWithKey,
} from '@/app/lib/data/navigation';
import { Dropdown } from './Dropdown';
import { Icon } from '@/app/components/Icon';
import styles from './NavBar.module.css';

export default function NavBar() {
  const locale = useLocale();
  const t = useTranslations('navigation');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const changeNavbarStyle = () => {
    if (window.scrollY >= 60) {
      setNavbarScrolled(true);
    } else {
      setNavbarScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', changeNavbarStyle);
    return () => {
      window.removeEventListener('scroll', changeNavbarStyle);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobileSection = (label: string) => {
    setExpandedMobileSection(expandedMobileSection === label ? null : label);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setExpandedMobileSection(null);
  };

  return (
    <nav className={`${styles.navbar} ${navbarScrolled ? styles['navbar--scrolled'] : ''}`}>
      <div className={styles.navbar__container}>
        {/* Logo */}
        <div>
          <Link href="/">
            <img
              src={navbarScrolled ? '/compact-hig-logo.png' : '/expanded-hig-logo.png'}
              alt="Hotel Indigo Seminyak Logo"
              className={`${navbarScrolled ? styles['navbar__logo-img--compact'] : 'filter transition-all duration-300 w-[160px] pt-[40px] invert brightness-0'}`}
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className={`${styles.navbar__menu} ${navbarScrolled ? 'pr-0!' : 'pr-[50px]!'}`}>
          <ul className={styles.navbar__items}>
            {MAIN_NAV_ITEMS.map((item: NavItemWithKey) => (
              <li key={item.labelKey} className={styles.navbar__item}>
                {item.items ? (
                  <Dropdown
                    trigger={
                      <>
                        {t(item.labelKey)}
                        <Icon
                          size="xs"
                          name="chevron-down"
                          className={`${styles['navbar__dropdown-icon']} ${navbarScrolled ? styles['navbar__dropdown-icon--dark'] : ''}`}
                          aria-label="Toggle dropdown"
                        />
                      </>
                    }
                    items={item.items}
                    href={item.href}
                    isScrolled={navbarScrolled}
                  />
                ) : (
                  <Link
                    href={item.href}
                    className={`${styles.navbar__link} ${navbarScrolled ? styles['navbar__link--dark'] : ''}`}
                  >
                    {t(item.labelKey)}
                  </Link>
                )}
              </li>
            ))}

            {/* Language Switcher */}
            <li className={`${styles.navbar__item} ${styles['navbar__item--lang-selector']}`}>
              <Dropdown
                menuPosition="right"
                trigger={
                  <>
                    {locale.toUpperCase()}
                    <Icon
                      size="xs"
                      name="chevron-down"
                      className={`${styles['navbar__dropdown-icon']} ${navbarScrolled ? styles['navbar__dropdown-icon--dark'] : ''}`}
                      aria-label="Toggle language selector"
                    />
                  </>
                }
                items={LANGUAGE_OPTIONS.map((lang) => ({
                  label: lang.label,
                  href: '/',
                  locale: lang.locale,
                  labelKey: lang.label,
                }))}
                isButton
                isScrolled={navbarScrolled}
              />
            </li>
          </ul>
          <a
            href={BOOK_NOW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={navbarScrolled ? styles['navbar__book-btn'] : 'hidden'}
          >
            {t('bookNow')}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`${styles['navbar__mobile-toggle']} ${navbarScrolled ? styles['navbar__mobile-toggle--dark'] : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <Icon name="menu" size="md" aria-label="Menu" />
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={styles['navbar__mobile-menu']}>
            <ul className="uppercase items-center gap-[15px] lg:text-[.5rem] xl:text-[.8rem] hidden sm:flex text-white py-10">
              {MAIN_NAV_ITEMS.map((item: NavItemWithKey) => (
                <li
                  key={item.labelKey}
                  className="relative after:content-[''] after:absolute after:block after:left-0 after:-top-1.5 after:h-0.5 after:w-0 after:transition-all hover:after:w-[30px] after:bg-white"
                >
                  {item.items ? (
                    <>
                      <button
                        className={styles['navbar__mobile-link']}
                        onClick={() => toggleMobileSection(item.labelKey)}
                      >
                        {t(item.labelKey)}
                        <Icon
                          name="chevron-down"
                          className={`${styles['navbar__mobile-chevron']} ${
                            expandedMobileSection === item.labelKey
                              ? styles['navbar__mobile-chevron--expanded']
                              : ''
                          }`}
                          aria-label="Expand menu"
                        />
                      </button>

                      {expandedMobileSection === item.labelKey && (
                        <ul className={styles['navbar__mobile-submenu']}>
                          {item.items.map((subItem) => (
                            <li key={subItem.labelKey}>
                              <Link
                                href={subItem.href}
                                className={styles['navbar__mobile-sublink']}
                                onClick={closeMobileMenu}
                              >
                                {t(subItem.labelKey)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={styles['navbar__mobile-link']}
                      onClick={closeMobileMenu}
                    >
                      {t(item.labelKey)}
                    </Link>
                  )}
                </li>
              ))}

              {/* Mobile Language Switcher */}
              <li className={styles['navbar__mobile-item']}>
                <button
                  className={styles['navbar__mobile-link']}
                  onClick={() => toggleMobileSection('language')}
                >
                  {t('language')} ({locale.toUpperCase()})
                  <Icon
                    name="chevron-down"
                    className={`${styles['navbar__mobile-chevron']} ${
                      expandedMobileSection === 'language'
                        ? styles['navbar__mobile-chevron--expanded']
                        : ''
                    }`}
                    aria-label="Expand language selector"
                  />
                </button>

                {expandedMobileSection === 'language' && (
                  <ul className={styles['navbar__mobile-submenu']}>
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <li key={lang.locale}>
                        <Link
                          href="/"
                          locale={lang.locale}
                          className={styles['navbar__mobile-sublink']}
                          onClick={closeMobileMenu}
                        >
                          {lang.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>

            {/* Mobile Book Now Button */}
          </div>
        )}
      </div>
    </nav>
  );
}
