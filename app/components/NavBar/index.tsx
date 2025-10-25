'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Locale } from '@/app/lib/types';
import { MAIN_NAV_ITEMS, LANGUAGE_OPTIONS, BOOK_NOW_URL } from '@/app/lib/data/navigation';
import { Dropdown } from './Dropdown';
import styles from './NavBar.module.css';

interface NavBarProps {
  locale: string;
}

export default function NavBar({ locale }: NavBarProps) {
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
          <Link href={`/${locale}`}>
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
            {MAIN_NAV_ITEMS.map((item) => (
              <li key={item.label} className={styles.navbar__item}>
                {item.items ? (
                  <Dropdown
                    trigger={
                      <>
                        {item.label}
                        <svg
                          className={`${styles['navbar__dropdown-icon']} ${navbarScrolled ? styles['navbar__dropdown-icon--dark'] : ''}`}
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 10 6"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m1 1 4 4 4-4"
                          />
                        </svg>
                      </>
                    }
                    items={item.items}
                    locale={locale}
                    href={item.href}
                    isScrolled={navbarScrolled}
                  />
                ) : (
                  <Link
                    href={`/${locale}${item.href}`}
                    className={`${styles.navbar__link} ${navbarScrolled ? styles['navbar__link--dark'] : ''}`}
                  >
                    {item.label}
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
                    <svg
                      className={`${styles['navbar__dropdown-icon']} ${navbarScrolled ? styles['navbar__dropdown-icon--dark'] : ''}`}
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 10 6"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m1 1 4 4 4-4"
                      />
                    </svg>
                  </>
                }
                items={LANGUAGE_OPTIONS.map((lang) => ({
                  label: lang.label,
                  href: `/${lang.locale}`,
                }))}
                locale=""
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
            Book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`${styles['navbar__mobile-toggle']} ${navbarScrolled ? styles['navbar__mobile-toggle--dark'] : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={styles['navbar__mobile-menu']}>
            <ul className="uppercase items-center gap-[15px] lg:text-[.5rem] xl:text-[.8rem] hidden sm:flex text-white py-10">
              {MAIN_NAV_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="relative after:content-[''] after:absolute after:block after:left-0 after:-top-1.5 after:h-0.5 after:w-0 after:transition-all hover:after:w-[30px] after:bg-white"
                >
                  {item.items ? (
                    <>
                      <button
                        className={styles['navbar__mobile-link']}
                        onClick={() => toggleMobileSection(item.label)}
                      >
                        {item.label}
                        <svg
                          className={`${styles['navbar__mobile-chevron']} ${
                            expandedMobileSection === item.label
                              ? styles['navbar__mobile-chevron--expanded']
                              : ''
                          }`}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      {expandedMobileSection === item.label && (
                        <ul className={styles['navbar__mobile-submenu']}>
                          {item.items.map((subItem) => (
                            <li key={subItem.label}>
                              <Link
                                href={`/${locale}${subItem.href}`}
                                className={styles['navbar__mobile-sublink']}
                                onClick={closeMobileMenu}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={`/${locale}${item.href}`}
                      className={styles['navbar__mobile-link']}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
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
                  Language ({locale.toUpperCase()})
                  <svg
                    className={`${styles['navbar__mobile-chevron']} ${
                      expandedMobileSection === 'language'
                        ? styles['navbar__mobile-chevron--expanded']
                        : ''
                    }`}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {expandedMobileSection === 'language' && (
                  <ul className={styles['navbar__mobile-submenu']}>
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <li key={lang.locale}>
                        <Link
                          href={`/${lang.locale}`}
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
