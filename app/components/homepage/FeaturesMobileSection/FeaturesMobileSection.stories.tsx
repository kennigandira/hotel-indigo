import type { Meta, StoryObj } from '@storybook/react';
import { FeaturesMobileSection } from '.';

const meta = {
  title: 'Homepage/FeaturesMobileSection',
  component: FeaturesMobileSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
  },
} satisfies Meta<typeof FeaturesMobileSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story with English locale
 */
export const Default: Story = {
  args: {
    locale: 'en',
  },
};

/**
 * English locale
 */
export const English: Story = {
  args: {
    locale: 'en',
  },
};

/**
 * Indonesian locale
 */
export const Indonesian: Story = {
  args: {
    locale: 'id',
  },
};

/**
 * Russian locale
 */
export const Russian: Story = {
  args: {
    locale: 'ru',
  },
};

/**
 * Korean locale
 */
export const Korean: Story = {
  args: {
    locale: 'ko',
  },
};

/**
 * Chinese (Mandarin) locale
 */
export const Chinese: Story = {
  args: {
    locale: 'zh',
  },
};

/**
 * Arabic locale
 */
export const Arabic: Story = {
  args: {
    locale: 'ar',
  },
};

/**
 * Mobile layout (sm breakpoint)
 */
export const MobileView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
};

/**
 * Tablet layout (md breakpoint)
 */
export const TabletView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
  },
};

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
};
