import type { Meta, StoryObj } from '@storybook/react';
import { Intro } from '@/app/[locale]/about-us/components/Intro';

const meta = {
  title: 'About Us/Intro',
  component: Intro,
  tags: ['autodocs'],
} satisfies Meta<typeof Intro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
