'use client';

import { useState, useRef, useEffect } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import type { NewsletterFormData } from '@/app/lib/types';
import styles from './NewsletterForm.module.css';

interface NewsletterFormProps {
  recaptchaSiteKey: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  agreeToPrivacy?: string;
  recaptcha?: string;
}

export function NewsletterForm({ recaptchaSiteKey }: NewsletterFormProps) {
  const [formData, setFormData] = useState<NewsletterFormData>({
    firstName: '',
    lastName: '',
    email: '',
    agreeToPrivacy: false,
    agreeToEmails: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.agreeToPrivacy) {
      newErrors.agreeToPrivacy = 'You must agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const token = recaptchaRef.current?.getValue();
    if (!token) {
      setErrors((prev) => ({
        ...prev,
        recaptcha: 'Please complete the reCAPTCHA',
      }));
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,
        }),
      });

      if (response.ok) {
        setSubmitMessage('Thank you for subscribing!');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          agreeToPrivacy: false,
          agreeToEmails: false,
        });
        recaptchaRef.current?.reset();
      } else {
        const data = await response.json();
        setSubmitMessage(data.message || 'An error occurred. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('An error occurred. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-center uppercase text-white font-primary lg:text-[1.6rem] xl:text-[1.8rem]">
        Be The First To Know
      </h2>
      <form
        id="newsletter-form"
        method="POST"
        onSubmit={handleSubmit}
        className={styles.formContainer}
        suppressHydrationWarning
      >
        <div className={styles.formGroup}>
          <input
            type="text"
            name="firstName"
            id="firstName"
            aria-label="first name"
            required
            className={styles.input}
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
        </div>

        <div className={styles.formGroup}>
          <input
            type="text"
            name="lastName"
            id="lastName"
            aria-label="last name"
            required
            className={styles.input}
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
        </div>

        <div className={styles.formGroup}>
          <input
            type="email"
            name="email"
            id="email"
            aria-label="email"
            required
            className={styles.input}
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.checkboxGroup}>
          <input
            id="privacy-checkbox"
            type="checkbox"
            name="agreeToPrivacy"
            className={styles.checkbox}
            checked={formData.agreeToPrivacy}
            onChange={handleChange}
            required
          />
          <label htmlFor="privacy-checkbox" className={styles.checkboxLabel}>
            I have read &amp; agree to the Privacy Policy
          </label>
          {errors.agreeToPrivacy && <span className={styles.error}>{errors.agreeToPrivacy}</span>}
        </div>

        <div className={styles.checkboxGroup}>
          <input
            id="emails-checkbox"
            type="checkbox"
            name="agreeToEmails"
            className={styles.checkbox}
            checked={formData.agreeToEmails}
            onChange={handleChange}
          />
          <label htmlFor="emails-checkbox" className={styles.checkboxLabel}>
            Yes, I would like to receive emails with exclusive specials &amp; offers
          </label>
        </div>

        <div className={styles.submitButtonGroup}>
          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
          {submitMessage && (
            <span
              className={
                submitMessage.includes('error') || submitMessage.includes('error')
                  ? styles.error
                  : styles.successMessage
              }
            >
              {submitMessage}
            </span>
          )}
        </div>

        <div className={styles.recaptchaGroup}>
          <ReCAPTCHA ref={recaptchaRef} sitekey={recaptchaSiteKey} theme="dark" />
          {errors.recaptcha && <span className={styles.error}>{errors.recaptcha}</span>}
        </div>
      </form>
    </div>
  );
}
