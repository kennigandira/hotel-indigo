import type { Meta, StoryObj } from '@storybook/react';
import { AccomodationSection } from '.';
import { DEFAULT_ACCOMMODATION_CARDS, DEFAULT_DINING_SECTION } from './accommodationData';

const meta = {
  title: 'Homepage/AccomodationSection',
  component: AccomodationSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
  },
} satisfies Meta<typeof AccomodationSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story with English locale
 */
export const Default: Story = {
  args: {},
};

/**
 * English locale
 */
export const English: Story = {
  args: {},
};

/**
 * Indonesian locale
 */
export const Indonesian: Story = {
  args: {},
};

/**
 * Russian locale
 */
export const Russian: Story = {
  args: {},
};

/**
 * Korean locale
 */
export const Korean: Story = {
  args: {},
};

/**
 * Chinese (Mandarin) locale
 */
export const Chinese: Story = {
  args: {},
};

/**
 * Arabic locale
 */
export const Arabic: Story = {
  args: {},
};

/**
 * Custom accommodations example
 */
export const CustomAccommodations: Story = {
  args: {
    accommodations: [
      {
        id: 'deluxe-room',
        title: 'Deluxe Rooms',
        image: '/images/accommodation/rooms.webp',
        href: '/accommodation/rooms',
        alt: 'Deluxe Room View',
      },
      {
        id: 'premium-suite',
        title: 'Premium Suites',
        image: '/images/accommodation/suite.webp',
        href: '/accommodation/suites',
        alt: 'Premium Suite View',
      },
    ],
  },
};

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
  args: {},
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
};

/**
 * Tablet layout (md breakpoint)
 */
export const TabletView: Story = {
  args: {},
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
  },
};

/**
 * Mobile layout (sm breakpoint)
 */
export const MobileView: Story = {
  args: {},
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
};
