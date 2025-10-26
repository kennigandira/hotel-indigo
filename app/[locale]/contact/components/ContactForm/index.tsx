'use client';

import { useState, FormEvent } from 'react';
import styles from './ContactForm.module.css';

export interface ContactFormData {
  regarding: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  website?: string; // Honeypot field
  recaptchaToken?: string;
}

export interface ContactFormProps {
  /** Callback function when form is submitted */
  onSubmit?: (data: ContactFormData) => void | Promise<void>;
  /** reCAPTCHA site key */
  recaptchaSiteKey?: string;
  /** Initial form data for testing/stories */
  initialData?: Partial<ContactFormData>;
}

const REGARDING_OPTIONS = [
  'Make a Booking',
  'Inquiries About Booking (Amendment, Cancellation, etc.)',
  'General Inquiries',
  'Feedback',
];

/**
 * ContactForm Component
 *
 * A comprehensive contact form for hotel inquiries with:
 * - Form validation
 * - Honeypot spam protection
 * - reCAPTCHA integration
 * - Responsive design
 *
 * Usage:
 * ```tsx
 * <ContactForm
 *   onSubmit={async (data) => { await sendEmail(data); }}
 *   recaptchaSiteKey="your-site-key"
 * />
 * ```
 */
export function ContactForm({
  onSubmit,
  recaptchaSiteKey = '6Ld657UqAAAAAAauzOsJ2q5FDNcec3erBzXuZLSc',
  initialData,
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    regarding: initialData?.regarding || '',
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    message: initialData?.message || '',
    website: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check - if website field is filled, it's likely a bot
    if (formData.website) {
      // Silent spam rejection - no need to log in production
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      if (onSubmit) {
        await onSubmit(formData);
      }
      setSubmitStatus('success');
      // Reset form on success
      setFormData({
        regarding: '',
        name: '',
        email: '',
        phone: '',
        message: '',
        website: '',
      });
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className={styles.contactForm}>
      <h2 className={styles.contactForm__title}>Message Us</h2>
      <form id="contact-form" method="POST" onSubmit={handleSubmit}>
        {/* Honeypot field - hidden from users */}
        <input
          type="text"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          className={styles.contactForm__honeypot}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className={styles.contactForm__fields}>
          {/* Regarding Select */}
          <div className={styles.contactForm__field}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <rect width="13" height="17" fill="none" stroke="#000" x="3.5" y="1.5" />
              <line fill="none" stroke="#000" x1="6" y1="12.5" x2="12" y2="12.5" />
              <line fill="none" stroke="#000" x1="6" y1="8.5" x2="14" y2="8.5" />
              <line fill="none" stroke="#000" x1="6" y1="6.5" x2="14" y2="6.5" />
              <line fill="none" stroke="#000" x1="6" y1="10.5" x2="14" y2="10.5" />
            </svg>
            <select
              id="regarding"
              name="regarding"
              value={formData.regarding}
              onChange={handleChange}
              className={styles.contactForm__select}
              required
            >
              <option value="" disabled>
                Please choose an option
              </option>
              {REGARDING_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Name Input */}
          <div className={styles.contactForm__field}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <circle fill="none" stroke="#000" strokeWidth="1.1" cx="9.9" cy="6.4" r="4.4" />
              <path
                fill="none"
                stroke="#000"
                strokeWidth="1.1"
                d="M1.5,19 C2.3,14.5 5.8,11.2 10,11.2 C14.2,11.2 17.7,14.6 18.5,19.2"
              />
            </svg>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={styles.contactForm__input}
              placeholder="Name"
              required
            />
          </div>

          {/* Type hidden field (spam protection) */}
          <input type="text" name="type" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

          {/* Email Input */}
          <div className={styles.contactForm__field}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <polyline fill="none" stroke="#000" points="1.4,6.5 10,11 18.6,6.5" />
              <path d="M 1,4 1,16 19,16 19,4 1,4 Z M 18,15 2,15 2,5 18,5 18,15 Z" />
            </svg>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={styles.contactForm__input}
              placeholder="Email"
              required
            />
          </div>

          {/* Phone Input */}
          <div className={styles.contactForm__field}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path
                fill="none"
                stroke="#000"
                strokeWidth="1.01"
                d="M6.189,13.611C8.134,15.525 11.097,18.239 13.867,18.257C16.47,18.275 18.2,16.241 18.2,16.241L14.509,12.551L11.539,13.639L6.189,8.29L7.313,5.355L3.76,1.8C3.76,1.8 1.732,3.537 1.7,6.092C1.667,8.809 4.347,11.738 6.189,13.611"
              />
            </svg>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={styles.contactForm__input}
              placeholder="Phone"
              required
            />
          </div>

          {/* Message Textarea */}
          <div className={`${styles.contactForm__field} ${styles['contactForm__field--fullWidth']}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <polyline fill="none" stroke="#000" points="2 0.5 19.5 0.5 19.5 13" />
              <path d="M5,19.71 L5,15 L0,15 L0,2 L18,2 L18,15 L9.71,15 L5,19.71 L5,19.71 L5,19.71 Z M1,14 L6,14 L6,17.29 L9.29,14 L17,14 L17,3 L1,3 L1,14 L1,14 L1,14 Z" />
            </svg>
            <textarea
              id="message"
              name="message"
              rows={8}
              value={formData.message}
              onChange={handleChange}
              className={styles.contactForm__textarea}
              placeholder="Message"
            />
          </div>

          {/* reCAPTCHA placeholder */}
          <div className="mb-5">
            <div className="g-recaptcha" data-sitekey={recaptchaSiteKey}>
              {/* reCAPTCHA widget will be rendered here by Google's script */}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className={styles.contactForm__submitWrapper}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.contactForm__submitButton}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </div>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className={styles.contactForm__successMessage}>
            Thank you! Your message has been sent successfully.
          </div>
        )}
        {submitStatus === 'error' && (
          <div className={styles.contactForm__errorMessage}>
            Sorry, there was an error sending your message. Please try again.
          </div>
        )}
      </form>
    </div>
  );
}
