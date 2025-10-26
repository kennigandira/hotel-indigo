import type { Meta, StoryObj } from '@storybook/react';
import { DEFAULT_WELLNESS_ITEMS } from './wellnessData';
import { WellnessSection } from '.';

const meta = {
  title: 'Homepage/WellnessSection',
  component: WellnessSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
  },
} satisfies Meta<typeof WellnessSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story with English locale and all wellness items
 */
export const Default: Story = {
  args: {
  },
};

/**
 * English locale
 */
export const English: Story = {
  args: {
  },
};

/**
 * Indonesian locale
 */
export const Indonesian: Story = {
  args: {
  },
};

/**
 * Russian locale
 */
export const Russian: Story = {
  args: {
  },
};

/**
 * Korean locale
 */
export const Korean: Story = {
  args: {
  },
};

/**
 * Chinese (Mandarin) locale
 */
export const Chinese: Story = {
  args: {
  },
};

/**
 * Arabic locale
 */
export const Arabic: Story = {
  args: {
  },
};

/**
 * Custom wellness items example
 */
export const CustomItems: Story = {
  args: {
    items: [
      {
        id: 'custom-1',
        title: 'Swimming Pool',
        description:
          'A luxurious infinity pool overlooking the ocean with swim-up bar and cabanas.',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/c22/051/682c22051f96e252682812.webp',
        href: '/wellness/pool',
        alt: 'Swimming Pool',
      },
      {
        id: 'custom-2',
        title: 'Yoga Studio',
        description:
          'State-of-the-art yoga studio offering daily classes with certified instructors.',
        image:
          'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/8ed/205/6848ed2056c66246799458.webp',
        href: '/wellness/yoga',
        alt: 'Yoga Studio',
      },
    ],
  },
};

/**
 * Single item example
 */
export const SingleItem: Story = {
  args: {
    items: [DEFAULT_WELLNESS_ITEMS[0]],
  },
};

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
  args: {
  },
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
  args: {
  },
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
  args: {
  },
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
};
