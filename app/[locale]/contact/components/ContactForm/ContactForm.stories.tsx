import type { Meta, StoryObj } from '@storybook/react';
import { ContactForm, type ContactFormProps } from '.';

const meta = {
  title: 'Components/Contact/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default contact form state with empty fields.
 * Users can interact with the form and submit inquiries.
 */
export const Default: Story = {
  args: {
    onSubmit: async (data) => {
      console.log('Form submitted:', data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  } satisfies ContactFormProps,
};

/**
 * Form with pre-filled data for testing.
 * Useful for development and testing form interactions.
 */
export const PreFilled: Story = {
  args: {
    initialData: {
      regarding: 'General Inquiries',
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      message: 'I would like to inquire about your spa services.',
    },
    onSubmit: async (data) => {
      console.log('Form submitted:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  } satisfies ContactFormProps,
};

/**
 * Form configured for booking inquiries.
 * Pre-selects "Make a Booking" option.
 */
export const BookingInquiry: Story = {
  args: {
    initialData: {
      regarding: 'Make a Booking',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+9876543210',
      message: 'I would like to book a room for 3 nights starting next week.',
    },
    onSubmit: async (data) => {
      console.log('Booking inquiry submitted:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  } satisfies ContactFormProps,
};

/**
 * Form configured for feedback submissions.
 * Pre-selects "Feedback" option.
 */
export const Feedback: Story = {
  args: {
    initialData: {
      regarding: 'Feedback',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      phone: '+1122334455',
      message: 'I had a wonderful stay at your hotel. The staff was very friendly and helpful.',
    },
    onSubmit: async (data) => {
      console.log('Feedback submitted:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  } satisfies ContactFormProps,
};

/**
 * Form with a custom reCAPTCHA site key.
 * Demonstrates how to configure reCAPTCHA.
 */
export const WithCustomRecaptcha: Story = {
  args: {
    recaptchaSiteKey: 'your-custom-site-key',
    onSubmit: async (data) => {
      console.log('Form submitted with custom reCAPTCHA:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
  } satisfies ContactFormProps,
};

/**
 * Form demonstrating error handling.
 * Simulates a submission error for testing error states.
 */
export const WithError: Story = {
  args: {
    initialData: {
      regarding: 'General Inquiries',
      name: 'Error Test',
      email: 'error@example.com',
      phone: '+1234567890',
      message: 'This submission will fail for testing purposes.',
    },
    onSubmit: async () => {
      // Simulate API error
      await new Promise((resolve) => setTimeout(resolve, 1000));
      throw new Error('Simulated submission error');
    },
  } satisfies ContactFormProps,
};
