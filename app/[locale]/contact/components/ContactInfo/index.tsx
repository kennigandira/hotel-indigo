import { contactInfo } from '@/app/lib/data/misc';
import styles from './ContactInfo.module.css';

export interface ContactInfoProps {
  /** Override default contact info data */
  data?: typeof contactInfo;
}

/**
 * ContactInfo Component
 *
 * Displays contact information including:
 * - General inquiry email
 * - Mailing address with map link
 * - Phone number
 * - Department contacts
 *
 * Usage:
 * ```tsx
 * <ContactInfo />
 * ```
 */
export function ContactInfo({ data = contactInfo }: ContactInfoProps) {
  return (
    <div className={styles.contactInfo}>
      <h2 className={styles.contactInfo__title}>Contact Us</h2>

      {/* General Inquiry */}
      <div className={styles.contactInfo__section}>
        <p className={styles.contactInfo__sectionTitle}>General Inquiry</p>
        <p className={styles.contactInfo__detail}>
          <strong>Email :</strong>{' '}
          <a
            href={`mailto:${data.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactInfo__link}
          >
            {data.email}
          </a>
        </p>
      </div>

      {/* Mailing Address */}
      <div className={styles.contactInfo__section}>
        <p className={styles.contactInfo__sectionTitle}>Mailing Address</p>
        <p className={styles.contactInfo__hotelName}>Hotel Indigo Bali Seminyak Beach</p>
        <a
          href="https://maps.app.goo.gl/fRYLG1UPDw3Rj8RF9"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.contactInfo__link} ${styles.contactInfo__addressLink}`}
        >
          {data.address}
        </a>
        <p className={styles.contactInfo__detail}>
          <strong>Phone :</strong>{' '}
          <a
            href={`tel:${data.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactInfo__link}
          >
            {data.phone}
          </a>
        </p>
      </div>

      {/* Departments */}
      {data.departments.map((dept) => (
        <div key={dept.name} className={styles.contactInfo__section}>
          <p className={styles.contactInfo__sectionTitle}>{dept.name}</p>
          <p className={styles.contactInfo__contactName}>{dept.contact}</p>
          <p className={styles.contactInfo__detail}>
            <strong>Email :</strong>{' '}
            <a
              href={`mailto:${dept.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactInfo__link}
            >
              {dept.email}
            </a>
          </p>
        </div>
      ))}
    </div>
  );
}
