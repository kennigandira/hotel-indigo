import type { Meta, StoryObj } from '@storybook/react';
import { AroundSeminyak } from '@/app/[locale]/about-us/components/AroundSeminyak';
import { SEMINYAK_ATTRACTIONS } from '@/app/lib/data/attractions';

const meta = {
  title: 'About Us/AroundSeminyak',
  component: AroundSeminyak,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AroundSeminyak>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    locale: 'en',
    attractions: SEMINYAK_ATTRACTIONS,
  },
};

export const WithCustomTitle: Story = {
  args: {
    attractions: SEMINYAK_ATTRACTIONS,
    locale: 'en',
    title: 'EXPLORE SEMINYAK',
    subtitle: 'DISCOVER LOCAL EXPERIENCES',
  },
};

export const FewAttractions: Story = {
  args: {
    attractions: SEMINYAK_ATTRACTIONS.slice(0, 3),
    locale: 'en',
  },
};

export const SingleAttraction: Story = {
  args: {
    attractions: [SEMINYAK_ATTRACTIONS[0]],
    locale: 'en',
  },
};
