import type { Meta, StoryObj } from '@storybook/react';
import { RelatedAccommodations } from '.';
import { accommodations } from '@/app/lib/data/accommodations';

const meta = {
  title: 'Accommodation/RelatedAccommodations',
  component: RelatedAccommodations,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
  },
  argTypes: {
    locale: {
      control: 'select',
      options: ['en', 'id', 'ru', 'ko', 'zh', 'ar'],
      description: 'The locale for the component',
    },
    currentAccommodationId: {
      control: 'text',
      description: 'ID of the current accommodation to exclude from the list',
    },
    title: {
      control: 'text',
      description: 'Custom title for the section',
    },
  },
} satisfies Meta<typeof RelatedAccommodations>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story showing all accommodations
 */
export const Default: Story = {
  args: {
    locale: 'en',
  },
};

/**
 * Story with current accommodation excluded
 */
export const WithCurrentExcluded: Story = {
  args: {
    locale: 'en',
    currentAccommodationId: 'room-1',
  },
};

/**
 * Story with custom title
 */
export const CustomTitle: Story = {
  args: {
    locale: 'en',
    currentAccommodationId: 'suite-1',
    title: 'Explore More Suites',
  },
};

/**
 * Story showing only rooms
 */
export const OnlyRooms: Story = {
  args: {
    locale: 'en',
    accommodations: accommodations.filter((acc) => acc.type === 'room'),
    title: 'Our Rooms',
  },
};

/**
 * Story showing only suites
 */
export const OnlySuites: Story = {
  args: {
    locale: 'en',
    accommodations: accommodations.filter((acc) => acc.type === 'suite'),
    title: 'Our Suites',
  },
};

/**
 * Story showing only villas
 */
export const OnlyVillas: Story = {
  args: {
    locale: 'en',
    accommodations: accommodations.filter((acc) => acc.type === 'villa'),
    title: 'Our Villas',
  },
};

/**
 * English locale
 */
export const English: Story = {
  args: {
    locale: 'en',
    currentAccommodationId: 'room-2',
  },
};

/**
 * Indonesian locale
 */
export const Indonesian: Story = {
  args: {
    locale: 'id',
    currentAccommodationId: 'room-2',
    title: 'Kamar Lainnya',
  },
};

/**
 * Russian locale
 */
export const Russian: Story = {
  args: {
    locale: 'ru',
    currentAccommodationId: 'room-2',
    title: 'Другие номера',
  },
};

/**
 * Korean locale
 */
export const Korean: Story = {
  args: {
    locale: 'ko',
    currentAccommodationId: 'room-2',
    title: '다른 객실',
  },
};

/**
 * Chinese (Mandarin) locale
 */
export const Chinese: Story = {
  args: {
    locale: 'zh',
    currentAccommodationId: 'room-2',
    title: '其他房间',
  },
};

/**
 * Arabic locale
 */
export const Arabic: Story = {
  args: {
    locale: 'ar',
    currentAccommodationId: 'room-2',
    title: 'غرف أخرى',
  },
};

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
  args: {
    locale: 'en',
    currentAccommodationId: 'room-1',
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
    locale: 'en',
    currentAccommodationId: 'room-1',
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
    locale: 'en',
    currentAccommodationId: 'room-1',
  },
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
};

/**
 * Story with minimal accommodations (2 items)
 */
export const MinimalItems: Story = {
  args: {
    locale: 'en',
    accommodations: accommodations.slice(0, 2),
    title: 'Limited Selection',
  },
};
