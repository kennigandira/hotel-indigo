import type { Meta, StoryObj } from '@storybook/react';
import { WeddingAndEventsSection } from '.';

const meta = {
  title: 'Homepage/WeddingAndEventsSection',
  component: WeddingAndEventsSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof WeddingAndEventsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: {
    locale: 'en',
  },
};

export const Indonesian: Story = {
  args: {
    locale: 'id',
  },
};

export const Russian: Story = {
  args: {
    locale: 'ru',
  },
};

export const Korean: Story = {
  args: {
    locale: 'ko',
  },
};

export const Mandarin: Story = {
  args: {
    locale: 'zh',
  },
};

export const Arabic: Story = {
  args: {
    locale: 'ar',
  },
};
