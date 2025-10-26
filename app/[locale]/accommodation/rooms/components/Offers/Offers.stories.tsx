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
  argTypes: {},
} satisfies Meta<typeof Offers>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    locale: 'en',
    offers: offers,
  },
};

/**
 * Limited offers variant showing only 3 offers.
 * Useful for sections where space is limited.
 */
export const LimitedOffers: Story = {
  args: {
    locale: 'en',
    offers: offers.slice(0, 3),
  },
};

/**
 * Single offer variant.
 * Shows minimum carousel configuration with just one offer.
 */
export const SingleOffer: Story = {
  args: {
    locale: 'en',
    offers: [offers[2]], // Summer in Bali
  },
};

/**
 * Accommodation offers only.
 * Filters to show only accommodation-related offers.
 */
export const AccommodationOffersOnly: Story = {
  args: {
    locale: 'en',
    offers: offers.filter((offer) => offer.category === 'accommodation'),
  },
};

/**
 * Indonesian locale example.
 * Demonstrates how the component works with different locales.
 */
