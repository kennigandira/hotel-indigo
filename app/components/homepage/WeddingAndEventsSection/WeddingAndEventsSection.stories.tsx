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
  },
};

export const Indonesian: Story = {
  args: {
  },
};

export const Russian: Story = {
  args: {
  },
};

export const Korean: Story = {
  args: {
  },
};

export const Mandarin: Story = {
  args: {
  },
};

export const Arabic: Story = {
  args: {
  },
};
