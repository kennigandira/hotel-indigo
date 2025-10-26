import type { Meta, StoryObj } from '@storybook/react';
import { PostGrid, type PostGridProps } from '.';
import { pressReleases } from '@/app/lib/data/press-releases';

const meta = {
  title: 'Press Release/PostGrid',
  component: PostGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    locale: {
      control: 'select',
      options: ['en', 'id', 'ru', 'ko', 'zh', 'ar'],
      description: 'Language locale for routing',
    },
  },
} satisfies Meta<typeof PostGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default story showing all press releases in a responsive grid.
 * The grid adapts from 1 column (mobile) to 2 columns (tablet) to 3 columns (desktop).
 */
export const Default: Story = {
  args: {
    locale: 'en',
    pressReleases: pressReleases,
  } satisfies PostGridProps,
};

/**
 * Story showing only the first 3 press releases.
 * Useful for testing the grid layout with a smaller dataset.
 */
export const ThreeItems: Story = {
  args: {
    pressReleases: pressReleases.slice(0, 3),
    locale: 'en',
  } satisfies PostGridProps,
};

/**
 * Story showing a single press release.
 * Tests how the component handles a single item.
 */
export const SingleItem: Story = {
  args: {
    pressReleases: [pressReleases[0]],
    locale: 'en',
  } satisfies PostGridProps,
};

/**
 * Story with Indonesian locale.
 * Demonstrates locale routing with a different language.
 */
export const IndonesianLocale: Story = {
  args: {
    pressReleases: pressReleases.slice(0, 3),
    locale: 'id',
  } satisfies PostGridProps,
};

/**
 * Empty state story.
 * Shows how the component behaves with no press releases.
 */
export const Empty: Story = {
  args: {
    pressReleases: [],
    locale: 'en',
  } satisfies PostGridProps,
};
