import type { Meta, StoryObj } from '@storybook/react';
import Faq from './index';
import { faqs } from '@/app/lib/data/misc';

const meta = {
  title: 'Contact/Faq',
  component: Faq,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Faq>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default FAQ accordion with all 9 questions
 */
export const Default: Story = {
  args: {
    faqs: faqs,
  },
};

/**
 * FAQ accordion with a subset of questions (facilities only)
 */
export const FacilitiesOnly: Story = {
  args: {
    faqs: faqs.filter((faq) => faq.category === 'facilities'),
    title: 'FACILITIES FAQS',
  },
};

/**
 * FAQ accordion with booking-related questions only
 */
export const BookingOnly: Story = {
  args: {
    faqs: faqs.filter((faq) => faq.category === 'booking'),
    title: 'BOOKING FAQS',
  },
};

/**
 * FAQ accordion with only 3 questions for compact display
 */
export const CompactView: Story = {
  args: {
    faqs: faqs.slice(0, 3),
    title: 'FREQUENTLY ASKED QUESTIONS',
  },
};

/**
 * FAQ accordion with single question
 */
export const SingleQuestion: Story = {
  args: {
    faqs: [faqs[0]],
    title: 'PARKING INFORMATION',
  },
};

/**
 * FAQ accordion with custom title
 */
export const CustomTitle: Story = {
  args: {
    faqs: faqs,
    title: 'YOUR QUESTIONS ANSWERED',
  },
};
