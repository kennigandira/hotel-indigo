import type { Meta, StoryObj } from '@storybook/react';
import { Offers } from './index';
import { offers } from '@/app/lib/data/offers';

const meta = {
  title: 'Accommodation/Rooms/Offers',
  component: Offers,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    locale: {
      control: 'select',
      options: ['en', 'id', 'ru', 'ko', 'zh', 'ar'],
      description: 'Language locale for offer links',
    },
  },
} satisfies Meta<typeof Offers>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story showing all available offers from the data file.
 * This demonstrates the full carousel with all hotel offers including:
 * - Summer in Bali
 * - Best Flexible Rate
 * - Seminyak Bliss
 * - Breakfast On Us
 * - Book Early & Save
 * - Dinner Bed & Breakfast
 * - Stay Longer Pay Less
 * And more...
 */
export const Default: Story = {
  args: {
    offers: offers,
    locale: 'en',
  },
};

/**
 * Limited offers variant showing only 3 offers.
 * Useful for sections where space is limited.
 */
export const LimitedOffers: Story = {
  args: {
    offers: offers.slice(0, 3),
    locale: 'en',
  },
};

/**
 * Single offer variant.
 * Shows minimum carousel configuration with just one offer.
 */
export const SingleOffer: Story = {
  args: {
    offers: [offers[2]], // Summer in Bali
    locale: 'en',
  },
};

/**
 * Accommodation offers only.
 * Filters to show only accommodation-related offers.
 */
export const AccommodationOffersOnly: Story = {
  args: {
    offers: offers.filter((offer) => offer.category === 'accommodation'),
    locale: 'en',
  },
};

/**
 * Indonesian locale example.
 * Demonstrates how the component works with different locales.
 */
export const IndonesianLocale: Story = {
  args: {
    offers: offers,
    locale: 'id',
  },
};
