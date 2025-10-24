import type { Meta, StoryObj } from '@storybook/react';
import { offers } from '@/app/lib/data/offers';
import { ExclusiveOfferSection, ExclusiveOfferSectionProps } from '.';

const meta = {
  title: 'Homepage/ExclusiveOfferSection',
  component: ExclusiveOfferSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ExclusiveOfferSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story showing all available offers in the carousel.
 * Users can navigate through all offers using the prev/next buttons.
 */
export const Default: Story = {
  args: {
    offers,
    locale: 'en',
  } satisfies ExclusiveOfferSectionProps,
};

/**
 * Single offer variant to test carousel with minimal content.
 * Useful for testing edge cases with only one slide.
 */
export const SingleOffer: Story = {
  args: {
    offers: [offers[0]],
    locale: 'en',
  } satisfies ExclusiveOfferSectionProps,
};

/**
 * Three offers variant for testing carousel navigation.
 * Shows the first three offers for easier carousel interaction testing.
 */
export const ThreeOffers: Story = {
  args: {
    offers: offers.slice(0, 3),
    locale: 'en',
  } satisfies ExclusiveOfferSectionProps,
};

/**
 * Indonesian locale variant to test multi-language support.
 * Shows all offers with Indonesian locale for link generation.
 */
export const IndonesianLocale: Story = {
  args: {
    offers,
    locale: 'id',
  } satisfies ExclusiveOfferSectionProps,
};

/**
 * Accommodation category offers showing accommodation-specific promotions.
 */
export const AccommodationOffers: Story = {
  args: {
    offers: offers.filter((offer) => offer.category === 'accommodation'),
    locale: 'en',
  } satisfies ExclusiveOfferSectionProps,
};

/**
 * Dining category offers showing restaurant and dining promotions.
 */
export const DiningOffers: Story = {
  args: {
    offers: offers.filter((offer) => offer.category === 'dining'),
    locale: 'en',
  } satisfies ExclusiveOfferSectionProps,
};
